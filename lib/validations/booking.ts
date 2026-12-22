import { z } from "zod";
import { BOOKING_STATUSES, STUDENT_CLASSES } from "@/lib/db/schema";
import { getTodayISTDateString } from "@/lib/utils/timezone";

/**
 * Normalizes Indian mobile numbers to a clean 10-digit string (e.g., "9876543210").
 * Accepts "+91 98765 43210", "09876543210", "91-9876543210", or "9876543210".
 */
export function normalizeIndianPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  let tenDigits = digits;
  if (digits.length === 12 && digits.startsWith("91")) {
    tenDigits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith("0")) {
    tenDigits = digits.slice(1);
  }

  if (!/^[6-9]\d{9}$/.test(tenDigits)) {
    return null;
  }
  return tenDigits;
}

export const createBookingSchema = z.object({
  parentName: z
    .string()
    .trim()
    .min(2, "Please enter the parent or guardian's full name.")
    .max(120, "Name is too long."),
  parentPhone: z
    .string()
    .trim()
    .refine((val) => normalizeIndianPhone(val) !== null, {
      message:
        "Please enter a valid 10-digit Indian mobile number (starting with 6, 7, 8, or 9).",
    }),
  studentName: z
    .string()
    .trim()
    .max(120, "Student name is too long.")
    .optional()
    .or(z.literal("")),
  studentClass: z.enum(STUDENT_CLASSES, {
    error: "Please select the student's current class (KG to Class 12).",
  }),
  visitDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid visit date.")
    .refine(
      (dateStr) => {
        const parsed = new Date(`${dateStr}T00:00:00Z`);
        if (Number.isNaN(parsed.getTime())) return false;
        const [y, m, d] = dateStr.split("-").map(Number);
        if (
          parsed.getUTCFullYear() !== y ||
          parsed.getUTCMonth() + 1 !== m ||
          parsed.getUTCDate() !== d
        ) {
          return false;
        }
        return dateStr >= getTodayISTDateString();
      },
      {
        message: "Visit date cannot be in the past. Please choose today or a future date.",
      }
    ),
  visitTimeSlot: z
    .string()
    .trim()
    .min(2, "Please select a preferred time slot.")
    .max(100, "Invalid time slot."),
  additionalMessage: z
    .string()
    .trim()
    .max(1000, "Message cannot exceed 1000 characters.")
    .optional()
    .or(z.literal("")),
  // Honeypot anti-spam field: must remain empty
  website: z.string().max(0).optional().or(z.literal("")),
});

export type CreateBookingInput = z.infer<typeof createBookingSchema>;

export const updateBookingSchema = z.object({
  status: z.enum(BOOKING_STATUSES).optional(),
  adminNotes: z
    .string()
    .trim()
    .max(2000, "Admin notes cannot exceed 2000 characters.")
    .nullable()
    .optional(),
});

export type UpdateBookingInput = z.infer<typeof updateBookingSchema>;
