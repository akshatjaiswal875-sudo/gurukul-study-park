import React from "react";
import { CalendarHeart, HeartHandshake, ShieldCheck } from "lucide-react";
import { BookingForm } from "@/components/ui/BookingForm";
import type { PublicTimeSlotItem } from "@/lib/db/queries";

interface VisitBookingSectionProps {
  heading: string;
  description: string;
  timeSlots: PublicTimeSlotItem[];
}

export function VisitBookingSection({
  heading,
  description,
  timeSlots,
}: VisitBookingSectionProps) {
  return (
    <section id="book-visit" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Warm Invitation */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center rounded-full bg-[#E69A52]/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#102A43]">
              Plan Your Visit
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#102A43] sm:text-4xl lg:text-5xl">
              {heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#667085] sm:text-lg">
              {description}
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3.5 rounded-2xl bg-[#FFF9F0] p-4 ring-1 ring-[#102A43]/6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#174C3C] text-[#F5D98A]">
                  <CalendarHeart className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#102A43]">
                    Walk Through Our Home
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#667085] sm:text-sm">
                    See the living quarters, study rooms, dining hall, kitchen
                    practices, and outdoor play spaces in person.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl bg-[#FFF9F0] p-4 ring-1 ring-[#102A43]/6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#226B50] text-white">
                  <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#102A43]">
                    Meet The Warden &amp; Team
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#667085] sm:text-sm">
                    Talk openly with our team about your child&apos;s daily
                    routine, comfort, and study atmosphere.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl bg-[#FFF9F0] p-4 ring-1 ring-[#102A43]/6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#102A43] text-[#F5D98A]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#102A43]">
                    Private &amp; Respectful Handling
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#667085] sm:text-sm">
                    Your family&apos;s contact information is kept confidential
                    and used solely to coordinate your hostel visit.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Functional Booking Form */}
          <div className="lg:col-span-7">
            <BookingForm timeSlots={timeSlots} />
          </div>
        </div>
      </div>
    </section>
  );
}
