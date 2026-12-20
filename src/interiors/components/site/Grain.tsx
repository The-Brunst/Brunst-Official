"use client";

import { usePathname } from "next/navigation";

export function Grain() {
  const pathname = usePathname() || "/interiors";
  // Skip animated SVG feTurbulence overlay on /interiors/tour so WebGL presents without compositor rasterization lag
  if (pathname.startsWith("/interiors/tour")) return null;
  return <div aria-hidden className="grain" />;
}
