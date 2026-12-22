import { and, count, desc, eq, gte, ilike, ne, or, sql } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth/session";
import { getDb, isDatabaseConfigured } from "@/lib/db";
import {
  BOOKING_STATUSES,
  visitBookings,
  visitTimeSlots,
  type BookingStatus,
} from "@/lib/db/schema";
import { ensureDefaultSeedData } from "@/lib/db/seed-defaults";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { generateBookingReference } from "@/lib/utils/booking";
import { getTodayISTDateString } from "@/lib/utils/timezone";
import {
  createBookingSchema,
  normalizeIndianPhone,
} from "@/lib/validations/booking";
import {
  buildBookingFollowUpMessage,
  buildWhatsAppUrl,
  getConfiguredWhatsAppNumber,
} from "@/lib/whatsapp";

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`booking:${ip}`, 8, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error:
            "Too many visit requests from your connection. Please wait a few minutes before trying again.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    // Honeypot check before detailed error leakage
    if (
      rawBody &&
      typeof rawBody === "object" &&
      "website" in rawBody &&
      typeof (rawBody as { website?: unknown }).website === "string" &&
      (rawBody as { website: string }).website.trim().length > 0
    ) {
      return NextResponse.json(
        { error: "Unable to process this request." },
        { status: 400 }
      );
    }

    const parsed = createBookingSchema.safeParse(rawBody);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          error: firstIssue?.message ?? "Please check all required fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    if (!isDatabaseConfigured()) {
      return NextResponse.json(
        {
          error:
            "Visit booking database is not configured yet. Please contact the hostel team directly or try again shortly.",
        },
        { status: 503 }
      );
    }

    const normalizedPhone = normalizeIndianPhone(parsed.data.parentPhone);
    if (!normalizedPhone) {
      return NextResponse.json(
        {
          error:
            "Please enter a valid 10-digit Indian mobile number (starting with 6, 7, 8, or 9).",
        },
        { status: 400 }
      );
    }

    const db = getDb();
    await ensureDefaultSeedData();

    // Verify selected time slot is active
    const [matchedSlot] = await db
      .select()
      .from(visitTimeSlots)
      .where(
        and(
          eq(visitTimeSlots.slotLabel, parsed.data.visitTimeSlot),
          eq(visitTimeSlots.isActive, true)
        )
      )
      .limit(1);

    if (!matchedSlot) {
      return NextResponse.json(
        {
          error:
            "The selected visit time slot is currently unavailable. Please choose an active slot.",
        },
        { status: 400 }
      );
    }

    // Duplicate booking guard (same phone + date + time slot, not cancelled)
    const [existingDuplicate] = await db
      .select({
        id: visitBookings.id,
        bookingReference: visitBookings.bookingReference,
      })
      .from(visitBookings)
      .where(
        and(
          eq(visitBookings.parentPhone, normalizedPhone),
          eq(visitBookings.visitDate, parsed.data.visitDate),
          eq(visitBookings.visitTimeSlot, matchedSlot.slotLabel),
          ne(visitBookings.status, "cancelled")
        )
      )
      .limit(1);

    if (existingDuplicate) {
      return NextResponse.json(
        {
          error: `A visit request for this mobile number, date, and time slot has already been received (Reference: ${existingDuplicate.bookingReference}).`,
          existingReference: existingDuplicate.bookingReference,
        },
        { status: 409 }
      );
    }

    // Capacity check for the date + slot
    const [{ value: slotUsage }] = await db
      .select({ value: count() })
      .from(visitBookings)
      .where(
        and(
          eq(visitBookings.visitDate, parsed.data.visitDate),
          eq(visitBookings.visitTimeSlot, matchedSlot.slotLabel),
          ne(visitBookings.status, "cancelled")
        )
      );

    if (slotUsage >= matchedSlot.maxBookings) {
      return NextResponse.json(
        {
          error:
            "This visit time slot is full for the selected date. Please choose another date or time slot.",
        },
        { status: 409 }
      );
    }

    const bookingReference = generateBookingReference(parsed.data.visitDate);

    const [created] = await db
      .insert(visitBookings)
      .values({
        bookingReference,
        parentName: parsed.data.parentName,
        parentPhone: normalizedPhone,
        studentName: parsed.data.studentName || null,
        studentClass: parsed.data.studentClass,
        visitDate: parsed.data.visitDate,
        visitTimeSlot: matchedSlot.slotLabel,
        timeSlotId: matchedSlot.id,
        additionalMessage: parsed.data.additionalMessage || null,
        status: "pending",
      })
      .returning({
        id: visitBookings.id,
        bookingReference: visitBookings.bookingReference,
        parentName: visitBookings.parentName,
        studentClass: visitBookings.studentClass,
        visitDate: visitBookings.visitDate,
        visitTimeSlot: visitBookings.visitTimeSlot,
        status: visitBookings.status,
        createdAt: visitBookings.createdAt,
      });

    const whatsappPhone = getConfiguredWhatsAppNumber();
    const whatsappUrl = whatsappPhone
      ? buildWhatsAppUrl(
          whatsappPhone,
          buildBookingFollowUpMessage({
            bookingReference: created.bookingReference,
            parentName: created.parentName,
            studentClass: created.studentClass,
            visitDate: created.visitDate,
            visitTimeSlot: created.visitTimeSlot,
          })
        )
      : null;

    return NextResponse.json(
      {
        message:
          "Your hostel visit request has been submitted and is currently pending confirmation from our hostel team.",
        booking: created,
        whatsappConfigured: Boolean(whatsappPhone),
        whatsappUrl,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/bookings] Database or server error:", error);
    return NextResponse.json(
      {
        error:
          "We could not save your visit request right now due to a server issue. Please try again in a moment.",
      },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401 }
      );
    }

    if (!isDatabaseConfigured()) {
      return NextResponse.json(
        { error: "Database is not configured." },
        { status: 503 }
      );
    }

    const db = getDb();
    const { searchParams } = request.nextUrl;
    const statusParam = searchParams.get("status")?.trim();
    const dateParam = searchParams.get("visitDate")?.trim();
    const queryParam = searchParams.get("q")?.trim();

    const conditions = [];

    if (
      statusParam &&
      statusParam !== "all" &&
      BOOKING_STATUSES.includes(statusParam as BookingStatus)
    ) {
      conditions.push(eq(visitBookings.status, statusParam as BookingStatus));
    }

    if (dateParam && /^\d{4}-\d{2}-\d{2}$/.test(dateParam)) {
      conditions.push(eq(visitBookings.visitDate, dateParam));
    }

    if (queryParam) {
      const pattern = `%${queryParam}%`;
      conditions.push(
        or(
          ilike(visitBookings.bookingReference, pattern),
          ilike(visitBookings.parentName, pattern),
          ilike(visitBookings.parentPhone, pattern),
          ilike(visitBookings.studentName, pattern),
          ilike(visitBookings.studentClass, pattern)
        )
      );
    }

    const bookings = await db
      .select()
      .from(visitBookings)
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(desc(visitBookings.createdAt));

    const todayIST = getTodayISTDateString();

    const [statsRow] = await db
      .select({
        total: count(),
        pending: sql<number>`count(*) filter (where ${visitBookings.status} = 'pending')::int`,
        confirmed: sql<number>`count(*) filter (where ${visitBookings.status} = 'confirmed')::int`,
        completed: sql<number>`count(*) filter (where ${visitBookings.status} = 'completed')::int`,
        cancelled: sql<number>`count(*) filter (where ${visitBookings.status} = 'cancelled')::int`,
        upcoming: sql<number>`count(*) filter (where ${visitBookings.visitDate} >= ${todayIST} and ${visitBookings.status} in ('pending', 'confirmed'))::int`,
      })
      .from(visitBookings);

    const upcomingVisits = await db
      .select()
      .from(visitBookings)
      .where(
        and(
          gte(visitBookings.visitDate, todayIST),
          or(
            eq(visitBookings.status, "pending"),
            eq(visitBookings.status, "confirmed")
          )
        )
      )
      .orderBy(visitBookings.visitDate, visitBookings.visitTimeSlot)
      .limit(10);

    return NextResponse.json({
      bookings,
      stats: {
        total: Number(statsRow?.total ?? 0),
        pending: Number(statsRow?.pending ?? 0),
        confirmed: Number(statsRow?.confirmed ?? 0),
        completed: Number(statsRow?.completed ?? 0),
        cancelled: Number(statsRow?.cancelled ?? 0),
        upcoming: Number(statsRow?.upcoming ?? 0),
      },
      upcomingVisits,
    });
  } catch (error) {
    console.error("[GET /api/bookings] Error:", error);
    return NextResponse.json(
      { error: "Unable to load bookings." },
      { status: 500 }
    );
  }
}
