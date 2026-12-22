"use client";

import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  Loader2,
  Plus,
  Trash2,
} from "lucide-react";
import { HostelImage } from "@/components/ui/HostelImage";
import { GALLERY_CATEGORIES } from "@/lib/constants/hostel";
import type { GalleryImageRecord } from "@/lib/db/schema";

export function GalleryManagerClient() {
  const [images, setImages] = useState<GalleryImageRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [imageUrl, setImageUrl] = useState("/images/real/family-caretakers-group.jpg");
  const [category, setCategory] = useState<string>(GALLERY_CATEGORIES[0]);
  const [altText, setAltText] = useState("");
  const [displayOrder, setDisplayOrder] = useState(13);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/gallery")
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error || "Unable to load gallery.");
        return data;
      })
      .then((data) => {
        if (!active) return;
        setImages(data.images ?? []);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setErrorMsg(
          err instanceof Error ? err.message : "Unable to load gallery."
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/admin/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          imageUrl,
          category,
          altText,
          displayOrder,
          isPublished: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Unable to add image.");
      setImages((prev) =>
        [...prev, data.image].sort((a, b) => a.displayOrder - b.displayOrder)
      );
      setTitle("");
      setAltText("");
      setDisplayOrder((d) => d + 1);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Could not add gallery photo."
      );
    } finally {
      setCreating(false);
    }
  };

  const togglePublish = async (img: GalleryImageRecord) => {
    const res = await fetch(`/api/admin/gallery/${img.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPublished: !img.isPublished }),
    });
    if (res.ok) {
      const data = await res.json();
      setImages((prev) =>
        prev.map((item) => (item.id === img.id ? data.image : item))
      );
    }
  };

  const adjustOrder = async (img: GalleryImageRecord, delta: number) => {
    const nextOrder = Math.max(0, img.displayOrder + delta);
    const res = await fetch(`/api/admin/gallery/${img.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ displayOrder: nextOrder }),
    });
    if (res.ok) {
      const data = await res.json();
      setImages((prev) =>
        prev
          .map((item) => (item.id === img.id ? data.image : item))
          .sort((a, b) => a.displayOrder - b.displayOrder)
      );
    }
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/admin/gallery/${id}`, { method: "DELETE" });
    if (res.ok) {
      setImages((prev) => prev.filter((item) => item.id !== id));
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

      {/* Add Photo Form */}
      <form
        onSubmit={handleAdd}
        className="rounded-3xl border border-[#102A43]/8 bg-white p-6 shadow-sm"
      >
        <h2 className="font-display text-lg font-bold text-[#102A43]">
          Add Gallery Photograph
        </h2>
        <p className="mt-1 text-xs text-[#667085]">
          Provide a local `/images/...` path or a verified HTTPS URL (such as
          future Supabase Storage URLs).
        </p>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label
              htmlFor="gallery-title"
              className="block text-xs font-bold text-[#667085]"
            >
              Photo Title
            </label>
            <input
              id="gallery-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Sunny Courtyard Morning"
              className="mt-1 w-full rounded-xl border border-[#102A43]/15 bg-[#FFF9F0]/60 px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="gallery-category"
              className="block text-xs font-bold text-[#667085]"
            >
              Category
            </label>
            <select
              id="gallery-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#102A43]/15 bg-[#FFF9F0]/60 px-3.5 py-2.5 text-sm"
            >
              {GALLERY_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="gallery-order"
              className="block text-xs font-bold text-[#667085]"
            >
              Display Order
            </label>
            <input
              id="gallery-order"
              type="number"
              min={0}
              required
              value={displayOrder}
              onChange={(e) => setDisplayOrder(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-[#102A43]/15 bg-[#FFF9F0]/60 px-3.5 py-2.5 text-sm"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="gallery-url"
              className="block text-xs font-bold text-[#667085]"
            >
              Image URL or Local Path
            </label>
            <input
              id="gallery-url"
              type="text"
              required
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="/images/building/hostel-building.jpg"
              className="mt-1 w-full rounded-xl border border-[#102A43]/15 bg-[#FFF9F0]/60 px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="gallery-alt"
              className="block text-xs font-bold text-[#667085]"
            >
              Accessible Alt Description
            </label>
            <input
              id="gallery-alt"
              type="text"
              required
              value={altText}
              onChange={(e) => setAltText(e.target.value)}
              placeholder="Describe what the photo shows"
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
          {creating ? "Adding Photo..." : "Add to Gallery"}
        </button>
      </form>

      {/* Gallery Grid */}
      {loading ? (
        <div className="flex items-center gap-2 rounded-3xl bg-white p-8 text-sm text-[#667085] shadow-sm">
          <Loader2
            className="h-5 w-5 animate-spin text-[#226B50]"
            aria-hidden="true"
          />
          Loading gallery photos...
        </div>
      ) : images.length === 0 ? (
        <div className="rounded-3xl bg-white p-10 text-center text-sm text-[#667085] shadow-sm">
          No gallery photographs added yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {images.map((img) => (
            <div
              key={img.id}
              className={`overflow-hidden rounded-3xl border bg-white shadow-sm ${
                img.isPublished
                  ? "border-[#102A43]/10"
                  : "border-dashed border-amber-400 opacity-80"
              }`}
            >
              <div className="relative aspect-[16/10] bg-[#F4EDE0]">
                <HostelImage
                  src={img.imageUrl}
                  alt={img.altText}
                  fill
                  sizes="(max-width: 640px) 100vw, 400px"
                  className="object-cover"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-[#102A43]">
                  #{img.displayOrder} • {img.category}
                </span>
              </div>

              <div className="p-4">
                <h3 className="font-display text-base font-bold text-[#102A43]">
                  {img.title}
                </h3>
                <p className="mt-1 truncate text-xs text-[#667085]">
                  {img.altText}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#102A43]/8 pt-3">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => adjustOrder(img, -1)}
                      aria-label="Move earlier"
                      className="cursor-pointer rounded-lg border border-[#102A43]/15 p-1.5 text-[#102A43] hover:bg-[#102A43]/5"
                    >
                      <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => adjustOrder(img, 1)}
                      aria-label="Move later"
                      className="cursor-pointer rounded-lg border border-[#102A43]/15 p-1.5 text-[#102A43] hover:bg-[#102A43]/5"
                    >
                      <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => togglePublish(img)}
                      className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                        img.isPublished
                          ? "bg-emerald-100 text-emerald-900"
                          : "bg-amber-100 text-amber-900"
                      }`}
                    >
                      {img.isPublished ? (
                        <>
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          Published
                        </>
                      ) : (
                        <>
                          <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                          Hidden
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(img.id)}
                      aria-label={`Delete ${img.title}`}
                      className="cursor-pointer rounded-full p-1.5 text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
