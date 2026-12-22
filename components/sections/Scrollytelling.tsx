"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HostelImage } from "@/components/ui/HostelImage";
import { findVisibleSectionElement } from "@/components/providers/SmoothScrollProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { HOSTEL_IMAGES } from "@/lib/images";

gsap.registerPlugin(ScrollTrigger);

interface Chapter {
  id: string;
  chapterLabel: string;
  heading: string;
  story: string;
  imageSrc: string;
  imageAlt: string;
  accentLabel: string;
}

const CHAPTERS: Chapter[] = [
  {
    id: "morning-routine",
    chapterLabel: "Chapter 01 • Morning Routine",
    heading: "Every Beautiful Day Begins With A Smile.",
    story:
      "Fresh mornings, positive energy and healthy daily habits help children start their day with enthusiasm.",
    imageSrc: HOSTEL_IMAGES.morningRoutine.src,
    imageAlt: HOSTEL_IMAGES.morningRoutine.alt,
    accentLabel: "Fresh Mornings & Good Habits",
  },
  {
    id: "study-hours",
    chapterLabel: "Chapter 02 • Study Hours",
    heading: "Dream Big. Learn Every Day.",
    story:
      "A peaceful study environment and proper guidance help children stay focused, develop confidence and move towards their goals.",
    imageSrc: HOSTEL_IMAGES.childrenStudying.src,
    imageAlt: HOSTEL_IMAGES.childrenStudying.alt,
    accentLabel: "Peaceful Focus & Guidance",
  },
  {
    id: "warden-dining",
    chapterLabel: "Chapter 03 • Warden Dining Care",
    heading: "Food Made With Care. Served With Love.",
    story:
      "At Gurukul, mealtimes are about nourishment, togetherness and the warmth of sharing food like a family.",
    imageSrc: HOSTEL_IMAGES.wardenDining.src,
    imageAlt: HOSTEL_IMAGES.wardenDining.alt,
    accentLabel: "Warmth Around The Table",
  },
  {
    id: "evening-sports",
    chapterLabel: "Chapter 04 • Evening Sports",
    heading: "Play Together. Grow Together.",
    story:
      "Sports, outdoor activities and friendships make childhood joyful and help children develop confidence and teamwork.",
    imageSrc: HOSTEL_IMAGES.eveningSports.src,
    imageAlt: HOSTEL_IMAGES.eveningSports.alt,
    accentLabel: "Joyful Play & Friendships",
  },
];

