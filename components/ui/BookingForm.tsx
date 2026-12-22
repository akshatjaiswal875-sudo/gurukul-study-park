"use client";

import React, { useMemo, useState } from "react";
import {
  AlertCircle,
  CalendarCheck2,
  Clock,
  Loader2,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { STUDENT_CLASSES } from "@/lib/db/schema";
import type { PublicTimeSlotItem } from "@/lib/db/queries";
import { getTodayISTDateString, formatVisitDateDisplay } from "@/lib/utils/timezone";

interface BookingFormProps {
  timeSlots: PublicTimeSlotItem[];
}

interface BookingSuccessState {
  bookingReference: string;
  parentName: string;
  studentClass: string;
  visitDate: string;
  visitTimeSlot: string;
  status: string;
  whatsappConfigured: boolean;
  whatsappUrl: string | null;
}

export function BookingForm({ timeSlots }: BookingFormProps) {
  const minDate = useMemo(() => getTodayISTDateString(), []);

  const [parentName, setParentName] = useState("");
  const [parentPhone, setParentPhone] = useState("");
  const [studentName, setStudentName] = useState("");
  const [studentClass, setStudentClass] = useState<string>("");
  const [visitDate, setVisitDate] = useState("");
  const [visitTimeSlot, setVisitTimeSlot] = useState(
    timeSlots[0]?.slotLabel ?? ""
  );
  const [additionalMessage, setAdditionalMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot field

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [success, setSuccess] = useState<BookingSuccessState | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          parentName,
          parentPhone,
          studentName,
          studentClass,
          visitDate,
          visitTimeSlot,
          additionalMessage,
          website,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(
          data?.error ||
            "Could not submit your visit request. Please review the form and try again."
        );
        return;
      }

      setSuccess({
        bookingReference: data.booking.bookingReference,
        parentName: data.booking.parentName,
        studentClass: data.booking.studentClass,
        visitDate: data.booking.visitDate,
        visitTimeSlot: data.booking.visitTimeSlot,
        status: data.booking.status,
        whatsappConfigured: Boolean(data.whatsappConfigured),
        whatsappUrl: data.whatsappUrl ?? null,
      });

      setParentName("");
      setParentPhone("");
      setStudentName("");
      setStudentClass("");
      setVisitDate("");
      setAdditionalMessage("");
    } catch {
      setErrorMsg(
        "A network error occurred while saving your visit request. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div
        role="status"
        className="rounded-3xl border border-[#226B50]/20 bg-white p-7 shadow-xl sm:p-9"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#226B50]/12 text-[#226B50]">
          <CalendarCheck2 className="h-6 w-6" aria-hidden="true" />
        </div>

        <h3 className="mt-5 font-display text-2xl font-extrabold text-[#102A43]">
          Visit Request Received
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#667085] sm:text-base">
          Thank you, <span className="font-semibold text-[#102A43]">{success.parentName}</span>.
          Your hostel visit request has been recorded and currently holds{" "}
          <span className="inline-flex items-center rounded-full bg-[#F5D98A]/50 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-[#102A43]">
            Pending Confirmation
          </span>{" "}
          status until reviewed by our hostel office.
        </p>

        <dl className="mt-6 grid grid-cols-1 gap-3 rounded-2xl bg-[#FFF9F0] p-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-[#667085]">
              Booking Reference
            </dt>
            <dd className="mt-0.5 font-display text-base font-extrabold text-[#174C3C]">
              {success.bookingReference}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-[#667085]">
              Status
            </dt>
            <dd className="mt-0.5 font-semibold capitalize text-[#102A43]">
              {success.status} (Awaiting Admin Confirmation)
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-[#667085]">
              Preferred Date
            </dt>
            <dd className="mt-0.5 font-semibold text-[#102A43]">
              {formatVisitDateDisplay(success.visitDate)}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-[#667085]">
              Time Slot &amp; Class
            </dt>
            <dd className="mt-0.5 font-semibold text-[#102A43]">
              {success.visitTimeSlot} • {success.studentClass}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          {success.whatsappConfigured && success.whatsappUrl ? (
            <a
              href={success.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#226B50] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#174C3C]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Follow Up on WhatsApp
            </a>
          ) : (
            <div className="rounded-2xl border border-[#102A43]/10 bg-[#FFF9F0] px-4 py-3 text-xs text-[#667085]">
              WhatsApp follow-up is currently disabled while direct hostel
              contact details are being updated. Please keep your reference{" "}
              <strong className="text-[#102A43]">
                {success.bookingReference}
              </strong>{" "}
              handy.
            </div>
          )}

          <button
            type="button"
            onClick={() => setSuccess(null)}
            className="cursor-pointer rounded-full border border-[#102A43]/20 px-5 py-3 text-sm font-semibold text-[#102A43] transition hover:bg-[#102A43]/5"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-[#102A43]/10 bg-white p-6 shadow-xl shadow-[#102A43]/8 sm:p-9"
      noValidate
    >
      {/* Honeypot field hidden from human visitors */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="booking-website">Leave this field empty</label>
        <input
          id="booking-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p>{errorMsg}</p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Parent Full Name */}
        <div className="sm:col-span-2">
          <label
            htmlFor="parentName"
            className="block text-sm font-bold text-[#102A43]"
          >
            Parent / Guardian Full Name{" "}
            <span className="text-[#E69A52]" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="parentName"
            name="parentName"
            type="text"
            required
            autoComplete="name"
            placeholder="e.g., Rajesh Kumar Verma"
            value={parentName}
            onChange={(e) => setParentName(e.target.value)}
            className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-[#102A43]/15 bg-[#FFF9F0]/60 px-4 py-3 text-base text-[#263238] placeholder:text-[#667085]/70 focus:border-[#226B50] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#226B50]/20 sm:text-sm"
          />
        </div>

        {/* Contact Number */}
        <div>
          <label
            htmlFor="parentPhone"
            className="block text-sm font-bold text-[#102A43]"
          >
            Contact Number (India){" "}
            <span className="text-[#E69A52]" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="parentPhone"
            name="parentPhone"
            type="tel"
            required
            inputMode="tel"
            autoComplete="tel"
            placeholder="10-digit mobile number"
            value={parentPhone}
            onChange={(e) => setParentPhone(e.target.value)}
            className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-[#102A43]/15 bg-[#FFF9F0]/60 px-4 py-3 text-base text-[#263238] placeholder:text-[#667085]/70 focus:border-[#226B50] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#226B50]/20 sm:text-sm"
          />
        </div>

        {/* Student Name (Optional) */}
        <div>
          <label
            htmlFor="studentName"
            className="block text-sm font-bold text-[#102A43]"
          >
            Student Name{" "}
            <span className="text-xs font-normal text-[#667085]">
              (Optional)
            </span>
          </label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            placeholder="Child's name"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-[#102A43]/15 bg-[#FFF9F0]/60 px-4 py-3 text-base text-[#263238] placeholder:text-[#667085]/70 focus:border-[#226B50] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#226B50]/20 sm:text-sm"
          />
        </div>

        {/* Student's Current Class */}
        <div>
          <label
            htmlFor="studentClass"
            className="block text-sm font-bold text-[#102A43]"
          >
            Student&apos;s Current Class{" "}
            <span className="text-[#E69A52]" aria-hidden="true">
              *
            </span>
          </label>
          <select
            id="studentClass"
            name="studentClass"
            required
            value={studentClass}
            onChange={(e) => setStudentClass(e.target.value)}
            className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-[#102A43]/15 bg-[#FFF9F0]/60 px-4 py-3 text-base text-[#263238] focus:border-[#226B50] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#226B50]/20 sm:text-sm"
          >
            <option value="">Select class (KG – Class 12)</option>
            {STUDENT_CLASSES.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
        </div>

        {/* Preferred Visit Date */}
        <div>
          <label
            htmlFor="visitDate"
            className="block text-sm font-bold text-[#102A43]"
          >
            Preferred Visit Date{" "}
            <span className="text-[#E69A52]" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="visitDate"
            name="visitDate"
            type="date"
            required
            min={minDate}
            value={visitDate}
            onChange={(e) => setVisitDate(e.target.value)}
            className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-[#102A43]/15 bg-[#FFF9F0]/60 px-4 py-3 text-base text-[#263238] focus:border-[#226B50] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#226B50]/20 sm:text-sm"
          />
        </div>

        {/* Preferred Time Slot */}
        <div className="sm:col-span-2">
          <label
            htmlFor="visitTimeSlot"
            className="block text-sm font-bold text-[#102A43]"
          >
            Preferred Time Slot{" "}
            <span className="text-[#E69A52]" aria-hidden="true">
              *
            </span>
          </label>
          <div className="relative mt-1.5">
            <select
              id="visitTimeSlot"
              name="visitTimeSlot"
              required
              value={visitTimeSlot}
              onChange={(e) => setVisitTimeSlot(e.target.value)}
              className="min-h-[48px] w-full rounded-2xl border border-[#102A43]/15 bg-[#FFF9F0]/60 px-4 py-3 text-base text-[#263238] focus:border-[#226B50] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#226B50]/20 sm:text-sm"
            >
              {timeSlots.length === 0 ? (
                <option value="">No active visit slots configured</option>
              ) : (
                timeSlots.map((slot) => (
                  <option key={slot.id} value={slot.slotLabel}>
                    {slot.slotLabel}
                  </option>
                ))
              )}
            </select>
          </div>
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#667085]">
            <Clock className="h-3.5 w-3.5 text-[#226B50]" aria-hidden="true" />
            All timings are in Indian Standard Time (IST). Visits await office
            confirmation.
          </p>
        </div>

        {/* Additional Message */}
        <div className="sm:col-span-2">
          <label
            htmlFor="additionalMessage"
            className="block text-sm font-bold text-[#102A43]"
          >
            Additional Message{" "}
            <span className="text-xs font-normal text-[#667085]">
              (Optional)
            </span>
          </label>
          <textarea
            id="additionalMessage"
            name="additionalMessage"
            rows={3}
            placeholder="Share anything you would like us to know ahead of your visit..."
            value={additionalMessage}
            onChange={(e) => setAdditionalMessage(e.target.value)}
            className="mt-1.5 w-full rounded-2xl border border-[#102A43]/15 bg-[#FFF9F0]/60 px-4 py-3 text-base text-[#263238] placeholder:text-[#667085]/70 focus:border-[#226B50] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#226B50]/20 sm:text-sm"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting || timeSlots.length === 0}
        className="mt-7 flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#226B50] px-7 py-4 text-base font-bold text-white shadow-md shadow-[#174C3C]/20 transition-all active:scale-[0.99] hover:bg-[#174C3C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E69A52] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            Saving Your Visit Request...
          </>
        ) : (
          <>
            <Sparkles className="h-5 w-5 text-[#F5D98A]" aria-hidden="true" />
            Request a Hostel Visit
          </>
        )}
      </button>
    </form>
  );
}
