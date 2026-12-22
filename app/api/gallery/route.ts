import { asc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { getDb, isDatabaseConfigured } from "@/lib/db";
import { galleryImages } from "@/lib/db/schema";
import { ensureDefaultSeedData } from "@/lib/db/seed-defaults";
import { DEFAULT_GALLERY_ITEMS } from "@/lib/images";

export async function GET() {
  try {
    if (!isDatabaseConfigured()) {
      return NextResponse.json({
        images: DEFAULT_GALLERY_ITEMS.map((item, idx) => ({
          id: `placeholder-gallery-${idx + 1}`,
          ...item,
        })),
      });
    }

    await ensureDefaultSeedData();
    const images = await getDb()
      .select()
      .from(galleryImages)
      .where(eq(galleryImages.isPublished, true))
      .orderBy(asc(galleryImages.displayOrder), asc(galleryImages.createdAt));

    return NextResponse.json({ images });
  } catch (error) {
    console.error("[GET /api/gallery] Error:", error);
    return NextResponse.json(
      { error: "Unable to load gallery images." },
      { status: 500 }
    );
  }
}
