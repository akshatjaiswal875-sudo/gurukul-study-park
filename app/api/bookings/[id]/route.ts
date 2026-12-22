import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth/session";
import { getDb, isDatabaseConfigured } from "@/lib/db";
import { visitBookings } from "@/lib/db/schema";
import { isValidUuid } from "@/lib/utils/booking";
import { updateBookingSchema } from "@/lib/validations/booking";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401 }
      );
    }

    const { id } = await context.params;
    if (!isValidUuid(id)) {
      return NextResponse.json(
        { error: "Invalid booking identifier." },
        { status: 400 }
      );
    }

    if (!isDatabaseConfigured()) {
      return NextResponse.json(
        { error: "Database is not configured." },
        { status: 503 }
      );
    }

    const [booking] = await getDb()
      .select()
      .from(visitBookings)
      .where(eq(visitBookings.id, id))
      .limit(1);

    if (!booking) {
      return NextResponse.json(
        { error: "Booking not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ booking });
  } catch (error) {
    console.error("[GET /api/bookings/[id]] Error:", error);
    return NextResponse.json(
      { error: "Unable to load booking details." },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401 }
      );
    }

    const { id } = await context.params;
    if (!isValidUuid(id)) {
      return NextResponse.json(
        { error: "Invalid booking identifier." },
        { status: 400 }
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

    const parsed = updateBookingSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ?? "Invalid booking update data.",
        },
        { status: 400 }
      );
    }

    if (
      parsed.data.status === undefined &&
      parsed.data.adminNotes === undefined
    ) {
      return NextResponse.json(
        { error: "Provide a status or adminNotes update." },
        { status: 400 }
      );
    }

    if (!isDatabaseConfigured()) {
      return NextResponse.json(
        { error: "Database is not configured." },
        { status: 503 }
      );
    }

    const updates: {
      status?: typeof visitBookings.$inferInsert.status;
      adminNotes?: string | null;
      updatedAt: Date;
    } = {
      updatedAt: new Date(),
    };

    if (parsed.data.status !== undefined) {
      updates.status = parsed.data.status;
    }
    if (parsed.data.adminNotes !== undefined) {
      updates.adminNotes = parsed.data.adminNotes;
    }

    const [updated] = await getDb()
      .update(visitBookings)
      .set(updates)
      .where(eq(visitBookings.id, id))
      .returning();

    if (!updated) {
      return NextResponse.json(
        { error: "Booking not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ booking: updated });
  } catch (error) {
    console.error("[PATCH /api/bookings/[id]] Error:", error);
    return NextResponse.json(
      { error: "Unable to update booking." },
      { status: 500 }
    );
  }
}
