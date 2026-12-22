import { eq } from "drizzle-orm";
import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth/session";
import { getDb, isDatabaseConfigured } from "@/lib/db";
import { visitTimeSlots } from "@/lib/db/schema";
import { isValidUuid } from "@/lib/utils/booking";
import { updateTimeSlotSchema } from "@/lib/validations/admin";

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
        { error: "Invalid time slot identifier." },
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

    const parsed = updateTimeSlotSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ?? "Invalid time slot update.",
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

    const [updated] = await getDb()
      .update(visitTimeSlots)
      .set(parsed.data)
      .where(eq(visitTimeSlots.id, id))
      .returning();

    if (!updated) {
      return NextResponse.json(
        { error: "Time slot not found." },
        { status: 404 }
      );
    }

    revalidateTag("time-slots", "max");
    return NextResponse.json({ timeSlot: updated });
  } catch (error) {
    console.error("[PATCH /api/time-slots/[id]] Error:", error);
    return NextResponse.json(
      { error: "Unable to update time slot." },
      { status: 500 }
    );
  }
}

export async function DELETE(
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
        { error: "Invalid time slot identifier." },
        { status: 400 }
      );
    }

    if (!isDatabaseConfigured()) {
      return NextResponse.json(
        { error: "Database is not configured." },
        { status: 503 }
      );
    }

    const [deleted] = await getDb()
      .delete(visitTimeSlots)
      .where(eq(visitTimeSlots.id, id))
      .returning({ id: visitTimeSlots.id });

    if (!deleted) {
      return NextResponse.json(
        { error: "Time slot not found." },
        { status: 404 }
      );
    }

    revalidateTag("time-slots", "max");
    return NextResponse.json({ deletedId: deleted.id });
  } catch (error) {
    console.error("[DELETE /api/time-slots/[id]] Error:", error);
    return NextResponse.json(
      { error: "Unable to delete time slot." },
      { status: 500 }
    );
  }
}
