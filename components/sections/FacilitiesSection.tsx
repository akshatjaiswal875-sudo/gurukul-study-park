"use client";

import React from "react";
import { HostelImage } from "@/components/ui/HostelImage";
import { HOSTEL_FACILITIES } from "@/lib/constants/hostel";
import { HOSTEL_IMAGES, type HostelImageKey } from "@/lib/images";

export function FacilitiesSection() {
  return (
    <section id="facilities" className="bg-warm-texture py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-[#174C3C]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#174C3C]">
              Thoughtful Living
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#102A43] sm:mt-4 sm:text-4xl lg:text-5xl">
              Everything A Child Needs To Feel At Home.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#667085] sm:text-base">
            Every space at Gurukul Study Park is designed around comfort,
            cleanliness, responsible supervision, and everyday happiness.
          </p>
        </div>

        {/* Compact horizontal cards on phones, photo-top cards on tablet/desktop */}
        <div className="mt-10 grid grid-cols-1 gap-3.5 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {HOSTEL_FACILITIES.map((facility, idx) => {
            const imgAsset =
              HOSTEL_IMAGES[facility.imageKey as HostelImageKey] ??
              HOSTEL_IMAGES.aboutLiving;

            return (
              <article
                key={facility.id}
                className="group flex flex-row items-center gap-3.5 overflow-hidden rounded-2xl bg-white p-2.5 shadow-sm ring-1 ring-[#102A43]/6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:flex-col sm:items-stretch sm:gap-0 sm:rounded-3xl sm:p-0"
              >
                <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-xl bg-[#F4EDE0] sm:aspect-[16/10] sm:h-auto sm:w-full sm:rounded-none">
                  <HostelImage
                    src={imgAsset.src}
                    alt={imgAsset.alt}
                    fill
                    sizes="(max-width: 640px) 120px, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="hidden bg-gradient-to-t from-[#102A43]/45 via-transparent to-transparent sm:absolute sm:inset-0 sm:block" />
                  <span className="absolute left-2 top-2 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-bold text-[#174C3C] backdrop-blur-sm sm:left-3.5 sm:top-3.5 sm:px-2.5 sm:text-[11px]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="min-w-0 flex-1 pr-1 sm:p-5">
                  <h3 className="font-display text-base font-bold leading-snug text-[#102A43] sm:text-lg">
                    {facility.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#667085] sm:mt-1.5 sm:text-sm">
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
