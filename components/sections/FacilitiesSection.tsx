"use client";

import React from "react";
import { HostelImage } from "@/components/ui/HostelImage";
import { HOSTEL_FACILITIES } from "@/lib/constants/hostel";
import { HOSTEL_IMAGES, type HostelImageKey } from "@/lib/images";

export function FacilitiesSection() {
  return (
    <section id="facilities" className="scroll-mt-20 bg-warm-texture py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-[#174C3C]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#174C3C]">
              Thoughtful Living
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#102A43] sm:text-4xl lg:text-5xl">
              Everything A Child Needs To Feel At Home.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#667085] sm:text-base">
            Every space at Gurukul Study Park is designed around comfort,
            cleanliness, responsible supervision, and everyday happiness.
          </p>
        </div>

        {/* Photo-driven featured facilities */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {HOSTEL_FACILITIES.map((facility, idx) => {
            const imgAsset =
              HOSTEL_IMAGES[facility.imageKey as HostelImageKey] ??
              HOSTEL_IMAGES.aboutLiving;
            const isFeatured = idx === 0 || idx === 2;

            return (
              <article
                key={facility.id}
                className={`group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-[#102A43]/6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                  isFeatured ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#F4EDE0]">
                  <HostelImage
                    src={imgAsset.src}
                    alt={imgAsset.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/45 via-transparent to-transparent" />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-[#174C3C] backdrop-blur-sm">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-[#102A43]">
                    {facility.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#667085]">
                    {facility.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
