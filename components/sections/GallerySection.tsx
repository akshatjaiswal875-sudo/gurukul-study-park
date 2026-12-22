"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HostelImage } from "@/components/ui/HostelImage";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { GALLERY_CATEGORIES } from "@/lib/constants/hostel";
import type { PublicGalleryItem } from "@/lib/db/queries";

gsap.registerPlugin(ScrollTrigger);

interface GallerySectionProps {
  items: PublicGalleryItem[];
}

const ASPECT_CLASSES = [
  "w-[82vw] sm:w-[440px] aspect-[4/3]",
  "w-[78vw] sm:w-[360px] aspect-[3/4]",
  "w-[85vw] sm:w-[500px] aspect-[16/10]",
  "w-[80vw] sm:w-[400px] aspect-square",
] as const;

export function GallerySection({ items }: GallerySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useSmoothScroll();

  const availableCategories = useMemo(() => {
    const present = new Set(items.map((item) => item.category));
    return ["All", ...GALLERY_CATEGORIES.filter((c) => present.has(c))];
  }, [items]);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "All") return items;
    return items.filter((item) => item.category === selectedCategory);
  }, [items, selectedCategory]);

  const enableHorizontalPin =
    selectedCategory === "All" && !reducedMotion && filteredItems.length > 2;

  useEffect(() => {
    if (!enableHorizontalPin) {
      ScrollTrigger.refresh();
      return;
    }

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const triggerEl = triggerRef.current;
      const trackEl = trackRef.current;
      if (!triggerEl || !trackEl) return;

      const getScrollAmount = () => {
        const overflow = trackEl.scrollWidth - triggerEl.clientWidth + 64;
        return Math.max(0, overflow);
      };

      if (getScrollAmount() <= 40) return;

      const tween = gsap.to(trackEl, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: triggerEl,
          start: "top 12%",
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          scrub: 0.85,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, [enableHorizontalPin, filteredItems.length]);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="scroll-mt-20 bg-warm-texture py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-[#174C3C]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#174C3C]">
              Photo Gallery
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#102A43] sm:text-4xl lg:text-5xl">
              A Glimpse Into Our Happy Home.
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#667085] sm:text-sm">
            Moments from Gurukul Study Park — from school science projects and
            birthday celebrations to educational trips and daily hostel life.
          </p>
        </div>

        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Filter gallery by category"
          className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-2"
        >
          {availableCategories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                  active
                    ? "bg-[#174C3C] text-white shadow-sm"
                    : "bg-white text-[#102A43]/80 ring-1 ring-[#102A43]/10 hover:bg-[#174C3C]/8"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Horizontal Scroll Strip (Pinned on Desktop for "All", Scrollable/Grid otherwise) */}
      {filteredItems.length === 0 ? (
        <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white p-10 text-center text-sm text-[#667085] shadow-sm">
            No gallery images are published in this category yet.
          </div>
        </div>
      ) : enableHorizontalPin ? (
        <div ref={triggerRef} className="mt-10 overflow-hidden">
          <div
            ref={trackRef}
            className="no-scrollbar flex items-center gap-6 overflow-x-auto px-4 pb-4 sm:px-6 lg:overflow-visible lg:px-12"
          >
            {filteredItems.map((item, idx) => {
              const sizeClass = ASPECT_CLASSES[idx % ASPECT_CLASSES.length];
              return (
                <figure
                  key={item.id}
                  className={`group relative shrink-0 overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-[#102A43]/8 ${sizeClass}`}
                >
                  <HostelImage
                    src={item.imageUrl}
                    alt={item.altText}
                    fill
                    sizes="(max-width: 640px) 85vw, 500px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#102A43]/85 via-[#102A43]/15 to-transparent"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <span className="inline-block rounded-full bg-[#F5D98A]/90 px-2.5 py-0.5 text-[11px] font-bold text-[#102A43]">
                      {item.category}
                    </span>
                    <p className="mt-2 font-display text-lg font-bold leading-snug">
                      {item.title}
                    </p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <figure
                key={item.id}
                className="group relative aspect-[4/3] overflow-hidden rounded-3xl bg-white shadow-md ring-1 ring-[#102A43]/8"
              >
                <HostelImage
                  src={item.imageUrl}
                  alt={item.altText}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#102A43]/85 via-[#102A43]/15 to-transparent"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <span className="inline-block rounded-full bg-[#F5D98A]/90 px-2.5 py-0.5 text-[11px] font-bold text-[#102A43]">
                    {item.category}
                  </span>
                  <p className="mt-2 font-display text-lg font-bold">
                    {item.title}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
