import { asc, eq } from "drizzle-orm";
import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth/session";
import { DEFAULT_TIME_SLOTS } from "@/lib/constants/hostel";
import { getDb, isDatabaseConfigured } from "@/lib/db";
import { visitTimeSlots } from "@/lib/db/schema";
import { ensureDefaultSeedData } from "@/lib/db/seed-defaults";
import { createTimeSlotSchema } from "@/lib/validations/admin";

export async function GET(request: NextRequest) {
  try {
    const includeAll = request.nextUrl.searchParams.get("all") === "1";

    if (includeAll) {
      const session = await getAdminSession();
      if (!session) {
        return NextResponse.json(
          { error: "Authentication required." },
          { status: 401 }
        );
      }
    }

    if (!isDatabaseConfigured()) {
      return NextResponse.json({
        timeSlots: DEFAULT_TIME_SLOTS.map((slot, idx) => ({
          id: `default-slot-${idx + 1}`,
          ...slot,
        })),
      });
    }

    await ensureDefaultSeedData();
    const db = getDb();

    const slots = includeAll
      ? await db
          .select()
          .from(visitTimeSlots)
          .orderBy(asc(visitTimeSlots.startTime))
      : await db
          .select()
          .from(visitTimeSlots)
          .where(eq(visitTimeSlots.isActive, true))
          .orderBy(asc(visitTimeSlots.startTime));

    return NextResponse.json({ timeSlots: slots });
  } catch (error) {
    console.error("[GET /api/time-slots] Error:", error);
    return NextResponse.json(
      { error: "Unable to load visit time slots." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401 }
      );
    }

    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    const parsed = createTimeSlotSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ?? "Invalid time slot payload.",
        },
        { status: 400 }
      );
    }

    if (!isDatabaseConfigured()) {
      return NextResponse.json(
        { error: "Database is not configured." },
        { status: 503 }
      );
    }

    const [created] = await getDb()
      .insert(visitTimeSlots)
      .values({
        slotLabel: parsed.data.slotLabel,
        startTime: parsed.data.startTime,
        endTime: parsed.data.endTime,
        isActive: parsed.data.isActive,
        maxBookings: parsed.data.maxBookings,
      })
      .returning();

    revalidateTag("time-slots", "max");

    return NextResponse.json({ timeSlot: created }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/time-slots] Error:", error);
    return NextResponse.json(
      { error: "Unable to create visit time slot. Ensure the label is unique." },
      { status: 500 }
    );
  }
}
