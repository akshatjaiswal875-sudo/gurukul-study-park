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
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.08 },
          {
            scale: 1,
            duration: 2.2,
            ease: "power2.out",
          }
        );
      }

      if (contentRef.current) {
        const items = contentRef.current.querySelectorAll("[data-hero-reveal]");
        gsap.fromTo(
          items,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
            delay: 0.1,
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
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#102A43]"
    >
      {/* Background Photography with subtle zoom */}
      <div ref={bgRef} className="absolute inset-0 will-change-transform">
        <HostelImage
          src={HOSTEL_IMAGES.heroCampus.src}
          alt={HOSTEL_IMAGES.heroCampus.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Warm dark readable overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#102A43]/72 via-[#102A43]/48 to-[#102A43]/82"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#102A43]/75 via-[#102A43]/35 to-transparent"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        <div ref={contentRef} className="max-w-3xl">
          <div
            data-hero-reveal
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#F5D98A]/45 bg-[#174C3C]/75 px-4 py-1.5 text-xs font-bold tracking-wide text-[#F5D98A] backdrop-blur-md sm:text-sm"
          >
            <span className="h-2 w-2 rounded-full bg-[#E69A52]" />
            <span>For Children {gradeIndicator} • Gorakhpur</span>
          </div>

          <h1
            data-hero-reveal
            className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {heading}
          </h1>

          <p
            data-hero-reveal
            className="mt-6 max-w-2xl text-lg leading-relaxed text-[#FFF9F0]/92 sm:text-xl"
          >
            {description}
          </p>

          <p
            data-hero-reveal
            className="mt-3 text-sm font-medium italic text-[#F5D98A]/95 sm:text-base"
          >
            &ldquo;Where children learn, play, grow and feel loved.&rdquo;
          </p>

          <div
            data-hero-reveal
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <a
              href="#our-life"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#our-life");
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#226B50] px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-[#102A43]/30 transition-all hover:bg-[#174C3C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D98A]"
            >
              <Compass className="h-5 w-5" aria-hidden="true" />
              {primaryCta}
            </a>

            <a
              href="#book-visit"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#book-visit");
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E69A52] px-7 py-3.5 text-base font-bold text-[#102A43] shadow-lg shadow-[#102A43]/25 transition-all hover:bg-[#eeaa68] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <CalendarHeart className="h-5 w-5" aria-hidden="true" />
              {secondaryCta}
            </a>
          </div>
        </div>
      </div>

      {/* Scroll-down indicator */}
      <a
        href="#belong"
        onClick={(e) => {
          e.preventDefault();
          scrollTo("#belong");
        }}
        aria-label="Scroll down to discover Gurukul Study Park"
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-xs font-semibold tracking-widest text-white/80 uppercase transition-colors hover:text-[#F5D98A]"
      >
        <span>Scroll</span>
        <span className="flex h-9 w-6 items-start justify-center rounded-full border border-white/40 p-1.5">
          <ArrowDown
            className="h-3.5 w-3.5 animate-bounce text-[#F5D98A]"
            aria-hidden="true"
          />
        </span>
      </a>
    </section>
  );
}
