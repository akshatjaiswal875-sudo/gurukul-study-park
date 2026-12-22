import { asc } from "drizzle-orm";
import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth/session";
import { getDb, isDatabaseConfigured } from "@/lib/db";
import { galleryImages } from "@/lib/db/schema";
import { ensureDefaultSeedData } from "@/lib/db/seed-defaults";
import { createGalleryImageSchema } from "@/lib/validations/admin";

export async function GET() {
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

    await ensureDefaultSeedData();
    const images = await getDb()
      .select()
      .from(galleryImages)
      .orderBy(asc(galleryImages.displayOrder), asc(galleryImages.createdAt));

    return NextResponse.json({ images });
  } catch (error) {
    console.error("[GET /api/admin/gallery] Error:", error);
    return NextResponse.json(
      { error: "Unable to load gallery management list." },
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

    const parsed = createGalleryImageSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ?? "Invalid gallery image payload.",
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
      .insert(galleryImages)
      .values({
        title: parsed.data.title,
        imageUrl: parsed.data.imageUrl,
        category: parsed.data.category,
        altText: parsed.data.altText,
        displayOrder: parsed.data.displayOrder,
        isPublished: parsed.data.isPublished,
      })
      .returning();

    revalidateTag("gallery", "max");
    return NextResponse.json({ image: created }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/admin/gallery] Error:", error);
    return NextResponse.json(
      { error: "Unable to add gallery image." },
      { status: 500 }
    );
  }
}
