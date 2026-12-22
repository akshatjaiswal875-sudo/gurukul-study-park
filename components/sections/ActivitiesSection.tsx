"use client";

import React from "react";
import { HostelImage } from "@/components/ui/HostelImage";
import { HOSTEL_IMAGES } from "@/lib/images";

const ACTIVITY_CARDS = [
  {
    title: "Outdoor Games & Sports",
    subtitle: "Fresh air, badminton, running, and active evening play.",
    image: HOSTEL_IMAGES.eveningSports,
    span: "md:col-span-2 md:row-span-2",
    aspect: "aspect-[16/11] md:aspect-auto md:h-full",
  },
  {
    title: "Friendship & Bonding",
    subtitle: "Shared laughter and lifelong childhood companions.",
    image: HOSTEL_IMAGES.storyGrow,
    span: "md:col-span-1",
    aspect: "aspect-[4/3]",
  },
  {
    title: "Television & Cartoon Time",
    subtitle: "Relaxed common-room moments watching favourite shows together.",
    image: HOSTEL_IMAGES.recreationRoom,
    span: "md:col-span-1",
    aspect: "aspect-[4/3]",
  },
  {
    title: "Group Activities & Celebrations",
    subtitle: "Festive cheer, educational trips, and shared hostel memories.",
    image: HOSTEL_IMAGES.celebrationMoments,
    span: "md:col-span-1",
    aspect: "aspect-[4/3]",
  },
  {
    title: "Evening Breeze on the Terrace",
    subtitle: "Peaceful open sky and refreshing surroundings.",
    image: HOSTEL_IMAGES.terraceView,
    span: "md:col-span-1",
    aspect: "aspect-[4/3]",
  },
] as const;

export function ActivitiesSection() {
  return (
    <section id="activities" className="bg-white py-14 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-[#E69A52]/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#102A43]">
              Joy &amp; Memories
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#102A43] sm:text-4xl lg:text-5xl">
              Because Childhood Is Meant To Be Happy.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#667085] sm:text-base">
            From outdoor sports and group activities to celebrations,
            educational trips, and relaxing cartoon time, children enjoy every
            part of growing up together.
          </p>
        </div>

        {/* Visual Collage Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-4 md:grid-rows-2">
          {ACTIVITY_CARDS.map((card) => (
            <article
              key={card.title}
              className={`group relative overflow-hidden rounded-3xl bg-[#102A43] shadow-md ${card.span} ${card.aspect}`}
            >
              <HostelImage
                src={card.image.src}
                alt={card.image.alt}
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#102A43]/85 via-[#102A43]/25 to-transparent"
              />
              <div className="relative z-10 flex h-full min-h-[220px] flex-col justify-end p-6">
                <h3 className="font-display text-xl font-bold text-white">
                  {card.title}
                </h3>
                <p className="mt-1 text-sm text-[#FFF9F0]/85">{card.subtitle}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
