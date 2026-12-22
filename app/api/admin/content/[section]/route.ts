import { eq } from "drizzle-orm";
import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth/session";
import { getDb, isDatabaseConfigured } from "@/lib/db";
import { websiteContent } from "@/lib/db/schema";
import { updateWebsiteContentSchema } from "@/lib/validations/admin";

const ALLOWED_SECTION_KEYS = [
  "hero",
  "emotional_intro",
  "about",
  "visit_booking",
] as const;

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ section: string }> }
) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401 }
      );
    }

    const { section } = await context.params;
    if (
      !ALLOWED_SECTION_KEYS.includes(
        section as (typeof ALLOWED_SECTION_KEYS)[number]
      )
    ) {
      return NextResponse.json(
        { error: "Unknown website content section." },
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

    const parsed = updateWebsiteContentSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ?? "Invalid website content data.",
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

    const db = getDb();
    const [existing] = await db
      .select()
      .from(websiteContent)
      .where(eq(websiteContent.sectionKey, section))
      .limit(1);

    if (existing) {
      const [updated] = await db
        .update(websiteContent)
        .set({
          heading: parsed.data.heading,
          description: parsed.data.description,
          content: parsed.data.content ?? existing.content,
          updatedBy: session.sub,
          updatedAt: new Date(),
        })
        .where(eq(websiteContent.sectionKey, section))
        .returning();

      revalidateTag("site-content", "max");
      return NextResponse.json({ section: updated });
    }

    const [created] = await db
      .insert(websiteContent)
      .values({
        sectionKey: section,
        heading: parsed.data.heading,
        description: parsed.data.description,
        content: parsed.data.content ?? {},
        updatedBy: session.sub,
      })
      .returning();

    revalidateTag("site-content", "max");
    return NextResponse.json({ section: created });
  } catch (error) {
    console.error("[PATCH /api/admin/content/[section]] Error:", error);
    return NextResponse.json(
      { error: "Unable to update website content." },
      { status: 500 }
    );
  }
}
