import type { Metadata } from "next";
import React from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { BookingsManagerClient } from "@/components/admin/BookingsManagerClient";

export const metadata: Metadata = {
  title: "Visit Bookings | Gurukul Admin",
  robots: { index: false, follow: false },
};

export default function AdminBookingsPage() {
  return (
    <AdminShell>
      {() => (
        <div className="mx-auto max-w-7xl space-y-6">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#102A43] sm:text-3xl">
              Hostel Visit Bookings
            </h1>
            <p className="mt-1 text-sm text-[#667085]">
              Review parent enquiries, confirm or complete visits, and record
              private office notes.
            </p>
          </div>
          <BookingsManagerClient />
        </div>
      )}
    </AdminShell>
  );
}
