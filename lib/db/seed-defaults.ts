import { count } from "drizzle-orm";
import { getDb, isDatabaseConfigured } from "./index";
import {
  galleryImages,
  visitTimeSlots,
  websiteContent,
} from "./schema";
import {
  DEFAULT_TIME_SLOTS,
  DEFAULT_WEBSITE_CONTENT,
} from "@/lib/constants/hostel";
import { DEFAULT_GALLERY_ITEMS } from "@/lib/images";

/**
 * Ensures initial website content, gallery placeholders, and visit time slots
 * exist in PostgreSQL when the tables are empty. Safe and idempotent.
 */
export async function ensureDefaultSeedData(): Promise<void> {
  if (!isDatabaseConfigured()) return;

  const db = getDb();

  const [{ value: slotCount }] = await db
    .select({ value: count() })
    .from(visitTimeSlots);

  if (slotCount === 0) {
    await db
      .insert(visitTimeSlots)
      .values(
        DEFAULT_TIME_SLOTS.map((slot) => ({
          slotLabel: slot.slotLabel,
          startTime: slot.startTime,
          endTime: slot.endTime,
          isActive: slot.isActive,
          maxBookings: slot.maxBookings,
        }))
      )
      .onConflictDoNothing();
  }

  const [{ value: contentCount }] = await db
    .select({ value: count() })
    .from(websiteContent);

  if (contentCount === 0) {
    await db
      .insert(websiteContent)
      .values(
        DEFAULT_WEBSITE_CONTENT.map((item) => ({
          sectionKey: item.sectionKey,
          heading: item.heading,
          description: item.description,
          content: { ...item.content },
        }))
      )
      .onConflictDoNothing();
  }

  const [{ value: galleryCount }] = await db
    .select({ value: count() })
    .from(galleryImages);

  if (galleryCount === 0) {
    await db.insert(galleryImages).values(
      DEFAULT_GALLERY_ITEMS.map((item) => ({
        title: item.title,
        imageUrl: item.imageUrl,
        category: item.category,
        altText: item.altText,
        displayOrder: item.displayOrder,
        isPublished: item.isPublished,
      }))
    );
  }
}
