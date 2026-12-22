"use client";

import React from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

interface SectionScrollButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  targetSection: string;
  afterClick?: () => void;
}

export function SectionScrollButton({
  targetSection,
  afterClick,
  children,
  className = "",
  ...rest
}: SectionScrollButtonProps) {
  const { scrollTo } = useSmoothScroll();

  return (
    <button
      type="button"
      onClick={() => {
        afterClick?.();
        scrollTo(targetSection);
      }}
      className={`cursor-pointer ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
