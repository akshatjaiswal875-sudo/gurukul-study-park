import { afterEach, describe, expect, it } from "vitest";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import {
  signAdminSessionToken,
  verifyAdminSessionToken,
} from "@/lib/auth/session";
import { checkRateLimit } from "@/lib/security/rate-limit";
import {
  buildBookingFollowUpMessage,
  buildWhatsAppUrl,
  getConfiguredWhatsAppNumber,
} from "@/lib/whatsapp";

describe("password hashing", () => {
  it("hashes and verifies passwords with unique random salts", async () => {
    const hash1 = await hashPassword("StrongPass!2026");
    const hash2 = await hashPassword("StrongPass!2026");

    expect(hash1).not.toBe(hash2);
    expect(hash1.startsWith("scrypt:")).toBe(true);

    expect(await verifyPassword("StrongPass!2026", hash1)).toBe(true);
    expect(await verifyPassword("WrongPassword", hash1)).toBe(false);
    expect(await verifyPassword("StrongPass!2026", "invalid-format")).toBe(
      false
    );
  });
});

describe("admin JWT sessions", () => {
  it("signs and verifies valid tokens and rejects tampered ones", async () => {
    const token = await signAdminSessionToken({
      sub: "550e8400-e29b-41d4-a716-446655440000",
      email: "admin@gurukulstudypark.example",
      name: "Hostel Admin",
      role: "admin",
    });

    const verified = await verifyAdminSessionToken(token);
    expect(verified).toEqual({
      sub: "550e8400-e29b-41d4-a716-446655440000",
      email: "admin@gurukulstudypark.example",
      name: "Hostel Admin",
      role: "admin",
    });

    const tampered = `${token.slice(0, -4)}xxxx`;
    expect(await verifyAdminSessionToken(tampered)).toBeNull();
  });
});

describe("rate limiter", () => {
  it("blocks requests exceeding the limit within a window", () => {
    const key = `test-bucket-${Date.now()}`;
    expect(checkRateLimit(key, 2, 60_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 60_000).allowed).toBe(true);
    const blocked = checkRateLimit(key, 2, 60_000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.remaining).toBe(0);
  });
});

describe("WhatsApp integration helpers", () => {
  const originalEnv = process.env.WHATSAPP_PHONE_NUMBER;

  afterEach(() => {
    if (originalEnv === undefined) {
      delete process.env.WHATSAPP_PHONE_NUMBER;
    } else {
      process.env.WHATSAPP_PHONE_NUMBER = originalEnv;
    }
  });

  it("returns null when WHATSAPP_PHONE_NUMBER is unset", () => {
    delete process.env.WHATSAPP_PHONE_NUMBER;
    expect(getConfiguredWhatsAppNumber()).toBeNull();
  });

  it("strips formatting and builds pre-filled follow-up URLs when configured", () => {
    process.env.WHATSAPP_PHONE_NUMBER = "+91 98765 43210";
    const num = getConfiguredWhatsAppNumber();
    expect(num).toBe("919876543210");

    const msg = buildBookingFollowUpMessage({
      bookingReference: "GSP-20261222-ABC12",
      parentName: "Ramesh Tiwari",
      studentClass: "Class 8",
      visitDate: "2026-12-25",
      visitTimeSlot: "Morning (10:00 AM – 12:00 PM)",
    });

    const url = buildWhatsAppUrl(num!, msg);
    expect(url).toContain("https://wa.me/919876543210?text=");
    expect(url).toContain("GSP-20261222-ABC12");
  });
});
