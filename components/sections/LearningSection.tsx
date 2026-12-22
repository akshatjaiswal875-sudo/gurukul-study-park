"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";
import { HostelImage } from "@/components/ui/HostelImage";
import { HOSTEL_IMAGES } from "@/lib/images";

const LEARNING_PILLARS = [
  {
    title: "Peaceful Study Environment",
    detail: "Quiet, well-lit study rooms designed to help students focus naturally.",
  },
  {
    title: "Daily Learning Habits",
    detail: "Consistent evening and morning study routines that build steady rhythm.",
  },
  {
    title: "Academic Encouragement",
    detail: "Gentle motivation so every child enjoys asking questions and learning.",
  },
  {
    title: "Personal Guidance",
    detail: "Individual attention and mentoring tailored to each child's pace.",
  },
  {
    title: "Discipline & Responsibility",
    detail: "Respectful daily habits that nurture self-care and accountability.",
  },
  {
    title: "Confidence, Independence & Positive Peers",
    detail: "Growing alongside encouraging friends in a supportive group atmosphere.",
  },
] as const;

export function LearningSection() {
  return (
    <section id="learning" className="bg-warm-texture py-14 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Content Side */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center rounded-full bg-[#102A43]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#102A43]">
              Study &amp; Guidance
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#102A43] sm:text-4xl lg:text-5xl">
              Helping Every Child Discover Their Potential.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#667085] sm:text-lg">
              Good habits grow best in an atmosphere that feels calm, respectful,
              and encouraging rather than stressful.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {LEARNING_PILLARS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#102A43]/6"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#226B50]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#102A43]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#667085]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dual Photographic Side (2-up even on mobile to keep proportions crisp) */}
          <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:col-span-6">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-lg sm:rounded-3xl sm:shadow-xl">
              <HostelImage
                src={HOSTEL_IMAGES.schoolWindmill.src}
                alt={HOSTEL_IMAGES.schoolWindmill.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover object-top"
              />
            </div>
            <div className="relative mt-5 aspect-[3/4] overflow-hidden rounded-2xl shadow-lg sm:mt-10 sm:rounded-3xl sm:shadow-xl">
              <HostelImage
                src={HOSTEL_IMAGES.schoolHindiModel.src}
                alt={HOSTEL_IMAGES.schoolHindiModel.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
