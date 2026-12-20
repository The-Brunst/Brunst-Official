"use client";

import { useEffect, useLayoutEffect, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { SiteProvider } from "./site-context";
import { SmoothScroll } from "./SmoothScroll";
import { Preloader } from "./Preloader";
import { Cursor } from "./Cursor";
import { Grain } from "./Grain";
import { CurtainProvider } from "./Curtain";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { Toaster } from "@/interiors/components/ui/sonner";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function InteriorsShell({ children }: { children: ReactNode }) {
  useIsoLayoutEffect(() => {
    const html = document.documentElement;
    html.setAttribute("data-subsite", "interiors");
    return () => {
      html.removeAttribute("data-subsite");
      html.classList.remove("has-cursor", "case-study-open");
      html.style.overflow = "";
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <SiteProvider>
        <CurtainProvider>
          <SmoothScroll />
          <Preloader />
          <Nav />
          <main>{children}</main>
          <Footer />
          <Cursor />
          <Grain />
          <Toaster position="bottom-right" />
        </CurtainProvider>
      </SiteProvider>
    </MotionConfig>
  );
}
