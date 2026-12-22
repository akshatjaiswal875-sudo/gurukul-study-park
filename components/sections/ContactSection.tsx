import React from "react";
import {
  CalendarHeart,
  Compass,
  MapPin,
  MessageCircle,
  Navigation,
} from "lucide-react";
import { HOSTEL_INFO, getGoogleMapsDirectionsUrl } from "@/lib/constants/hostel";
import { SectionScrollButton } from "@/components/ui/SectionScrollButton";

interface ContactSectionProps {
  whatsappUrl: string | null;
}

export function ContactSection({ whatsappUrl }: ContactSectionProps) {
  const mapsUrl = getGoogleMapsDirectionsUrl();

  return (
    <section id="contact" className="scroll-mt-20 bg-warm-texture py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full bg-[#102A43]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#102A43]">
            Location &amp; Directions
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#102A43] sm:text-4xl lg:text-5xl">
            Find Your Way To Gurukul.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#667085] sm:text-lg">
            Located in a peaceful residential neighbourhood of Sainik Kunj,
            Nanda Nagar (Kunraghat), Gorakhpur.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Address & Contact Card */}
          <div className="flex flex-col justify-between rounded-3xl bg-white p-7 shadow-lg shadow-[#102A43]/6 ring-1 ring-[#102A43]/8 sm:p-10 lg:col-span-7">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#174C3C] text-[#F5D98A]">
                  <MapPin className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#102A43]">
                    {HOSTEL_INFO.name}
                  </h3>
                  <address className="mt-2 not-italic text-base leading-relaxed text-[#263238]">
                    <p>{HOSTEL_INFO.addressLine1}</p>
                    <p>{HOSTEL_INFO.addressLine2}</p>
                    <p>{HOSTEL_INFO.cityStatePin}</p>
                  </address>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl bg-[#FFF9F0] p-4 ring-1 ring-[#E69A52]/25">
                <Compass
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#E69A52]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#102A43]">
                    Nearby Landmarks
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#263238]">
                    {HOSTEL_INFO.landmarks}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-dashed border-[#102A43]/20 bg-[#FFF9F0]/50 p-4 text-sm text-[#667085]">
                <p className="font-semibold text-[#102A43]">
                  Direct Office Phone &amp; Email
                </p>
                <p className="mt-1 text-xs leading-relaxed sm:text-sm">
                  Official telephone and email contact placeholders are
                  displayed here until verified by the hostel administration.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#102A43] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#193d5f]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Get Google Maps Directions
              </a>

              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#226B50] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#174C3C]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full border border-[#102A43]/15 bg-[#FFF9F0] px-5 py-3 text-xs font-semibold text-[#667085]">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp number updating soon
                </span>
              )}

              <SectionScrollButton
                targetSection="book-visit"
                className="inline-flex items-center gap-2 rounded-full bg-[#E69A52] px-6 py-3 text-sm font-bold text-[#102A43] shadow-sm transition hover:bg-[#eeaa68]"
              >
                <CalendarHeart className="h-4 w-4" aria-hidden="true" />
                Book a Visit
              </SectionScrollButton>
            </div>
          </div>

          {/* Interactive Directions Visual Card */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#102A43] via-[#174C3C] to-[#226B50] p-8 text-white shadow-xl lg:col-span-5">
            <div>
              <span className="inline-flex rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#F5D98A]">
                Gorakhpur, Uttar Pradesh
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold leading-snug sm:text-3xl">
                Easy to Reach in Sainik Kunj, Kunraghat
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#FFF9F0]/85 sm:text-base">
                Located in Nanda Nagar (Kunraghat), just minutes from Sanatan
                Dharm Mandir and HP Defence Academy. Open Google Maps for
                turn-by-turn directions right to our gate.
              </p>
            </div>

            <div className="mt-8 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F5D98A]">
                Visiting Tip for Families
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-white/90">
                Schedule your visit slot above so our hostel warden can welcome
                your family personally and guide you through every space.
              </p>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#F5D98A] underline underline-offset-4 hover:text-white"
              >
                Open in Google Maps &rarr;
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
