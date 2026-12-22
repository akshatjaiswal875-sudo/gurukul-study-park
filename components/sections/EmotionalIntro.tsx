"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HostelImage } from "@/components/ui/HostelImage";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { HOSTEL_IMAGES } from "@/lib/images";

gsap.registerPlugin(ScrollTrigger);

interface EmotionalIntroProps {
  heading: string;
  description: string;
}

const STORY_PILLARS = [
  {
    label: "01 • Heart & Belonging",
    title: "Care Like A Family",
    text: "Every child deserves attention, understanding and affection.",
    image: HOSTEL_IMAGES.storyCare,
  },
  {
    label: "02 • Calm & Focus",
    title: "Learn With Confidence",
    text: "A calm and supportive environment that encourages learning and personal growth.",
    image: HOSTEL_IMAGES.storyLearn,
  },
  {
    label: "03 • Joy & Friendship",
    title: "Grow With Happiness",
    text: "From daily activities to special memories, every experience helps children grow.",
    image: HOSTEL_IMAGES.storyGrow,
  },
] as const;

export function EmotionalIntro({ heading, description }: EmotionalIntroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { reducedMotion } = useSmoothScroll();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-pillar-card]");
      gsap.fromTo(
        cards,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.16,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="belong"
      ref={containerRef}
      className="bg-warm-texture py-14 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full bg-[#174C3C]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#174C3C]">
            Our Philosophy
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#102A43] sm:text-4xl lg:text-5xl">
            {heading}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#667085] sm:text-lg">
            {description}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {STORY_PILLARS.map((pillar) => (
            <article
              key={pillar.title}
              data-pillar-card
              className="group overflow-hidden rounded-3xl bg-white shadow-md shadow-[#102A43]/6 ring-1 ring-[#102A43]/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#F4EDE0]">
                <HostelImage
                  src={pillar.image.src}
                  alt={pillar.image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#102A43]/65 to-transparent" />
                <span className="absolute bottom-3.5 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-[#174C3C] backdrop-blur-sm">
                  {pillar.label}
                </span>
              </div>

              <div className="p-6 sm:p-7">
                <h3 className="font-display text-xl font-bold text-[#102A43]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#667085] sm:text-base">
                  {pillar.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
