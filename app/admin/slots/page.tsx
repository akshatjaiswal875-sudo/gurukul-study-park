import type { Metadata } from "next";
import React from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { TimeSlotsManagerClient } from "@/components/admin/TimeSlotsManagerClient";

export const metadata: Metadata = {
  title: "Visit Time Slots | Gurukul Admin",
  robots: { index: false, follow: false },
};

export default function AdminSlotsPage() {
  return (
    <AdminShell>
      {() => (
        <div className="mx-auto max-w-5xl space-y-6">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#102A43] sm:text-3xl">
              Visit Time Slots
            </h1>
            <p className="mt-1 text-sm text-[#667085]">
              Configure available visiting hours and daily booking limits shown
              on the public visit booking form.
            </p>
          </div>
          <TimeSlotsManagerClient />
        </div>
      )}
    </AdminShell>
  );
}
