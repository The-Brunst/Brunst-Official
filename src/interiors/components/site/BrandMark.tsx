"use client";

import { cn } from "@/interiors/lib/utils";

/**
 * Brunst Interiors calligraphic emblem (transparent PNG mark).
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src="/interiors/logo-mark.png"
      alt=""
      aria-hidden
      className = { cn("h-[36px] w-auto shrink-0 object-contain", className) }
    />
  );
}
