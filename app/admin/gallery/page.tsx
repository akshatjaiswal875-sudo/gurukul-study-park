import type { Metadata } from "next";
import React from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { GalleryManagerClient } from "@/components/admin/GalleryManagerClient";

export const metadata: Metadata = {
  title: "Gallery Management | Gurukul Admin",
  robots: { index: false, follow: false },
};

export default function AdminGalleryPage() {
  return (
    <AdminShell>
      {() => (
        <div className="mx-auto max-w-6xl space-y-6">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#102A43] sm:text-3xl">
              Gallery Photographs
            </h1>
            <p className="mt-1 text-sm text-[#667085]">
              Add hostel photographs, change display order, and publish or hide
              gallery items on the public homepage.
            </p>
          </div>
          <GalleryManagerClient />
        </div>
      )}
    </AdminShell>
  );
}
