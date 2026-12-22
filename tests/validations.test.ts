import { describe, expect, it } from "vitest";
import {
  createBookingSchema,
  normalizeIndianPhone,
  updateBookingSchema,
} from "@/lib/validations/booking";
import { getTodayISTDateString } from "@/lib/utils/timezone";

describe("normalizeIndianPhone", () => {
  it("normalizes valid 10-digit numbers and +91/0 prefixes", () => {
    expect(normalizeIndianPhone("9876543210")).toBe("9876543210");
    expect(normalizeIndianPhone("+91 98765 43210")).toBe("9876543210");
    expect(normalizeIndianPhone("09876543210")).toBe("9876543210");
    expect(normalizeIndianPhone("91-8123456789")).toBe("8123456789");
  });

  it("rejects invalid Indian mobile numbers", () => {
    expect(normalizeIndianPhone("1234567890")).toBeNull();
    expect(normalizeIndianPhone("5555555555")).toBeNull();
    expect(normalizeIndianPhone("98765")).toBeNull();
    expect(normalizeIndianPhone("9876543210123")).toBeNull();
  });
});

describe("createBookingSchema", () => {
  const todayIST = getTodayISTDateString();

  it("accepts a valid visit booking payload", () => {
    const result = createBookingSchema.safeParse({
      parentName: "Sunita Devi",
      parentPhone: "+91 9876543210",
      studentName: "Aarav",
      studentClass: "Class 6",
      visitDate: todayIST,
      visitTimeSlot: "Morning (10:00 AM – 12:00 PM)",
      additionalMessage: "Would like to see the study room and dining hall.",
      website: "",
    });
    expect(result.success).toBe(true);
  });

  it("rejects past visit dates", () => {
    const result = createBookingSchema.safeParse({
      parentName: "Sunita Devi",
      parentPhone: "9876543210",
      studentClass: "Class 6",
      visitDate: "2020-01-15",
      visitTimeSlot: "Morning (10:00 AM – 12:00 PM)",
    });
    expect(result.success).toBe(false);
  });

  it("rejects non-existent calendar dates", () => {
    const result = createBookingSchema.safeParse({
      parentName: "Sunita Devi",
      parentPhone: "9876543210",
      studentClass: "KG",
      visitDate: "2027-02-30",
      visitTimeSlot: "Morning (10:00 AM – 12:00 PM)",
    });
    expect(result.success).toBe(false);
  });

  it("rejects invalid student classes outside KG to Class 12", () => {
    const result = createBookingSchema.safeParse({
      parentName: "Sunita Devi",
      parentPhone: "9876543210",
      studentClass: "College Year 1",
      visitDate: todayIST,
      visitTimeSlot: "Morning (10:00 AM – 12:00 PM)",
    });
    expect(result.success).toBe(false);
  });

  it("rejects honeypot submissions", () => {
    const result = createBookingSchema.safeParse({
      parentName: "Spam Bot",
      parentPhone: "9876543210",
      studentClass: "Class 5",
      visitDate: todayIST,
      visitTimeSlot: "Morning (10:00 AM – 12:00 PM)",
      website: "https://spam.example",
    });
    expect(result.success).toBe(false);
  });
});

describe("updateBookingSchema", () => {
  it("allows valid statuses and nullable admin notes", () => {
    expect(
      updateBookingSchema.safeParse({
        status: "confirmed",
        adminNotes: "Parent called ahead.",
      }).success
    ).toBe(true);

    expect(
      updateBookingSchema.safeParse({
        status: "invalid_status",
      }).success
    ).toBe(false);
  });
});
