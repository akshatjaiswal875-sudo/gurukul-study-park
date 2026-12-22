"use client";

import React from "react";
import { HeartHandshake, ShieldCheck, Sparkles, BookOpen } from "lucide-react";
import { HostelImage } from "@/components/ui/HostelImage";
import { HOSTEL_IMAGES } from "@/lib/images";

interface AboutSectionProps {
  heading: string;
  description: string;
  quote: string;
}

const ABOUT_HIGHLIGHTS = [
  {
    icon: HeartHandshake,
    title: "Mother-Like Warden Care",
    text: "Warm, attentive guidance that helps children feel comforted, understood, and emotionally supported.",
  },
  {
    icon: BookOpen,
    title: "KG to Class 12 Focus",
    text: "Thoughtful daily routines designed around school-going children, peaceful study hours, and personal discipline.",
  },
  {
    icon: ShieldCheck,
    title: "Safe & Supervised Home",
    text: "Responsible supervision in a clean, respectful environment where parents can feel reassured.",
  },
  {
    icon: Sparkles,
    title: "Healthy Lifestyle & Activities",
    text: "Nutritious home-style meals, evening outdoor play, and good habits woven into everyday life.",
  },
] as const;

export function AboutSection({
  heading,
  description,
  quote,
}: AboutSectionProps) {
  return (
    <section id="about" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Overlapping Photo Collage */}
          <div className="relative lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl shadow-[#102A43]/10">
              <HostelImage
                src={HOSTEL_IMAGES.aboutBuilding.src}
                alt={HOSTEL_IMAGES.aboutBuilding.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top"
              />
            </div>

            {/* Overlapping smaller photos */}
            <div className="mt-4 grid grid-cols-2 gap-4 sm:mt-0">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border-4 border-white shadow-lg sm:absolute sm:-bottom-8 sm:-left-4 sm:w-52 lg:w-56">
                <HostelImage
                  src={HOSTEL_IMAGES.aboutLiving.src}
                  alt={HOSTEL_IMAGES.aboutLiving.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, 240px"
                  className="object-cover object-center"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border-4 border-white shadow-lg sm:absolute sm:-bottom-10 sm:right-4 sm:w-56 lg:w-60">
                <HostelImage
                  src={HOSTEL_IMAGES.aboutWarden.src}
                  alt={HOSTEL_IMAGES.aboutWarden.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, 260px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Story Content */}
          <div className="lg:col-span-6 lg:pt-0 sm:pt-12">
            <span className="inline-flex items-center rounded-full bg-[#226B50]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#226B50]">
              About Gurukul Study Park
            </span>

            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#102A43] sm:text-4xl lg:text-5xl">
              {heading}
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#263238]/85 sm:text-lg">
              {description}
            </p>

            <blockquote className="mt-6 rounded-2xl border-l-4 border-[#E69A52] bg-[#FFF9F0] px-6 py-4 font-display text-lg font-bold italic text-[#102A43] shadow-sm">
              &ldquo;{quote}&rdquo;
            </blockquote>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {ABOUT_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#102A43]/8 bg-[#FFF9F0]/60 p-4"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#174C3C] text-[#F5D98A]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-sm font-bold text-[#102A43]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#667085] sm:text-sm">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
