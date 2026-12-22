import React from "react";
import { MapPin, MessageCircle, Navigation, CalendarHeart } from "lucide-react";
import { HOSTEL_INFO, getGoogleMapsDirectionsUrl } from "@/lib/constants/hostel";
import { SectionScrollButton } from "@/components/ui/SectionScrollButton";
import { CurrentYear } from "./CurrentYear";

interface FooterProps {
  whatsappUrl: string | null;
}

export function Footer({ whatsappUrl }: FooterProps) {
  const mapsUrl = getGoogleMapsDirectionsUrl();

  return (
    <footer className="border-t border-[#102A43]/10 bg-[#102A43] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#174C3C] text-[#F5D98A]"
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
              <div>
                <h2 className="font-display text-lg font-bold tracking-tight">
                  {HOSTEL_INFO.name}
                </h2>
                <p className="text-xs font-medium text-[#F5D98A]">
                  {HOSTEL_INFO.tagline}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/80">
              A caring residential hostel in Gorakhpur for students from KG to
              Class 12 — where children learn, play, grow and feel loved.
            </p>
            <p className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#F5D98A]">
              {HOSTEL_INFO.gradeRange}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#F5D98A]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <SectionScrollButton
                  targetSection="home"
                  className="transition hover:text-white"
                >
                  Home
                </SectionScrollButton>
              </li>
              <li>
                <SectionScrollButton
                  targetSection="about"
                  className="transition hover:text-white"
                >
                  About Us
                </SectionScrollButton>
              </li>
              <li>
                <SectionScrollButton
                  targetSection="our-life"
                  className="transition hover:text-white"
                >
                  Daily Life at Gurukul
                </SectionScrollButton>
              </li>
              <li>
                <SectionScrollButton
                  targetSection="gallery"
                  className="transition hover:text-white"
                >
                  Photo Gallery
                </SectionScrollButton>
              </li>
              <li>
                <SectionScrollButton
                  targetSection="book-visit"
                  className="transition hover:text-white"
                >
                  Book a Hostel Visit
                </SectionScrollButton>
              </li>
            </ul>
          </div>

          {/* Facilities Links */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#F5D98A]">
              Life &amp; Facilities
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <SectionScrollButton
                  targetSection="facilities"
                  className="transition hover:text-white"
                >
                  Comfortable Living Spaces
                </SectionScrollButton>
              </li>
              <li>
                <SectionScrollButton
                  targetSection="learning"
                  className="transition hover:text-white"
                >
                  Study &amp; Mentoring
                </SectionScrollButton>
              </li>
              <li>
                <SectionScrollButton
                  targetSection="healthy-food"
                  className="transition hover:text-white"
                >
                  Healthy &amp; Hygienic Food
                </SectionScrollButton>
              </li>
              <li>
                <SectionScrollButton
                  targetSection="activities"
                  className="transition hover:text-white"
                >
                  Sports &amp; Childhood Joy
                </SectionScrollButton>
              </li>
              <li>
                <SectionScrollButton
                  targetSection="parent-trust"
                  className="transition hover:text-white"
                >
                  Parent Partnership &amp; Care
                </SectionScrollButton>
              </li>
            </ul>
          </div>

          {/* Address & Contact */}
          <div className="space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#F5D98A]">
              Visit &amp; Contact
            </h3>
            <address className="not-italic text-sm leading-relaxed text-white/85">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#E69A52]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-white">
                    {HOSTEL_INFO.name}
                  </p>
                  <p>{HOSTEL_INFO.addressLine1}</p>
                  <p>{HOSTEL_INFO.addressLine2}</p>
                  <p>{HOSTEL_INFO.cityStatePin}</p>
                  <p className="mt-1.5 text-xs text-white/70">
                    {HOSTEL_INFO.landmarks}
                  </p>
                </div>
              </div>
            </address>

            <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-white/75">
              Direct phone and email contact details will be published here once
              verified by the hostel office.
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                Directions
              </a>
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#226B50] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#174C3C]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  WhatsApp
                </a>
              ) : (
                <SectionScrollButton
                  targetSection="book-visit"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E69A52] px-4 py-2 text-xs font-bold text-[#102A43] transition hover:bg-[#ebaa6a]"
                >
                  <CalendarHeart className="h-3.5 w-3.5" aria-hidden="true" />
                  Book Visit
                </SectionScrollButton>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/70 sm:flex-row">
          <p>
            &copy; <CurrentYear /> {HOSTEL_INFO.name}, Gorakhpur. All rights
            reserved.
          </p>
          <p className="text-center sm:text-right">
            {HOSTEL_INFO.supportingMessage}
          </p>
        </div>
      </div>
    </footer>
  );
}
