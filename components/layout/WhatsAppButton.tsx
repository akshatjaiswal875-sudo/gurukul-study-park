"use client";

import React, { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

interface WhatsAppButtonProps {
  whatsappUrl: string | null;
}

export function WhatsAppButton({ whatsappUrl }: WhatsAppButtonProps) {
  const [showUnavailableNote, setShowUnavailableNote] = useState(false);
  const { scrollTo } = useSmoothScroll();

  if (whatsappUrl) {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Gurukul Study Park on WhatsApp"
        className="group fixed bottom-6 right-6 z-40 hidden h-auto items-center justify-center gap-2.5 rounded-full bg-[#226B50] px-4 py-3 text-white shadow-lg shadow-[#102A43]/25 ring-2 ring-white/85 transition-all duration-200 hover:scale-105 hover:bg-[#174C3C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E69A52] sm:flex"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="text-sm font-bold">WhatsApp Us</span>
      </a>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-2 sm:flex">
      {showUnavailableNote && (
        <div
          role="status"
          className="max-w-xs rounded-2xl border border-[#102A43]/10 bg-white p-3.5 text-xs text-[#263238] shadow-xl"
        >
          <div className="flex items-start justify-between gap-2">
            <p className="leading-relaxed">
              Direct WhatsApp contact details are currently being updated. You
              can{" "}
              <button
                type="button"
                onClick={() => {
                  setShowUnavailableNote(false);
                  scrollTo("book-visit");
                }}
                className="cursor-pointer font-bold text-[#226B50] underline"
              >
                book a hostel visit
              </button>{" "}
              anytime.
            </p>
            <button
              type="button"
              onClick={() => setShowUnavailableNote(false)}
              aria-label="Dismiss WhatsApp notice"
              className="rounded-md p-1 text-[#667085] hover:bg-[#102A43]/5"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setShowUnavailableNote((prev) => !prev)}
        aria-label="WhatsApp contact details status"
        className="flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#102A43]/15 bg-white/95 px-4 py-3 text-[#102A43] shadow-lg backdrop-blur-sm transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E69A52]"
      >
        <MessageCircle className="h-5 w-5 text-[#226B50]" aria-hidden="true" />
        <span className="text-sm font-semibold">WhatsApp Us</span>
      </button>
    </div>
  );
}
