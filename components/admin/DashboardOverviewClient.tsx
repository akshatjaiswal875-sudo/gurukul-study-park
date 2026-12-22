"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Loader2,
  XCircle,
} from "lucide-react";
import type { VisitBooking } from "@/lib/db/schema";
import { formatVisitDateDisplay } from "@/lib/utils/timezone";

interface BookingStats {
  total: number;
  pending: number;
  confirmed: number;
  completed: number;
  cancelled: number;
  upcoming: number;
}

const STATUS_BADGE: Record<string, string> = {
  pending: "bg-amber-100 text-amber-900 border-amber-200",
  confirmed: "bg-emerald-100 text-emerald-900 border-emerald-200",
  completed: "bg-sky-100 text-sky-900 border-sky-200",
  cancelled: "bg-rose-100 text-rose-900 border-rose-200",
};

export function DashboardOverviewClient() {
  const [stats, setStats] = useState<BookingStats | null>(null);
  const [upcoming, setUpcoming] = useState<VisitBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/bookings")
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data?.error || "Failed to load dashboard data.");
        }
        return data;
      })
      .then((data) => {
        if (!active) return;
        setStats(data.stats);
        setUpcoming(data.upcomingVisits ?? []);
      })
      .catch((err: Error) => {
        if (!active) return;
        setErrorMsg(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="flex items-center gap-3 rounded-3xl bg-white p-8 shadow-sm">
        <Loader2
          className="h-5 w-5 animate-spin text-[#226B50]"
          aria-hidden="true"
        />
        <span className="text-sm font-semibold text-[#102A43]">
          Loading dashboard summary...
        </span>
      </div>
    );
  }

  if (errorMsg) {
    return (
      <div
        role="alert"
        className="flex items-start gap-3 rounded-3xl border border-red-200 bg-red-50 p-6 text-sm text-red-800"
      >
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        <div>
          <p className="font-bold">Could not load dashboard overview</p>
          <p className="mt-1">{errorMsg}</p>
        </div>
      </div>
    );
  }

  const statCards = [
    {
      label: "Total Bookings",
      value: stats?.total ?? 0,
      icon: CalendarCheck,
      tone: "bg-[#102A43] text-white",
    },
    {
      label: "Pending Review",
      value: stats?.pending ?? 0,
      icon: Clock,
      tone: "bg-[#F5D98A] text-[#102A43]",
    },
    {
      label: "Confirmed Visits",
      value: stats?.confirmed ?? 0,
      icon: CheckCircle2,
      tone: "bg-[#226B50] text-white",
    },
    {
      label: "Completed Visits",
      value: stats?.completed ?? 0,
      icon: CheckCircle2,
      tone: "bg-[#174C3C] text-white",
    },
    {
      label: "Cancelled",
      value: stats?.cancelled ?? 0,
      icon: XCircle,
      tone: "bg-white text-[#102A43] ring-1 ring-[#102A43]/10",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className={`rounded-3xl p-5 shadow-sm ${card.tone}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider opacity-80">
                  {card.label}
                </span>
                <Icon className="h-5 w-5 opacity-80" aria-hidden="true" />
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold">
                {card.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Upcoming Visits List */}
      <div className="rounded-3xl border border-[#102A43]/8 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[#102A43]">
              Upcoming Scheduled Visits
            </h2>
            <p className="text-xs text-[#667085] sm:text-sm">
              Pending and confirmed parent visits starting today (IST).
            </p>
          </div>
          <Link
            href="/admin/bookings"
            className="rounded-full bg-[#226B50] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#174C3C]"
          >
            Manage All Bookings
          </Link>
        </div>

        {upcoming.length === 0 ? (
          <div className="mt-6 rounded-2xl bg-[#FFF9F0] p-8 text-center text-sm text-[#667085]">
            No upcoming visits scheduled yet.
          </div>
        ) : (
          <div className="mt-6 divide-y divide-[#102A43]/8">
            {upcoming.map((visit) => (
              <div
                key={visit.id}
                className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-sm font-extrabold text-[#174C3C]">
                      {visit.bookingReference}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                        STATUS_BADGE[visit.status] ??
                        "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {visit.status}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-bold text-[#102A43]">
                    {visit.parentName}{" "}
                    <span className="font-normal text-[#667085]">
                      • {visit.parentPhone} • {visit.studentClass}
                    </span>
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-sm font-bold text-[#102A43]">
                    {formatVisitDateDisplay(visit.visitDate)}
                  </p>
                  <p className="text-xs text-[#667085]">
                    {visit.visitTimeSlot}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
