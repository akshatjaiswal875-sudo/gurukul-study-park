"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ChevronLeft,
  ChevronRight,
  Film,
  FolderOpen,
  Images,
  Play,
  X,
} from "lucide-react";
import { HostelImage } from "@/components/ui/HostelImage";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { GALLERY_FOLDERS } from "@/lib/constants/hostel";
import type { PublicGalleryItem } from "@/lib/db/queries";
import { FULL_GALLERY_MEDIA, type GalleryMediaItem } from "@/lib/images";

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

const LEGACY_CATEGORY_TO_FOLDER: Record<string, GalleryMediaItem["folder"]> = {
  "Our Building": "Campus & Dining",
  "Living Spaces": "Celebrations & Lounge",
  "Study Area": "School & Projects",
  "Dining & Food": "Campus & Dining",
  "Outdoor Grounds": "Campus & Dining",
  "Sports & Activities": "Campus & Dining",
  "Happy Moments": "Gurukul Family",
  "Hostel Trips": "Hostel Trips",
  "Gurukul Family": "Gurukul Family",
  "School & Projects": "School & Projects",
  "Celebrations & Lounge": "Celebrations & Lounge",
  "Campus & Dining": "Campus & Dining",
};

export function GallerySection({ items }: GallerySectionProps) {
  const [selectedFolder, setSelectedFolder] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useSmoothScroll();

  // Merge DB-managed images with folder videos (and ensure real folders work seamlessly)
  const allMedia = useMemo<GalleryMediaItem[]>(() => {
    const dbImages: GalleryMediaItem[] = items.map((item) => ({
      id: item.id,
      title: item.title,
      mediaUrl: item.imageUrl,
      mediaType: item.imageUrl.toLowerCase().endsWith(".mp4")
        ? "video"
        : "image",
      folder:
        LEGACY_CATEGORY_TO_FOLDER[item.category] ?? "Gurukul Family",
      altText: item.altText,
      displayOrder: item.displayOrder,
    }));

    const existingUrls = new Set(dbImages.map((m) => m.mediaUrl));
    const missingFromFull = FULL_GALLERY_MEDIA.filter(
      (m) => m.mediaType === "video" && !existingUrls.has(m.mediaUrl)
    );

    const highlightUrls = new Set(
      FULL_GALLERY_MEDIA.filter((m) => m.isHighlight).map((m) => m.mediaUrl)
    );

    return [...dbImages, ...missingFromFull]
      .map((m) => ({
        ...m,
        isHighlight: m.isHighlight ?? highlightUrls.has(m.mediaUrl),
      }))
      .sort((a, b) => a.displayOrder - b.displayOrder);
  }, [items]);

  const folderSummaries = useMemo(() => {
    return GALLERY_FOLDERS.map((folder) => {
      const folderItems = allMedia.filter((m) => m.folder === folder.id);
      const photoCount = folderItems.filter(
        (m) => m.mediaType === "image"
      ).length;
      const videoCount = folderItems.filter(
        (m) => m.mediaType === "video"
      ).length;
      const cover =
        folderItems.find((m) => m.mediaType === "image") ?? folderItems[0];
      return {
        ...folder,
        photoCount,
        videoCount,
        totalCount: folderItems.length,
        cover,
      };
    }).filter((f) => f.totalCount > 0);
  }, [allMedia]);

  const highlightItems = useMemo(() => {
    const highlights = allMedia.filter(
      (m) => m.isHighlight && m.mediaType === "image"
    );
    return highlights.length >= 4
      ? highlights
      : allMedia.filter((m) => m.mediaType === "image").slice(0, 10);
  }, [allMedia]);

  const visibleItems = useMemo(() => {
    if (selectedFolder === "All") return highlightItems;
    return allMedia.filter((item) => item.folder === selectedFolder);
  }, [allMedia, highlightItems, selectedFolder]);

  const enableHorizontalPin =
    selectedFolder === "All" && !reducedMotion && visibleItems.length > 2;

  useEffect(() => {
    if (!enableHorizontalPin) {
      const raf = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
      return () => window.cancelAnimationFrame(raf);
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
          start: "top 14%",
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

    const raf = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(raf);
      mm.revert();
    };
  }, [enableHorizontalPin, visibleItems.length, selectedFolder]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? visibleItems[lightboxIndex] ?? null : null;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="bg-warm-texture py-14 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-[#174C3C]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#174C3C]">
              Photo &amp; Video Gallery
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#102A43] sm:text-4xl lg:text-5xl">
              A Glimpse Into Our Happy Home.
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#667085] sm:text-sm">
            Click any folder below to explore all photos and videos from our
            Gurukul family, school projects, hostel celebrations, and educational
            trips.
          </p>
        </div>

        {/* Interactive Folder Cards */}
        <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <button
            type="button"
            onClick={() => {
              setSelectedFolder("All");
              setLightboxIndex(null);
            }}
            aria-pressed={selectedFolder === "All"}
            className={`group flex cursor-pointer flex-col justify-between rounded-2xl p-4 text-left transition-all ${
              selectedFolder === "All"
                ? "bg-[#174C3C] text-white shadow-md ring-2 ring-[#174C3C]"
                : "bg-white text-[#102A43] ring-1 ring-[#102A43]/10 hover:bg-[#174C3C]/6"
            }`}
          >
            <div className="flex items-center justify-between">
              <Images
                className={`h-5 w-5 ${
                  selectedFolder === "All" ? "text-[#F5D98A]" : "text-[#226B50]"
                }`}
                aria-hidden="true"
              />
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                  selectedFolder === "All"
                    ? "bg-white/15 text-[#F5D98A]"
                    : "bg-[#102A43]/8 text-[#102A43]"
                }`}
              >
                {highlightItems.length}
              </span>
            </div>
            <div className="mt-3">
              <p className="font-display text-sm font-bold">All Highlights</p>
              <p
                className={`mt-0.5 text-[11px] ${
                  selectedFolder === "All" ? "text-white/80" : "text-[#667085]"
                }`}
              >
                Horizontal showcase
              </p>
            </div>
          </button>

          {folderSummaries.map((folder) => {
            const active = selectedFolder === folder.id;
            return (
              <button
                key={folder.id}
                type="button"
                onClick={() => {
                  setSelectedFolder(folder.id);
                  setLightboxIndex(null);
                }}
                aria-pressed={active}
                className={`group flex cursor-pointer flex-col justify-between rounded-2xl p-4 text-left transition-all ${
                  active
                    ? "bg-[#174C3C] text-white shadow-md ring-2 ring-[#174C3C]"
                    : "bg-white text-[#102A43] ring-1 ring-[#102A43]/10 hover:bg-[#174C3C]/6"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <FolderOpen
                    className={`h-5 w-5 shrink-0 ${
                      active ? "text-[#F5D98A]" : "text-[#E69A52]"
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      active
                        ? "bg-white/15 text-[#F5D98A]"
                        : "bg-[#102A43]/8 text-[#102A43]"
                    }`}
                  >
                    {folder.totalCount}
                  </span>
                </div>

                <div className="mt-3">
                  <p className="font-display text-sm font-bold leading-snug">
                    {folder.label}
                  </p>
                  <p
                    className={`mt-0.5 text-[11px] ${
                      active ? "text-white/80" : "text-[#667085]"
                    }`}
                  >
                    {folder.photoCount} photo{folder.photoCount === 1 ? "" : "s"}
                    {folder.videoCount > 0
                      ? ` • ${folder.videoCount} video${
                          folder.videoCount === 1 ? "" : "s"
                        }`
                      : ""}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Horizontal Scroll Strip (Pinned on Desktop for "All Highlights") */}
      {visibleItems.length === 0 ? (
        <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white p-10 text-center text-sm text-[#667085] shadow-sm">
            No items are published in this folder yet.
          </div>
        </div>
      ) : enableHorizontalPin ? (
        <div ref={triggerRef} className="mt-8 overflow-hidden sm:mt-10">
          <p className="mb-2.5 flex items-center justify-end gap-1 px-4 text-[11px] font-semibold text-[#667085] lg:hidden">
            Swipe sideways to browse highlights &rarr;
          </p>
          <div
            ref={trackRef}
            className="no-scrollbar flex snap-x snap-mandatory items-center gap-4 overflow-x-auto px-4 pb-4 sm:gap-6 sm:px-6 lg:snap-none lg:overflow-visible lg:px-12"
          >
            {visibleItems.map((item, idx) => {
              const sizeClass = ASPECT_CLASSES[idx % ASPECT_CLASSES.length];
              return (
                <figure
                  key={item.id}
                  className={`group relative shrink-0 snap-center overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-[#102A43]/8 ${sizeClass}`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="relative block h-full w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E69A52]"
                    aria-label={`View ${item.title}`}
                  >
                    <HostelImage
                      src={item.mediaUrl}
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
                        {item.folder}
                      </span>
                      <p className="mt-2 font-display text-lg font-bold leading-snug">
                        {item.title}
                      </p>
                    </figcaption>
                  </button>
                </figure>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-xl font-bold text-[#102A43]">
                {selectedFolder === "All"
                  ? "All Highlights"
                  : selectedFolder}
              </h3>
              <p className="text-xs text-[#667085]">
                Showing {visibleItems.length} item
                {visibleItems.length === 1 ? "" : "s"} — click any photo or
                video to view full size.
              </p>
            </div>
            {selectedFolder !== "All" && (
              <button
                type="button"
                onClick={() => setSelectedFolder("All")}
                className="cursor-pointer rounded-full border border-[#102A43]/15 bg-white px-4 py-1.5 text-xs font-bold text-[#102A43] hover:bg-[#102A43]/5"
              >
                Back to All Highlights
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item, idx) => (
              <figure
                key={item.id}
                className="group overflow-hidden rounded-3xl bg-white shadow-md ring-1 ring-[#102A43]/8"
              >
                {item.mediaType === "video" ? (
                  <div className="relative aspect-[4/3] bg-[#102A43]">
                    <video
                      src={item.mediaUrl}
                      controls
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-contain"
                    />
                    <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#E69A52] px-2.5 py-0.5 text-[11px] font-bold text-[#102A43]">
                      <Film className="h-3 w-3" aria-hidden="true" />
                      Video
                    </span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#F4EDE0] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E69A52]"
                    aria-label={`Open full view of ${item.title}`}
                  >
                    <HostelImage
                      src={item.mediaUrl}
                      alt={item.altText}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </button>
                )}

                <figcaption className="flex items-center justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <span className="inline-block rounded-full bg-[#174C3C]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#174C3C]">
                      {item.folder}
                    </span>
                    <p className="mt-1.5 truncate font-display text-sm font-bold text-[#102A43] sm:text-base">
                      {item.title}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Expand ${item.title}`}
                    className="shrink-0 cursor-pointer rounded-full bg-[#FFF9F0] p-2 text-[#174C3C] ring-1 ring-[#102A43]/10 transition hover:bg-[#174C3C] hover:text-white"
                  >
                    {item.mediaType === "video" ? (
                      <Play className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Images className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}

      {/* Lightbox Modal for Uncropped Full Photos & Videos (Touch-Swipe Enabled) */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-2.5 backdrop-blur-sm sm:p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[90dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-[#102A43] text-white shadow-2xl sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => {
              touchStartXRef.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              const startX = touchStartXRef.current;
              const endX = e.changedTouches[0]?.clientX;
              touchStartXRef.current = null;
              if (startX == null || endX == null) return;
              const delta = endX - startX;
              if (Math.abs(delta) > 48) {
                if (delta < 0) {
                  setLightboxIndex((prev) =>
                    prev === null ? null : (prev + 1) % visibleItems.length
                  );
                } else {
                  setLightboxIndex((prev) =>
                    prev === null
                      ? null
                      : (prev - 1 + visibleItems.length) % visibleItems.length
                  );
                }
              }
            }}
          >
            <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-3 sm:px-5 sm:py-3.5">
              <div className="min-w-0">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#F5D98A] sm:text-xs">
                  {activeLightboxItem.folder}
                </span>
                <h3 className="truncate font-display text-sm font-bold sm:text-lg">
                  {activeLightboxItem.title}
                </h3>
              </div>

              <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null
                        ? null
                        : (prev - 1 + visibleItems.length) % visibleItems.length
                    )
                  }
                  aria-label="Previous item"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null ? null : (prev + 1) % visibleItems.length
                    )
                  }
                  aria-label="Next item"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close gallery preview"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative flex min-h-[48dvh] flex-1 items-center justify-center bg-black/50 p-2 sm:min-h-[55vh] sm:p-5">
              {activeLightboxItem.mediaType === "video" ? (
                <video
                  key={activeLightboxItem.id}
                  src={activeLightboxItem.mediaUrl}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[68dvh] w-full rounded-xl"
                />
              ) : (
                <div className="relative h-[62dvh] w-full sm:h-[68vh]">
                  <HostelImage
                    src={activeLightboxItem.mediaUrl}
                    alt={activeLightboxItem.altText}
                    fill
                    sizes="95vw"
                    className="object-contain"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