export function Scrollytelling() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bgImgRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeChapter, setActiveChapter] = useState(0);
  const { reducedMotion } = useSmoothScroll();

  useEffect(() => {
    if (reducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const pinEl = pinRef.current;
      if (!pinEl) return;

      // Initial state: Chapter 0 visible, Chapters 1..3 hidden
      layerRefs.current.forEach((el, idx) => {
        if (!el) return;
        gsap.set(el, {
          autoAlpha: idx === 0 ? 1 : 0,
          zIndex: idx + 1,
        });
      });

      bgImgRefs.current.forEach((el, idx) => {
        if (!el) return;
        gsap.set(el, {
          scale: idx === 0 ? 1 : 1,
          yPercent: idx === 0 ? 0 : 4,
        });
      });

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        gsap.set(el, {
          y: idx === 0 ? 0 : 36,
          opacity: idx === 0 ? 1 : 0,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinEl,
          start: "top top",
          end: `+=${CHAPTERS.length * 950}`,
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          onUpdate: (self) => {
            const idx = Math.min(
              CHAPTERS.length - 1,
              Math.floor(self.progress * CHAPTERS.length)
            );
            setActiveChapter(idx);
          },
        },
      });

      CHAPTERS.forEach((_, idx) => {
        const currentBg = bgImgRefs.current[idx];
        const currentCard = cardRefs.current[idx];

        if (currentBg) {
          tl.to(
            currentBg,
            {
              scale: 1.08,
              yPercent: -3,
              duration: 1,
              ease: "none",
            },
            idx
          );
        }

        if (idx < CHAPTERS.length - 1) {
          const nextLayer = layerRefs.current[idx + 1];
          const nextCard = cardRefs.current[idx + 1];
          const currentLayer = layerRefs.current[idx];

          if (currentCard) {
            tl.to(
              currentCard,
              { y: -24, opacity: 0, duration: 0.25, ease: "power2.in" },
              idx + 0.7
            );
          }
          if (currentLayer) {
            tl.to(
              currentLayer,
              { autoAlpha: 0, duration: 0.3, ease: "power1.inOut" },
              idx + 0.75
            );
          }
          if (nextLayer) {
            tl.to(
              nextLayer,
              { autoAlpha: 1, duration: 0.35, ease: "power1.inOut" },
              idx + 0.75
            );
          }
          if (nextCard) {
            tl.fromTo(
              nextCard,
              { y: 36, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.35, ease: "power2.out" },
              idx + 0.85
            );
          }
        }
      });

      return () => {
        tl.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, [reducedMotion]);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== "mouse") return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${(-relY * 5).toFixed(2)}deg) rotateY(${(relX * 6).toFixed(2)}deg)`;
  };

  const handleCardPointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform =
      "perspective(900px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <section
      id="our-life"
      ref={wrapperRef}
      aria-label="A Day at Gurukul Study Park"
      className="relative bg-[#102A43] text-white"
    >
      {/* Desktop Pinned Scrollytelling Experience */}
      {!reducedMotion && (
        <div
          ref={pinRef}
          className="relative hidden h-screen w-full overflow-hidden lg:block"
        >
          {CHAPTERS.map((chapter, idx) => (
            <div
              key={chapter.id}
              ref={(el) => {
                layerRefs.current[idx] = el;
              }}
              className="absolute inset-0 h-full w-full"
            >
              {/* Parallax + Zoom Image Layer */}
              <div
                ref={(el) => {
                  bgImgRefs.current[idx] = el;
                }}
                className="absolute -inset-6 will-change-transform"
              >
                <HostelImage
                  src={chapter.imageSrc}
                  alt={chapter.imageAlt}
                  fill
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </div>

              {/* Readability Vignette */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#102A43]/85 via-[#102A43]/35 to-[#102A43]/45"
              />

              {/* Glassmorphism Caption Card */}
              <div className="relative z-10 mx-auto flex h-full max-w-7xl items-end px-8 pb-20">
                <div
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  onPointerMove={handleCardPointerMove}
                  onPointerLeave={handleCardPointerLeave}
                  className="max-w-2xl rounded-3xl border border-white/25 bg-[#102A43]/60 p-8 shadow-2xl backdrop-blur-xl transition-transform duration-200 will-change-transform"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-[#E69A52] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#102A43]">
                      {chapter.chapterLabel}
                    </span>
                    <span className="text-xs font-semibold text-[#F5D98A]">
                      {chapter.accentLabel}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight text-white">
                    {chapter.heading}
                  </h2>

                  <p className="mt-4 text-lg leading-relaxed text-[#FFF9F0]/90">
                    {chapter.story}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {/* Chapter Progress Indicator */}
          <div
            aria-label="Story chapter progress"
            className="pointer-events-none absolute right-8 top-1/2 z-30 flex -translate-y-1/2 flex-col gap-3"
          >
            {CHAPTERS.map((chapter, idx) => (
              <div
                key={chapter.id}
                className="flex items-center justify-end gap-2.5"
              >
                <span
                  className={`text-xs font-semibold transition-opacity duration-300 ${
                    activeChapter === idx
                      ? "text-[#F5D98A] opacity-100"
                      : "text-white/50 opacity-0"
                  }`}
                >
                  0{idx + 1}
                </span>
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    activeChapter === idx
                      ? "h-8 w-2 bg-[#E69A52]"
                      : "h-2 w-2 bg-white/40"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Mobile & Reduced Motion Interactive Chapter Experience */}
      <div
        className={`${
          reducedMotion ? "block" : "block lg:hidden"
        } mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20`}
      >
        <div className="mb-6 max-w-2xl">
          <span className="inline-flex rounded-full bg-[#226B50] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#F5D98A]">
            Daily Life at Gurukul
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
            From Bright Mornings To Joyful Evenings
          </h2>
        </div>

        {/* Sticky Mobile Chapter Quick-Jump Bar */}
        <div className="no-scrollbar sticky top-[60px] z-20 -mx-4 mb-6 flex gap-2 overflow-x-auto border-y border-white/10 bg-[#102A43]/95 px-4 py-2.5 backdrop-blur-md sm:-mx-6 sm:px-6">
          {CHAPTERS.map((chapter, idx) => (
            <button
              key={chapter.id}
              type="button"
              onClick={() => {
                setActiveChapter(idx);
                const el = findVisibleSectionElement(`mobile-${chapter.id}`);
                if (el) {
                  const y = el.getBoundingClientRect().top + window.scrollY - 120;
                  window.scrollTo({ top: Math.max(0, y), behavior: reducedMotion ? "auto" : "smooth" });
                }
              }}
              className={`shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                activeChapter === idx
                  ? "bg-[#E69A52] text-[#102A43]"
                  : "bg-white/10 text-white/85 hover:bg-white/20"
              }`}
            >
              0{idx + 1} • {chapter.accentLabel.split(" & ")[0]}
            </button>
          ))}
        </div>

        <div className="space-y-6 sm:space-y-8">
          {CHAPTERS.map((chapter, idx) => (
            <article
              key={chapter.id}
              id={`mobile-${chapter.id}`}
              className="overflow-hidden rounded-3xl border border-white/15 bg-[#174C3C]/35 shadow-xl"
            >
              <div className="relative aspect-[16/10] w-full">
                <HostelImage
                  src={chapter.imageSrc}
                  alt={chapter.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/75 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 rounded-full bg-[#E69A52] px-3 py-1 text-[11px] font-bold text-[#102A43]">
                  0{idx + 1} • {chapter.chapterLabel.split("•")[1]?.trim() || chapter.chapterLabel}
                </span>
              </div>

              <div className="p-5 sm:p-8">
                <p className="text-xs font-semibold text-[#F5D98A]">
                  {chapter.accentLabel}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-white sm:text-2xl">
                  {chapter.heading}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#FFF9F0]/90 sm:mt-3 sm:text-base">
                  {chapter.story}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
