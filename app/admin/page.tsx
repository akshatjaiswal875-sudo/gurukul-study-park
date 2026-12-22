import type { Metadata } from "next";
import React from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { DashboardOverviewClient } from "@/components/admin/DashboardOverviewClient";

export const metadata: Metadata = {
  title: "Admin Overview | Gurukul Study Park",
  robots: { index: false, follow: false },
};

export default function AdminDashboardPage() {
  return (
    <AdminShell>
      {(session) => (
        <div className="mx-auto max-w-6xl space-y-6">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#102A43] sm:text-3xl">
              Welcome back, {session.name}
            </h1>
            <p className="mt-1 text-sm text-[#667085]">
              Monitor hostel visit requests, upcoming family visits, gallery
              photos, and website content.
            </p>
          </div>
          <DashboardOverviewClient />
        </div>
      )}
    </AdminShell>
  );
}
