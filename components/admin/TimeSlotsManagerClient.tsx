"use client";

import React, { useEffect, useState } from "react";
import { AlertCircle, Loader2, Plus, Trash2 } from "lucide-react";
import type { VisitTimeSlot } from "@/lib/db/schema";

export function TimeSlotsManagerClient() {
  const [slots, setSlots] = useState<VisitTimeSlot[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [slotLabel, setSlotLabel] = useState("");
  const [startTime, setStartTime] = useState("10:00");
  const [endTime, setEndTime] = useState("12:00");
  const [maxBookings, setMaxBookings] = useState(5);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/time-slots?all=1")
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok)
          throw new Error(data?.error || "Failed to load time slots.");
        return data;
      })
      .then((data) => {
        if (!active) return;
        setSlots(data.timeSlots ?? []);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setErrorMsg(
          err instanceof Error ? err.message : "Failed to load time slots."
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/time-slots", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slotLabel,
          startTime,
          endTime,
          maxBookings,
          isActive: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Failed to create slot.");
      setSlots((prev) => [...prev, data.timeSlot]);
      setSlotLabel("");
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Could not create time slot."
      );
    } finally {
      setCreating(false);
    }
  };

  const toggleActive = async (slot: VisitTimeSlot) => {
    const res = await fetch(`/api/time-slots/${slot.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !slot.isActive }),
    });
    if (res.ok) {
      const data = await res.json();
      setSlots((prev) =>
        prev.map((s) => (s.id === slot.id ? data.timeSlot : s))
      );
    }
  };

  const updateCapacity = async (slot: VisitTimeSlot, nextCapacity: number) => {
    if (nextCapacity < 1) return;
    const res = await fetch(`/api/time-slots/${slot.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ maxBookings: nextCapacity }),
    });
    if (res.ok) {
      const data = await res.json();
      setSlots((prev) =>
        prev.map((s) => (s.id === slot.id ? data.timeSlot : s))
      );
    }
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/time-slots/${id}`, { method: "DELETE" });
    if (res.ok) {
      setSlots((prev) => prev.filter((s) => s.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{errorMsg}</p>
        </div>
      )}

      {/* Add Slot Form */}
      <form
        onSubmit={handleCreate}
        className="rounded-3xl border border-[#102A43]/8 bg-white p-6 shadow-sm"
      >
        <h2 className="font-display text-lg font-bold text-[#102A43]">
          Add New Visit Time Slot
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <label
              htmlFor="slot-label"
              className="block text-xs font-bold text-[#667085]"
            >
              Display Label
            </label>
            <input
              id="slot-label"
              type="text"
              required
              placeholder="e.g., Late Morning (11:00 AM – 1:00 PM)"
              value={slotLabel}
              onChange={(e) => setSlotLabel(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#102A43]/15 bg-[#FFF9F0]/60 px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="slot-start"
              className="block text-xs font-bold text-[#667085]"
            >
              Start Time
            </label>
            <input
              id="slot-start"
              type="time"
              required
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#102A43]/15 bg-[#FFF9F0]/60 px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="slot-end"
              className="block text-xs font-bold text-[#667085]"
            >
              End Time
            </label>
            <input
              id="slot-end"
              type="time"
              required
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#102A43]/15 bg-[#FFF9F0]/60 px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="slot-max"
              className="block text-xs font-bold text-[#667085]"
            >
              Max Families / Day
            </label>
            <input
              id="slot-max"
              type="number"
              min={1}
              max={100}
              required
              value={maxBookings}
              onChange={(e) => setMaxBookings(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-[#102A43]/15 bg-[#FFF9F0]/60 px-3.5 py-2.5 text-sm"
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={creating}
          className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#226B50] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#174C3C] disabled:opacity-60"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          {creating ? "Adding..." : "Add Time Slot"}
        </button>
      </form>

      {/* Slots List */}
      <div className="rounded-3xl border border-[#102A43]/8 bg-white p-6 shadow-sm">
        <h2 className="font-display text-lg font-bold text-[#102A43]">
          Configured Visit Slots
        </h2>

        {loading ? (
          <div className="mt-4 flex items-center gap-2 text-sm text-[#667085]">
            <Loader2
              className="h-4 w-4 animate-spin text-[#226B50]"
              aria-hidden="true"
            />
            Loading slots...
          </div>
        ) : slots.length === 0 ? (
          <p className="mt-4 text-sm text-[#667085]">
            No visit time slots configured yet.
          </p>
        ) : (
          <div className="mt-4 divide-y divide-[#102A43]/8">
            {slots.map((slot) => (
              <div
                key={slot.id}
                className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-display font-bold text-[#102A43]">
                    {slot.slotLabel}
                  </p>
                  <p className="text-xs text-[#667085]">
                    {slot.startTime} – {slot.endTime} • Daily limit:{" "}
                    {slot.maxBookings} families
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-[#667085]">
                    Limit:
                    <input
                      type="number"
                      min={1}
                      max={100}
                      defaultValue={slot.maxBookings}
                      onBlur={(e) => {
                        const val = Number(e.target.value);
                        if (val !== slot.maxBookings) {
                          updateCapacity(slot, val);
                        }
                      }}
                      className="w-16 rounded-lg border border-[#102A43]/15 px-2 py-1 text-xs text-[#102A43]"
                    />
                  </label>

                  <button
                    type="button"
                    onClick={() => toggleActive(slot)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold ${
                      slot.isActive
                        ? "bg-emerald-100 text-emerald-900"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {slot.isActive ? "Active" : "Paused"}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(slot.id)}
                    aria-label={`Delete ${slot.slotLabel}`}
                    className="cursor-pointer rounded-full p-2 text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
