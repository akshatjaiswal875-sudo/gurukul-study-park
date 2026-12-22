import { describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: () => undefined,
  }),
}));

vi.mock("next/cache", () => ({
  revalidateTag: vi.fn(),
  cacheLife: vi.fn(),
  cacheTag: vi.fn(),
}));

import { GET as getBookings, POST as postBooking } from "@/app/api/bookings/route";
import { PATCH as patchBooking } from "@/app/api/bookings/[id]/route";
import { POST as postGallery } from "@/app/api/admin/gallery/route";
import { PATCH as patchContent } from "@/app/api/admin/content/[section]/route";
import { GET as getAdminMe } from "@/app/api/admin/me/route";
import { GET as getHealth } from "@/app/api/health/route";
import { getTodayISTDateString } from "@/lib/utils/timezone";

describe("API Route Handlers security and validation", () => {
  it("blocks unauthenticated access to all admin-protected endpoints", async () => {
    const req = new NextRequest("http://localhost:3000/api/bookings");
    const bookingsRes = await getBookings(req);
    expect(bookingsRes.status).toBe(401);

    const meRes = await getAdminMe();
    expect(meRes.status).toBe(401);

    const patchRes = await patchBooking(
      new NextRequest("http://localhost:3000/api/bookings/550e8400-e29b-41d4-a716-446655440000", {
        method: "PATCH",
        body: JSON.stringify({ status: "confirmed" }),
      }),
      {
        params: Promise.resolve({
          id: "550e8400-e29b-41d4-a716-446655440000",
        }),
      } as never
    );
    expect(patchRes.status).toBe(401);

    const galleryRes = await postGallery(
      new NextRequest("http://localhost:3000/api/admin/gallery", {
        method: "POST",
        body: JSON.stringify({}),
      })
    );
    expect(galleryRes.status).toBe(401);

    const contentRes = await patchContent(
      new NextRequest("http://localhost:3000/api/admin/content/hero", {
        method: "PATCH",
        body: JSON.stringify({}),
      }),
      { params: Promise.resolve({ section: "hero" }) } as never
    );
    expect(contentRes.status).toBe(401);
  });

  it("rejects spam honeypot and invalid booking payloads with 400", async () => {
    const honeypotReq = new NextRequest("http://localhost:3000/api/bookings", {
      method: "POST",
      headers: { "x-forwarded-for": "203.0.113.1" },
      body: JSON.stringify({
        parentName: "Bot",
        parentPhone: "9876543210",
        studentClass: "Class 5",
        visitDate: getTodayISTDateString(),
        visitTimeSlot: "Morning (10:00 AM – 12:00 PM)",
        website: "http://bot.invalid",
      }),
    });
    const honeypotRes = await postBooking(honeypotReq);
    expect(honeypotRes.status).toBe(400);

    const badPhoneReq = new NextRequest("http://localhost:3000/api/bookings", {
      method: "POST",
      headers: { "x-forwarded-for": "203.0.113.2" },
      body: JSON.stringify({
        parentName: "Anil Kumar",
        parentPhone: "12345",
        studentClass: "Class 5",
        visitDate: getTodayISTDateString(),
        visitTimeSlot: "Morning (10:00 AM – 12:00 PM)",
      }),
    });
    const badPhoneRes = await postBooking(badPhoneReq);
    expect(badPhoneRes.status).toBe(400);
  });

  it("returns safe JSON on /api/health without leaking secrets", async () => {
    const prevDb = process.env.DATABASE_URL;
    delete process.env.DATABASE_URL;

    const res = await getHealth();
    const json = await res.json();
    expect(res.status).toBe(503);
    expect(json).toHaveProperty("databaseConfigured", false);
    expect(json).toHaveProperty("whatsappConfigured");
    expect(JSON.stringify(json)).not.toContain("AUTH_SECRET");

    if (prevDb !== undefined) process.env.DATABASE_URL = prevDb;
  });
});
