"use client";

import React from "react";
import {
  Heart,
  ShieldCheck,
  UtensilsCrossed,
  BookOpenCheck,
  MessageSquareHeart,
  CalendarHeart,
} from "lucide-react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

const TRUST_REASONS = [
  {
    icon: Heart,
    title: "Family-Like Care",
    description:
      "Every child is welcomed warmly and looked after with patience, affection, and personal attention.",
  },
  {
    icon: ShieldCheck,
    title: "Responsible Supervision & Security",
    description:
      "Attentive warden supervision paired with camera-monitored common areas to maintain a safe environment.",
  },
  {
    icon: BookOpenCheck,
    title: "Educational Atmosphere",
    description:
      "Calm daily study schedules that encourage steady focus and independent learning habits.",
  },
  {
    icon: UtensilsCrossed,
    title: "Healthy Home-Style Food",
    description:
      "Freshly cooked meals and hygienic kitchen practices that parents can inspect and understand first-hand.",
  },
  {
    icon: MessageSquareHeart,
    title: "Open Communication With Parents",
    description:
      "We believe trust grows through transparency—parents are always encouraged to visit, ask questions, and stay connected.",
  },
] as const;

export function ParentTrustSection() {
  const { scrollTo } = useSmoothScroll();

  return (
    <section
      id="parent-trust"
      className="relative overflow-hidden bg-[#174C3C] py-20 text-white sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#F5D98A]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-[#E69A52]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#F5D98A]">
              For Parents &amp; Families
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Your Child&apos;s Happiness Matters To Us.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#FFF9F0]/85 sm:text-lg">
              Choosing a hostel is one of the most heartfelt decisions a parent
              makes. Come meet us in person, see where your child will study,
              rest, and dine, and experience the warmth of Gurukul Study Park.
            </p>

            <div className="mt-8">
              <a
                href="#book-visit"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#book-visit");
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#E69A52] px-7 py-3.5 text-base font-bold text-[#102A43] shadow-lg transition-all hover:bg-[#efad6e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <CalendarHeart className="h-5 w-5" aria-hidden="true" />
                Enquire &amp; Book a Visit
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {TRUST_REASONS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm ${
                    idx === TRUST_REASONS.length - 1 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#F5D98A] text-[#102A43]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-lg font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#FFF9F0]/85">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
