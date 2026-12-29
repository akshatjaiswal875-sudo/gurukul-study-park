"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown, CalendarHeart, Compass } from "lucide-react";
import { HostelImage } from "@/components/ui/HostelImage";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { HOSTEL_IMAGES } from "@/lib/images";

interface HeroProps {
  heading: string;
  description: string;
  gradeIndicator: string;
  primaryCta: string;
  secondaryCta: string;
}

export function Hero({
  heading,
  description,
  gradeIndicator,
  primaryCta,
  secondaryCta,
}: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { scrollTo, reducedMotion } = useSmoothScroll();

  useEffect(() => {
    // Keep the first mobile viewport responsive: avoid entrance timelines on phones.
    if (reducedMotion || window.matchMedia("(max-width: 767px)").matches) return;

    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.06 },
          { scale: 1, duration: 1.6, ease: "power2.out" }
        );
      }

      if (contentRef.current) {
        const items = contentRef.current.querySelectorAll("[data-hero-reveal]");
        gsap.fromTo(
          items,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
            delay: 0.05,
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#102A43] sm:min-h-[100svh]"
    >
      <div ref={bgRef} className="absolute inset-0">
        <HostelImage
          src={HOSTEL_IMAGES.heroCampus.src}
          alt={HOSTEL_IMAGES.heroCampus.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[58%_center] sm:object-[50%_30%]"
        />
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#102A43]/70 via-[#102A43]/58 to-[#102A43]/90 sm:from-[#102A43]/72 sm:via-[#102A43]/48 sm:to-[#102A43]/82"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#102A43]/55 via-[#102A43]/20 to-transparent sm:from-[#102A43]/75 sm:via-[#102A43]/35"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-28 pt-28 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8">
        <div ref={contentRef} className="max-w-3xl">
          <div
            data-hero-reveal
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#F5D98A]/40 bg-[#174C3C]/85 px-3.5 py-2 text-[11px] font-bold tracking-wide text-[#F5D98A] backdrop-blur-md sm:mb-6 sm:px-4 sm:text-sm"
          >
            <span className="h-2 w-2 rounded-full bg-[#E69A52]" />
            <span>For Children {gradeIndicator} · Gorakhpur</span>
          </div>

          <h1
            data-hero-reveal
            className="max-w-[14ch] font-display text-[clamp(2.35rem,10.5vw,3.45rem)] font-extrabold leading-[1.04] tracking-[-0.045em] text-white sm:max-w-3xl sm:text-5xl sm:leading-[1.08] md:text-6xl lg:text-7xl"
          >
            {heading}
          </h1>

          <p
            data-hero-reveal
            className="mt-5 max-w-xl text-[15px] leading-7 text-[#FFF9F0]/95 sm:mt-6 sm:text-xl sm:leading-relaxed"
          >
            {description}
          </p>

          <p
            data-hero-reveal
            className="mt-3 max-w-md text-sm font-medium italic leading-6 text-[#F5D98A] sm:mt-3 sm:text-base"
          >
            &ldquo;Where children learn, play, grow and feel loved.&rdquo;
          </p>

          <div
            data-hero-reveal
            className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center sm:gap-3.5"
          >
            <button
              type="button"
              onClick={() => scrollTo("our-life")}
              className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#226B50] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#102A43]/30 transition active:scale-[0.98] hover:bg-[#174C3C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D98A] sm:w-auto sm:rounded-full sm:px-7 sm:text-base"
            >
              <Compass className="h-5 w-5" aria-hidden="true" />
              {primaryCta}
            </button>

            <button
              type="button"
              onClick={() => scrollTo("book-visit")}
              className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#E69A52] px-6 py-3.5 text-sm font-bold text-[#102A43] shadow-lg shadow-[#102A43]/25 transition active:scale-[0.98] hover:bg-[#eeaa68] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto sm:rounded-full sm:px-7 sm:text-base"
            >
              <CalendarHeart className="h-5 w-5" aria-hidden="true" />
              {secondaryCta}
            </button>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => scrollTo("belong")}
        aria-label="Scroll down to discover Gurukul Study Park"
        className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 cursor-pointer flex-col items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-white/80 transition-colors hover:text-[#F5D98A] sm:flex"
      >
        <span>Scroll</span>
        <span className="flex h-9 w-6 items-start justify-center rounded-full border border-white/40 p-1.5">
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#F5D98A]" aria-hidden="true" />
        </span>
      </button>
    </section>
  );
}
