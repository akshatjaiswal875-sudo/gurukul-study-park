"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  RefreshCw,
  Search,
  X,
} from "lucide-react";
import { BOOKING_STATUSES, type VisitBooking } from "@/lib/db/schema";
import { formatISTDateTime, formatVisitDateDisplay } from "@/lib/utils/timezone";

const STATUS_STYLE: Record<string, string> = {
  pending: "bg-amber-100 text-amber-900 border-amber-200",
  confirmed: "bg-emerald-100 text-emerald-900 border-emerald-200",
  completed: "bg-sky-100 text-sky-900 border-sky-200",
  cancelled: "bg-rose-100 text-rose-900 border-rose-200",
};

export function BookingsManagerClient() {
  const [bookings, setBookings] = useState<VisitBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("");

  const [selected, setSelected] = useState<VisitBooking | null>(null);
  const [notesDraft, setNotesDraft] = useState("");
  const [savingId, setSavingId] = useState<string | null>(null);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const params = new URLSearchParams();
      if (statusFilter !== "all") params.set("status", statusFilter);
      if (dateFilter) params.set("visitDate", dateFilter);
      if (searchQuery.trim()) params.set("q", searchQuery.trim());

      const res = await fetch(`/api/bookings?${params.toString()}`);
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Unable to load visit bookings.");
      }
      setBookings(data.bookings ?? []);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Failed to load visit bookings."
      );
    } finally {
      setLoading(false);
    }
  }, [statusFilter, dateFilter, searchQuery]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchBookings();
    }, 200);
    return () => clearTimeout(timer);
  }, [fetchBookings]);

  const openDetails = (booking: VisitBooking) => {
    setSelected(booking);
    setNotesDraft(booking.adminNotes ?? "");
    setSaveMessage(null);
  };

  const updateBooking = async (
    id: string,
    payload: { status?: string; adminNotes?: string | null }
  ) => {
    setSavingId(id);
    setSaveMessage(null);
    try {
      const res = await fetch(`/api/bookings/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Update failed.");
      }
      const updated: VisitBooking = data.booking;
      setBookings((prev) =>
        prev.map((item) => (item.id === updated.id ? updated : item))
      );
      if (selected?.id === updated.id) {
        setSelected(updated);
        setNotesDraft(updated.adminNotes ?? "");
      }
      setSaveMessage("Saved changes.");
    } catch (err) {
      setSaveMessage(
        err instanceof Error ? err.message : "Unable to save changes."
      );
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Filters Bar */}
      <div className="rounded-3xl border border-[#102A43]/8 bg-white p-5 shadow-sm">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <div className="md:col-span-2">
            <label
              htmlFor="booking-search"
              className="block text-xs font-bold uppercase tracking-wider text-[#667085]"
            >
              Search Bookings
            </label>
            <div className="relative mt-1.5">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#667085]"
                aria-hidden="true"
              />
              <input
                id="booking-search"
                type="search"
                placeholder="Reference, parent name, phone, or student..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-2xl border border-[#102A43]/15 bg-[#FFF9F0]/60 py-2.5 pl-10 pr-4 text-sm text-[#263238] focus:border-[#226B50] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="booking-status-filter"
              className="block text-xs font-bold uppercase tracking-wider text-[#667085]"
            >
              Status
            </label>
            <select
              id="booking-status-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="mt-1.5 w-full rounded-2xl border border-[#102A43]/15 bg-[#FFF9F0]/60 px-3.5 py-2.5 text-sm text-[#263238] focus:border-[#226B50] focus:bg-white focus:outline-none"
            >
              <option value="all">All Statuses</option>
              {BOOKING_STATUSES.map((st) => (
                <option key={st} value={st} className="capitalize">
                  {st.charAt(0).toUpperCase() + st.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="booking-date-filter"
              className="block text-xs font-bold uppercase tracking-wider text-[#667085]"
            >
              Visit Date
            </label>
            <div className="mt-1.5 flex items-center gap-2">
              <input
                id="booking-date-filter"
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="w-full rounded-2xl border border-[#102A43]/15 bg-[#FFF9F0]/60 px-3.5 py-2.5 text-sm text-[#263238] focus:border-[#226B50] focus:bg-white focus:outline-none"
              />
              {dateFilter && (
                <button
                  type="button"
                  onClick={() => setDateFilter("")}
                  aria-label="Clear date filter"
                  className="rounded-xl border border-[#102A43]/15 p-2.5 text-[#667085] hover:bg-[#102A43]/5"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Split */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Table Column */}
        <div
          className={`rounded-3xl border border-[#102A43]/8 bg-white shadow-sm ${
            selected ? "xl:col-span-7" : "xl:col-span-12"
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#102A43]/8 px-6 py-4">
            <p className="text-sm font-bold text-[#102A43]">
              {bookings.length} Booking{bookings.length === 1 ? "" : "s"}
            </p>
            <button
              type="button"
              onClick={fetchBookings}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#102A43]/15 px-3 py-1.5 text-xs font-semibold text-[#102A43] hover:bg-[#102A43]/5"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Refresh
            </button>
          </div>

          {loading ? (
            <div className="flex items-center gap-3 p-8 text-sm text-[#667085]">
              <Loader2
                className="h-5 w-5 animate-spin text-[#226B50]"
                aria-hidden="true"
              />
              Loading visit bookings...
            </div>
          ) : errorMsg ? (
            <div className="flex items-start gap-3 p-6 text-sm text-red-700">
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0"
                aria-hidden="true"
              />
              <p>{errorMsg}</p>
            </div>
          ) : bookings.length === 0 ? (
            <div className="p-10 text-center text-sm text-[#667085]">
              No visit bookings match your current filters.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#FFF9F0] text-xs font-bold uppercase tracking-wider text-[#667085]">
                  <tr>
                    <th className="px-5 py-3.5">Reference</th>
                    <th className="px-5 py-3.5">Parent &amp; Class</th>
                    <th className="px-5 py-3.5">Visit Schedule</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#102A43]/8">
                  {bookings.map((b) => (
                    <tr
                      key={b.id}
                      onClick={() => openDetails(b)}
                      className={`cursor-pointer transition-colors hover:bg-[#FFF9F0]/80 ${
                        selected?.id === b.id ? "bg-[#226B50]/6" : ""
                      }`}
                    >
                      <td className="whitespace-nowrap px-5 py-4 font-display font-bold text-[#174C3C]">
                        {b.bookingReference}
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-bold text-[#102A43]">
                          {b.parentName}
                        </p>
                        <p className="text-xs text-[#667085]">
                          {b.parentPhone} • {b.studentClass}
                        </p>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4">
                        <p className="font-semibold text-[#102A43]">
                          {formatVisitDateDisplay(b.visitDate)}
                        </p>
                        <p className="text-xs text-[#667085]">
                          {b.visitTimeSlot}
                        </p>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4">
                        <span
                          className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                            STATUS_STYLE[b.status] ??
                            "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {b.status}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openDetails(b);
                          }}
                          className="cursor-pointer rounded-full bg-[#102A43]/8 px-3 py-1 text-xs font-bold text-[#102A43] hover:bg-[#102A43]/15"
                        >
                          Inspect
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Detail Drawer/Panel */}
        {selected && (
          <div className="rounded-3xl border border-[#102A43]/10 bg-white p-6 shadow-md xl:col-span-5">
            <div className="flex items-start justify-between gap-3 border-b border-[#102A43]/10 pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#226B50]">
                  Booking Details
                </p>
                <h2 className="mt-1 font-display text-xl font-extrabold text-[#102A43]">
                  {selected.bookingReference}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close booking details"
                className="rounded-xl p-1.5 text-[#667085] hover:bg-[#102A43]/5"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <dl className="mt-5 grid grid-cols-1 gap-3.5 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold text-[#667085]">
                  Parent / Guardian
                </dt>
                <dd className="mt-0.5 font-bold text-[#102A43]">
                  {selected.parentName}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[#667085]">
                  Mobile Number
                </dt>
                <dd className="mt-0.5 font-bold text-[#102A43]">
                  {selected.parentPhone}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[#667085]">
                  Student Name
                </dt>
                <dd className="mt-0.5 font-semibold text-[#102A43]">
                  {selected.studentName || "Not provided"}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[#667085]">
                  Current Class
                </dt>
                <dd className="mt-0.5 font-semibold text-[#102A43]">
                  {selected.studentClass}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[#667085]">
                  Preferred Visit Date
                </dt>
                <dd className="mt-0.5 font-semibold text-[#102A43]">
                  {formatVisitDateDisplay(selected.visitDate)}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[#667085]">
                  Preferred Time Slot
                </dt>
                <dd className="mt-0.5 font-semibold text-[#102A43]">
                  {selected.visitTimeSlot}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs font-semibold text-[#667085]">
                  Submitted At (IST)
                </dt>
                <dd className="mt-0.5 text-xs font-medium text-[#263238]">
                  {formatISTDateTime(selected.createdAt)}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs font-semibold text-[#667085]">
                  Parent Message
                </dt>
                <dd className="mt-1 rounded-2xl bg-[#FFF9F0] p-3 text-sm text-[#263238]">
                  {selected.additionalMessage || "No additional message."}
                </dd>
              </div>
            </dl>

            {/* Status Update Actions */}
            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#667085]">
                Update Visit Status
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={
                    savingId === selected.id || selected.status === "confirmed"
                  }
                  onClick={() =>
                    updateBooking(selected.id, { status: "confirmed" })
                  }
                  className="cursor-pointer rounded-full bg-[#226B50] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#174C3C] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Confirm Visit
                </button>
                <button
                  type="button"
                  disabled={
                    savingId === selected.id || selected.status === "completed"
                  }
                  onClick={() =>
                    updateBooking(selected.id, { status: "completed" })
                  }
                  className="cursor-pointer rounded-full bg-[#102A43] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#193d5f] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Mark Completed
                </button>
                <button
                  type="button"
                  disabled={
                    savingId === selected.id || selected.status === "cancelled"
                  }
                  onClick={() =>
                    updateBooking(selected.id, { status: "cancelled" })
                  }
                  className="cursor-pointer rounded-full border border-rose-300 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-800 transition hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Cancel Booking
                </button>
              </div>
            </div>

            {/* Private Admin Notes */}
            <div className="mt-6">
              <label
                htmlFor="admin-notes"
                className="block text-xs font-bold uppercase tracking-wider text-[#667085]"
              >
                Private Admin Notes (Never Public)
              </label>
              <textarea
                id="admin-notes"
                rows={3}
                value={notesDraft}
                onChange={(e) => setNotesDraft(e.target.value)}
                placeholder="Internal notes about parent call, visit remarks, or follow-up..."
                className="mt-1.5 w-full rounded-2xl border border-[#102A43]/15 bg-[#FFF9F0]/60 p-3 text-sm text-[#263238] focus:border-[#226B50] focus:bg-white focus:outline-none"
              />
              <div className="mt-2.5 flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={savingId === selected.id}
                  onClick={() =>
                    updateBooking(selected.id, {
                      adminNotes: notesDraft.trim() || null,
                    })
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#E69A52] px-4 py-2 text-xs font-bold text-[#102A43] transition hover:bg-[#eeaa68] disabled:opacity-60"
                >
                  {savingId === selected.id ? (
                    <Loader2
                      className="h-3.5 w-3.5 animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  Save Private Notes
                </button>

                {saveMessage && (
                  <span className="text-xs font-semibold text-[#226B50]">
                    {saveMessage}
                  </span>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
