import { z } from "zod";
import { GALLERY_CATEGORIES } from "@/lib/constants/hostel";

export const adminLoginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  password: z.string().min(1, "Please enter your password."),
});

export const createGalleryImageSchema = z.object({
  title: z.string().trim().min(2, "Title is required.").max(120),
  imageUrl: z
    .string()
    .trim()
    .min(1, "Image URL is required.")
    .refine(
      (val) => val.startsWith("/") || val.startsWith("https://"),
      "Image URL must be a relative path (/images/...) or an HTTPS URL."
    ),
  category: z.enum(GALLERY_CATEGORIES),
  altText: z.string().trim().min(4, "Alt text is required for accessibility.").max(250),
  displayOrder: z.number().int().min(0).max(9999).default(0),
  isPublished: z.boolean().default(true),
});

export const updateGalleryImageSchema = z.object({
  title: z.string().trim().min(2).max(120).optional(),
  imageUrl: z
    .string()
    .trim()
    .refine(
      (val) => val.startsWith("/") || val.startsWith("https://"),
      "Image URL must be a relative path or HTTPS URL."
    )
    .optional(),
  category: z.enum(GALLERY_CATEGORIES).optional(),
  altText: z.string().trim().min(4).max(250).optional(),
  displayOrder: z.number().int().min(0).max(9999).optional(),
  isPublished: z.boolean().optional(),
});

export const updateWebsiteContentSchema = z.object({
  heading: z.string().trim().min(2, "Heading is required.").max(200),
  description: z.string().trim().min(2, "Description is required.").max(1500),
  content: z.record(z.string(), z.unknown()).optional(),
});

export const createTimeSlotSchema = z.object({
  slotLabel: z.string().trim().min(3, "Slot label is required.").max(100),
  startTime: z
    .string()
    .trim()
    .regex(/^\d{2}:\d{2}(:\d{2})?$/, "Start time must be HH:MM or HH:MM:SS."),
  endTime: z
    .string()
    .trim()
    .regex(/^\d{2}:\d{2}(:\d{2})?$/, "End time must be HH:MM or HH:MM:SS."),
  isActive: z.boolean().default(true),
  maxBookings: z.number().int().min(1).max(100).default(5),
});

export const updateTimeSlotSchema = z.object({
  slotLabel: z.string().trim().min(3).max(100).optional(),
  startTime: z
    .string()
    .trim()
    .regex(/^\d{2}:\d{2}(:\d{2})?$/)
    .optional(),
  endTime: z
    .string()
    .trim()
    .regex(/^\d{2}:\d{2}(:\d{2})?$/)
    .optional(),
  isActive: z.boolean().optional(),
  maxBookings: z.number().int().min(1).max(100).optional(),
});
