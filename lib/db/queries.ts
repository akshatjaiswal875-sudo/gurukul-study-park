import { asc, eq } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import { getDb, isDatabaseConfigured } from "./index";
import {
  galleryImages,
  visitTimeSlots,
  websiteContent,
  type GalleryImageRecord,
  type VisitTimeSlot,
  type WebsiteContentRecord,
} from "./schema";
import {
  DEFAULT_TIME_SLOTS,
  DEFAULT_WEBSITE_CONTENT,
} from "@/lib/constants/hostel";
import { DEFAULT_GALLERY_ITEMS } from "@/lib/images";
import { ensureDefaultSeedData } from "./seed-defaults";

export interface PublicContentMap {
  [sectionKey: string]: {
    heading: string;
    description: string;
    content: Record<string, unknown>;
  };
}

export interface PublicGalleryItem {
  id: string;
  title: string;
  imageUrl: string;
  category: string;
  altText: string;
  displayOrder: number;
  isPublished: boolean;
}

export interface PublicTimeSlotItem {
  id: string;
  slotLabel: string;
  startTime: string;
  endTime: string;
  isActive: boolean;
  maxBookings: number;
}

function getFallbackContentMap(): PublicContentMap {
  const map: PublicContentMap = {};
  for (const item of DEFAULT_WEBSITE_CONTENT) {
    map[item.sectionKey] = {
      heading: item.heading,
      description: item.description,
      content: { ...item.content },
    };
  }
  return map;
}

function getFallbackGallery(): PublicGalleryItem[] {
  return DEFAULT_GALLERY_ITEMS.map((item, idx) => ({
    id: `placeholder-gallery-${idx + 1}`,
    title: item.title,
    imageUrl: item.imageUrl,
    category: item.category,
    altText: item.altText,
    displayOrder: item.displayOrder,
    isPublished: item.isPublished,
  }));
}

function getFallbackTimeSlots(): PublicTimeSlotItem[] {
  return DEFAULT_TIME_SLOTS.map((slot, idx) => ({
    id: `default-slot-${idx + 1}`,
    slotLabel: slot.slotLabel,
    startTime: slot.startTime,
    endTime: slot.endTime,
    isActive: slot.isActive,
    maxBookings: slot.maxBookings,
  }));
}

export async function getPublicContentMap(): Promise<PublicContentMap> {
  "use cache";
  cacheTag("site-content");
  cacheLife("minutes");

  const fallback = getFallbackContentMap();
  if (!isDatabaseConfigured()) {
    return fallback;
  }

  try {
    await ensureDefaultSeedData();
    const rows: WebsiteContentRecord[] = await getDb()
      .select()
      .from(websiteContent);
    if (rows.length === 0) return fallback;

    const merged = { ...fallback };
    for (const row of rows) {
      merged[row.sectionKey] = {
        heading: row.heading,
        description: row.description,
        content: row.content ?? {},
      };
    }
    return merged;
  } catch {
    return fallback;
  }
}

export async function getPublicGalleryImages(): Promise<PublicGalleryItem[]> {
  "use cache";
  cacheTag("gallery");
  cacheLife("minutes");

  if (!isDatabaseConfigured()) {
    return getFallbackGallery();
  }

  try {
    await ensureDefaultSeedData();
    const rows: GalleryImageRecord[] = await getDb()
      .select()
      .from(galleryImages)
      .where(eq(galleryImages.isPublished, true))
      .orderBy(asc(galleryImages.displayOrder), asc(galleryImages.createdAt));

    if (rows.length === 0) {
      return [];
    }

    return rows.map((row) => ({
      id: row.id,
      title: row.title,
      imageUrl: row.imageUrl,
      category: row.category,
      altText: row.altText,
      displayOrder: row.displayOrder,
      isPublished: row.isPublished,
    }));
  } catch {
    return getFallbackGallery();
  }
}

export async function getActiveTimeSlots(): Promise<PublicTimeSlotItem[]> {
  "use cache";
  cacheTag("time-slots");
  cacheLife("minutes");

  if (!isDatabaseConfigured()) {
    return getFallbackTimeSlots();
  }

  try {
    await ensureDefaultSeedData();
    const rows: VisitTimeSlot[] = await getDb()
      .select()
      .from(visitTimeSlots)
      .where(eq(visitTimeSlots.isActive, true))
      .orderBy(asc(visitTimeSlots.startTime));

    if (rows.length === 0) {
      return getFallbackTimeSlots();
    }

    return rows.map((row) => ({
      id: row.id,
      slotLabel: row.slotLabel,
      startTime: row.startTime,
      endTime: row.endTime,
      isActive: row.isActive,
      maxBookings: row.maxBookings,
    }));
  } catch {
    return getFallbackTimeSlots();
  }
}
