"use client";

import React, { useEffect, useState } from "react";
import { CalendarHeart, Menu, MessageCircle, X } from "lucide-react";
import {
  findVisibleSectionElement,
  getSectionDocumentTop,
  useSmoothScroll,
} from "@/components/providers/SmoothScrollProvider";

interface NavbarProps {
  whatsappUrl: string | null;
}

const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "About Us", id: "about" },
  { label: "Our Life", id: "our-life" },
  { label: "Facilities", id: "facilities" },
  { label: "Gallery", id: "gallery" },
  { label: "Contact", id: "contact" },
] as const;

export function Navbar({ whatsappUrl }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const updateActiveAndScrolled = () => {
      const y = window.scrollY;
      setScrolled(y > 48);

      const probeY = y + 140;
      let current = "home";
      for (const item of NAV_LINKS) {
        const el = findVisibleSectionElement(item.id);
        if (!el) continue;
        const top = getSectionDocumentTop(el);
        if (probeY >= top) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    updateActiveAndScrolled();
    window.addEventListener("scroll", updateActiveAndScrolled, {
      passive: true,
    });
    return () => window.removeEventListener("scroll", updateActiveAndScrolled);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const navigateToSection = (sectionId: string) => {
    setMobileOpen(false);
    setActiveId(sectionId);
    scrollTo(sectionId);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-[#102A43]/10 bg-[#FFF9F0]/95 text-[#102A43] shadow-sm backdrop-blur-md"
          : "bg-gradient-to-b from-[#102A43]/75 via-[#102A43]/40 to-transparent text-white"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => navigateToSection("home")}
          className="group flex shrink-0 cursor-pointer items-center gap-2.5 rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E69A52]"
        >
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
              scrolled || mobileOpen
                ? "bg-[#174C3C] text-[#F5D98A]"
                : "border border-white/20 bg-white/15 text-[#F5D98A] backdrop-blur-sm"
            }`}
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 10.5L12 3l9 7.5" />
              <path d="M5.5 9.5V20a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V9.5" />
              <path d="M9.5 21v-6a2.5 2.5 0 0 1 5 0v6" />
            </svg>
          </span>
          <div className="whitespace-nowrap leading-tight">
            <span className="block font-display text-sm font-bold tracking-tight sm:text-base xl:text-lg">
              Gurukul Study Park
            </span>
            <span
              className={`hidden text-[11px] font-medium tracking-wide sm:block ${
                scrolled || mobileOpen ? "text-[#226B50]" : "text-[#F5D98A]"
              }`}
            >
              A Home Away From Home
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-0.5 lg:flex xl:gap-1"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => navigateToSection(item.id)}
                className={`cursor-pointer whitespace-nowrap rounded-full px-2.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E69A52] xl:px-3.5 xl:text-sm ${
                  scrolled
                    ? isActive
                      ? "bg-[#174C3C]/12 text-[#174C3C]"
                      : "text-[#102A43]/85 hover:bg-[#174C3C]/8 hover:text-[#174C3C]"
                    : isActive
                      ? "bg-white/20 text-white"
                      : "text-white/90 hover:bg-white/15 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden shrink-0 items-center gap-2 lg:flex xl:gap-2.5">
          {whatsappUrl ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex whitespace-nowrap items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E69A52] xl:px-4 xl:text-sm ${
                scrolled
                  ? "border border-[#226B50]/30 text-[#174C3C] hover:bg-[#226B50]/8"
                  : "border border-white/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20"
              }`}
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              WhatsApp Us
            </a>
          ) : (
            <button
              type="button"
              onClick={() => navigateToSection("contact")}
              title="Direct WhatsApp number is being updated"
              className={`inline-flex cursor-pointer whitespace-nowrap items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E69A52] xl:px-4 xl:text-sm ${
                scrolled
                  ? "border border-[#102A43]/15 text-[#667085] hover:bg-[#102A43]/5"
                  : "border border-white/25 bg-white/10 text-white/90 backdrop-blur-sm hover:bg-white/20"
              }`}
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              WhatsApp Us
            </button>
          )}

          <button
            type="button"
            onClick={() => navigateToSection("book-visit")}
            className="inline-flex cursor-pointer whitespace-nowrap items-center gap-1.5 rounded-full bg-[#E69A52] px-4 py-2 text-xs font-bold text-[#102A43] shadow-sm transition-all hover:bg-[#ebaa6a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D98A] xl:px-5 xl:text-sm"
          >
            <CalendarHeart className="h-4 w-4 shrink-0" aria-hidden="true" />
            Book a Visit
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => navigateToSection("book-visit")}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-[#E69A52] px-3.5 py-2 text-xs font-bold text-[#102A43] shadow-sm sm:text-sm"
          >
            Book a Visit
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E69A52] ${
              scrolled || mobileOpen
                ? "text-[#102A43] hover:bg-[#102A43]/8"
                : "text-white hover:bg-white/15"
            }`}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-x-0 bottom-0 top-[64px] -z-10 bg-black/30 backdrop-blur-[1px] lg:hidden"
          />
          <div
            id="mobile-navigation-drawer"
            className="max-h-[calc(100dvh-64px)] overflow-y-auto border-t border-[#102A43]/10 bg-[#FFF9F0] px-4 pb-6 pt-3 text-[#102A43] shadow-lg lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => navigateToSection(item.id)}
                    className={`min-h-12 cursor-pointer rounded-xl px-3.5 py-3 text-left text-base font-semibold transition-colors ${
                      isActive
                        ? "bg-[#174C3C]/12 text-[#174C3C]"
                        : "text-[#102A43] hover:bg-[#174C3C]/8 hover:text-[#174C3C]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => navigateToSection("book-visit")}
                className="flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#226B50] px-5 py-3 text-sm font-bold text-white shadow-sm"
              >
                <CalendarHeart className="h-4 w-4" aria-hidden="true" />
                Book a Visit
              </button>
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-full border border-[#226B50]/30 bg-white px-5 py-3 text-sm font-bold text-[#174C3C]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Us
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => navigateToSection("contact")}
                  className="flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#102A43]/20 bg-white px-5 py-3 text-sm font-semibold text-[#667085]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Contact Details
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </header>
  );
}
