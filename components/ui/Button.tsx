import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "accent";
  size?: "sm" | "md" | "lg";
}

const VARIANT_CLASSES: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-[#226B50] text-white hover:bg-[#174C3C] shadow-sm shadow-[#174C3C]/20 focus-visible:ring-[#226B50]",
  secondary:
    "bg-[#102A43] text-white hover:bg-[#193b5c] shadow-sm shadow-[#102A43]/20 focus-visible:ring-[#102A43]",
  accent:
    "bg-[#E69A52] text-[#102A43] font-semibold hover:bg-[#d98a40] shadow-sm focus-visible:ring-[#E69A52]",
  outline:
    "border border-[#174C3C]/30 bg-white/80 text-[#174C3C] hover:bg-[#174C3C]/5 focus-visible:ring-[#226B50]",
  ghost:
    "text-[#102A43] hover:bg-[#102A43]/5 focus-visible:ring-[#102A43]",
};

const SIZE_CLASSES: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-4 py-2 text-sm rounded-full",
  md: "px-6 py-3 text-sm sm:text-base rounded-full",
  lg: "px-7 py-3.5 text-base rounded-full",
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
