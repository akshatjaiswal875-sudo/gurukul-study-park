"use client";

import React, { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import type { WebsiteContentRecord } from "@/lib/db/schema";

const SECTION_LABELS: Record<string, string> = {
  hero: "Section 1 — Hero Banner",
  emotional_intro: "Section 2 — Emotional Introduction",
  about: "Section 3 — About Gurukul Story",
  visit_booking: "Section 11 — Visit Booking Invitation",
};

export function ContentManagerClient() {
  const [sections, setSections] = useState<WebsiteContentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [savedKey, setSavedKey] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/content")
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error || "Failed to load content.");
        return data;
      })
      .then((data) => {
        setSections(data.sections ?? []);
      })
      .catch((err: Error) => {
        setErrorMsg(err.message);
      })
      .finally(() => setLoading(false));
  }, []);

  const updateLocalField = (
    sectionKey: string,
    field: "heading" | "description",
    value: string
  ) => {
    setSections((prev) =>
      prev.map((sec) =>
        sec.sectionKey === sectionKey ? { ...sec, [field]: value } : sec
      )
    );
  };

  const updateLocalExtra = (
    sectionKey: string,
    extraKey: string,
    value: string
  ) => {
    setSections((prev) =>
      prev.map((sec) =>
        sec.sectionKey === sectionKey
          ? {
              ...sec,
              content: { ...(sec.content ?? {}), [extraKey]: value },
            }
          : sec
      )
    );
  };

  const saveSection = async (sec: WebsiteContentRecord) => {
    setSavingKey(sec.sectionKey);
    setSavedKey(null);
    setErrorMsg(null);
    try {
      const res = await fetch(`/api/admin/content/${sec.sectionKey}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          heading: sec.heading,
          description: sec.description,
          content: sec.content ?? {},
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Failed to save section.");
      setSavedKey(sec.sectionKey);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Could not save content."
      );
    } finally {
      setSavingKey(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center gap-2 rounded-3xl bg-white p-8 text-sm text-[#667085] shadow-sm">
        <Loader2
          className="h-5 w-5 animate-spin text-[#226B50]"
          aria-hidden="true"
        />
        Loading website content sections...
      </div>
    );
  }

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

      {sections.map((sec) => {
        const extra = (sec.content ?? {}) as Record<string, string>;
        return (
          <div
            key={sec.sectionKey}
            className="rounded-3xl border border-[#102A43]/8 bg-white p-6 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#102A43]/8 pb-3">
              <h2 className="font-display text-lg font-bold text-[#102A43]">
                {SECTION_LABELS[sec.sectionKey] ?? sec.sectionKey}
              </h2>
              {savedKey === sec.sectionKey && (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#226B50]">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Published to Homepage
                </span>
              )}
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#667085]">
                  Heading
                </label>
                <input
                  type="text"
                  value={sec.heading}
                  onChange={(e) =>
                    updateLocalField(sec.sectionKey, "heading", e.target.value)
                  }
                  className="mt-1 w-full rounded-xl border border-[#102A43]/15 bg-[#FFF9F0]/60 px-3.5 py-2.5 text-sm font-semibold text-[#102A43]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#667085]">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={sec.description}
                  onChange={(e) =>
                    updateLocalField(
                      sec.sectionKey,
                      "description",
                      e.target.value
                    )
                  }
                  className="mt-1 w-full rounded-xl border border-[#102A43]/15 bg-[#FFF9F0]/60 px-3.5 py-2.5 text-sm text-[#263238]"
                />
              </div>

              {sec.sectionKey === "about" && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#667085]">
                    Highlighted Quote
                  </label>
                  <input
                    type="text"
                    value={extra.quote ?? ""}
                    onChange={(e) =>
                      updateLocalExtra(sec.sectionKey, "quote", e.target.value)
                    }
                    className="mt-1 w-full rounded-xl border border-[#102A43]/15 bg-[#FFF9F0]/60 px-3.5 py-2.5 text-sm italic text-[#102A43]"
                  />
                </div>
              )}

              {sec.sectionKey === "hero" && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#667085]">
                      Class Indicator
                    </label>
                    <input
                      type="text"
                      value={extra.gradeIndicator ?? ""}
                      onChange={(e) =>
                        updateLocalExtra(
                          sec.sectionKey,
                          "gradeIndicator",
                          e.target.value
                        )
                      }
                      className="mt-1 w-full rounded-xl border border-[#102A43]/15 bg-[#FFF9F0]/60 px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#667085]">
                      Primary Button
                    </label>
                    <input
                      type="text"
                      value={extra.primaryCta ?? ""}
                      onChange={(e) =>
                        updateLocalExtra(
                          sec.sectionKey,
                          "primaryCta",
                          e.target.value
                        )
                      }
                      className="mt-1 w-full rounded-xl border border-[#102A43]/15 bg-[#FFF9F0]/60 px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#667085]">
                      Secondary Button
                    </label>
                    <input
                      type="text"
                      value={extra.secondaryCta ?? ""}
                      onChange={(e) =>
                        updateLocalExtra(
                          sec.sectionKey,
                          "secondaryCta",
                          e.target.value
                        )
                      }
                      className="mt-1 w-full rounded-xl border border-[#102A43]/15 bg-[#FFF9F0]/60 px-3.5 py-2 text-sm"
                    />
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              disabled={savingKey === sec.sectionKey}
              onClick={() => saveSection(sec)}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#226B50] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#174C3C] disabled:opacity-60"
            >
              {savingKey === sec.sectionKey ? (
                <>
                  <Loader2
                    className="h-3.5 w-3.5 animate-spin"
                    aria-hidden="true"
                  />
                  Saving...
                </>
              ) : (
                "Save Section Content"
              )}
            </button>
          </div>
        );
      })}
    </div>
  );
}
