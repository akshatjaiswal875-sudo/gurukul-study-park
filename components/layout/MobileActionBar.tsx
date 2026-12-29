"use client";

import React from "react";
import { CalendarHeart, MessageCircle } from "lucide-react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

interface MobileActionBarProps {
  whatsappUrl: string | null;
}

export function MobileActionBar({ whatsappUrl }: MobileActionBarProps) {
  const { scrollTo } = useSmoothScroll();

  return (
    <nav
      aria-label="Quick contact actions"
      className="mobile-action-bar fixed inset-x-0 bottom-0 z-50 border-t border-[#102A43]/10 bg-[#FFF9F0]/96 px-3 pt-2.5 shadow-[0_-8px_30px_rgba(16,42,67,0.10)] backdrop-blur-xl sm:hidden"
      style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => scrollTo("book-visit")}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#226B50] px-3 text-sm font-bold text-white shadow-sm transition active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E69A52] focus-visible:ring-offset-2"
        >
          <CalendarHeart className="h-4 w-4" aria-hidden="true" />
          Book a Visit
        </button>
        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#226B50]/20 bg-white px-3 text-sm font-bold text-[#174C3C] transition active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E69A52] focus-visible:ring-offset-2"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </a>
        ) : (
          <button
            type="button"
            onClick={() => scrollTo("contact")}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#226B50]/20 bg-white px-3 text-sm font-bold text-[#174C3C] transition active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E69A52] focus-visible:ring-offset-2"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Contact Us
          </button>
        )}
      </div>
    </nav>
  );
}
