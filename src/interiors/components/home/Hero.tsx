"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { gsap, useGsap } from "@/interiors/lib/motion";
import { useSite } from "@/interiors/components/site/site-context";
import { LetterReveal } from "@/interiors/components/site/text";
import { PillLink } from "@/interiors/components/site/PillButton";
import { motion } from "framer-motion";

export function Hero() {
  const { ready } = useSite();
  const reduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (reduce) {
      v.pause();
    } else {
      try {
        const p = v.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } catch {
        // Ignore autoplay restrictions cleanly
      }
    }
  }, [reduce]);

  const ref = useGsap<HTMLElement>((root) => {
    const card = root.querySelector<HTMLElement>("[data-hero-card]");
    if (!card) return;

    const getDims = () => {
      const w = window.innerWidth;
      if (w < 640) return { inset: 10, rad: 18 };
      if (w < 768) return { inset: 16, rad: 22 };
      return { inset: 20, rad: 26 };
    };

    const proxy = { expand: 0 };
    const apply = () => {
      const { inset, rad } = getDims();
      const rem = 1 - proxy.expand;
      card.style.setProperty("--hero-inset", `${(inset * rem).toFixed(2)}px`);
      card.style.setProperty("--hero-rad", `${(rad * rem).toFixed(2)}px`);
    };

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: root,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    // Phase 1: Expand white-bordered hero smoothly into edge-to-edge full screen
    tl.to(proxy, { expand: 1, ease: "none", duration: 0.65, onUpdate: apply }, 0);
    // Phase 2: Gently drift headline content upward as the next section enters
    tl.to("[data-hero-content]", { yPercent: -24, opacity: 0, ease: "none", duration: 0.5 }, 0.5);

    return () => {
      card.style.removeProperty("--hero-inset");
      card.style.removeProperty("--hero-rad");
    };
  });

  return (
    <section
      ref={ref}
      className="relative h-[165dvh] min-h-[760px] w-full bg-white"
    >
      <div className="sticky top-0 h-[100dvh] min-h-[580px] w-full overflow-hidden bg-white">
        <div
          data-hero-card
          data-nav-surface="dark"
          style={{ clipPath: "inset(var(--hero-inset) round var(--hero-rad))" }}
          className="relative h-full w-full overflow-hidden bg-charcoal will-change-[clip-path] [--hero-inset:10px] [--hero-rad:18px] sm:[--hero-inset:16px] sm:[--hero-rad:22px] md:[--hero-inset:20px] md:[--hero-rad:26px]"
        >
          <div
            data-hero-frame
            className="absolute inset-0 overflow-hidden bg-charcoal"
            style={{ containerType: "size" }}
          >
            {/* Video source is 1600x900 with 125px baked-in pillarboxes on left/right (active 3:2 frame = 84.375% width).
                Size the 3:2 active frame to cover the viewport and widen the video to 118.6% so the room fills 100% edge-to-edge. */}
            <div
              data-hero-media
              className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-hidden will-change-transform"
              style={{
                width: "max(100cqw, calc(100cqh * 1.5))",
                height: "max(100cqh, calc(100cqw / 1.5))",
              }}
            >
              <video
                ref={videoRef}
                className="h-full w-[118.6%] max-w-none shrink-0 object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster="/interiors/videos/hero-poster.jpg"
                aria-hidden
              >
                <source src="/interiors/videos/hero.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="pointer-events-none absolute inset-0 veil-hero" />
          </div>

          <div
            data-hero-content
            className="pointer-events-none relative z-10 flex h-full flex-col justify-end px-7 pb-9 pt-24 text-bone sm:px-10 sm:pb-12 md:px-14 md:pb-14"
          >
            <motion.p
              className="pointer-events-auto mb-3 font-sans text-[0.85rem] font-extrabold uppercase tracking-[0.26em] text-[#476ad6] drop-shadow-[0_1px_8px_rgba(0,0,0,0.5)] sm:text-[0.95rem] md:mb-5 md:text-[1.1rem]"
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.2 }}
            >
              A la teva manera / in your own way!
            </motion.p>
            <h1 className="pointer-events-auto font-display text-[clamp(2.2rem,6.5vw,6.8rem)] font-light leading-[0.94] tracking-[-0.03em]">
              <LetterReveal text="Of all existing designs," play={ready} delay={0.1} className="text-[#fffeef]" />
              <br />
              <LetterReveal text="yours will stand out." play={ready} delay={0.55} className="italic text-[#476ad6]" />
            </h1>

            <motion.div
              className="pointer-events-auto mt-6 flex flex-col gap-5 md:mt-8 md:flex-row md:items-end md:justify-between md:gap-8"
              initial={{ opacity: 0, y: 30 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.2, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="max-w-md text-sm italic leading-relaxed text-bone/80 md:text-base">
                Why? Because it’s built around your personality, in your own way!
              </p>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 md:gap-5">
                <PillLink to="/projects" variant="lightBlue">View the portfolio</PillLink>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
