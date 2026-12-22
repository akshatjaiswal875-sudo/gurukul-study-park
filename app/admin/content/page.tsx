import type { Metadata } from "next";
import React from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { ContentManagerClient } from "@/components/admin/ContentManagerClient";

export const metadata: Metadata = {
  title: "Website Content | Gurukul Admin",
  robots: { index: false, follow: false },
};

export default function AdminContentPage() {
  return (
    <AdminShell>
      {() => (
        <div className="mx-auto max-w-4xl space-y-6">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#102A43] sm:text-3xl">
              Website Content Editor
            </h1>
            <p className="mt-1 text-sm text-[#667085]">
              Update homepage headings, descriptions, and key invitation text
              stored in PostgreSQL.
            </p>
          </div>
          <ContentManagerClient />
        </div>
      )}
    </AdminShell>
  );
}
