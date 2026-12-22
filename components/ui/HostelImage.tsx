"use client";

import React, { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { resolveImageUrl } from "@/lib/images";

// Warm cream blur placeholder SVG encoded as base64
const WARM_BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjI0IiBmaWxsPSIjRjRFREUwIi8+PC9zdmc+";

interface HostelImageProps
  extends Omit<ImageProps, "src" | "alt" | "placeholder" | "blurDataURL"> {
  src: string;
  alt: string;
  fallbackCaption?: string;
}

export function HostelImage({
  src,
  alt,
  fallbackCaption,
  className = "",
  priority = false,
  ...rest
}: HostelImageProps) {
  const [hasError, setHasError] = useState(false);
  const resolvedSrc = resolveImageUrl(src);

  if (hasError) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F4EDE0] via-[#FFF9F0] to-[#E6EFE9] p-6 text-center text-[#174C3C] ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-2 rounded-full bg-[#226B50]/10 px-3 py-1 text-xs font-semibold tracking-wide text-[#174C3C]">
          Gurukul Study Park
        </div>
        <p className="max-w-xs text-sm font-medium text-[#263238]/80">
          {fallbackCaption || alt}
        </p>
      </div>
    );
  }

  return (
    <Image
      src={resolvedSrc}
      alt={alt}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      placeholder="blur"
      blurDataURL={WARM_BLUR_DATA_URL}
      onError={() => setHasError(true)}
      className={className}
      {...rest}
    />
  );
}
