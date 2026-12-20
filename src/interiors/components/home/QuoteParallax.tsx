"use client";

const materials = "/interiors/assets/detail-materials.webp";
import { ParallaxImage } from "@/interiors/components/site/media";
import { RevealText } from "@/interiors/components/site/text";

export function QuoteParallax() {
  return (
    <section data-nav-surface="dark" className="relative flex min-h-[70svh] items-center overflow-hidden text-bone md:min-h-[110svh]">
      <ParallaxImage src={materials} alt="" className="absolute inset-0" amount={14} />
      <div className="absolute inset-0 bg-charcoal/70" />
      <div className="relative mx-auto max-w-[92rem] px-6 py-20 text-center md:px-12 md:py-32">
        <blockquote className="font-display text-[clamp(1.5rem,3.35vw,3.5rem)] font-normal italic leading-[1.12] tracking-[-0.02em]">
          <RevealText
            as="p"
            className="md:whitespace-nowrap"
            stagger={0.035}
            quoteClassName="text-[#476ad6]"
            text="“As you want, as we should, as the design allows,"
          />
          <RevealText
            as="p"
            className="md:whitespace-nowrap"
            stagger={0.035}
            quoteClassName="text-[#476ad6]"
            text="we ensure that no space takes the second spot.”"
          />
        </blockquote>
        <p className="text-eyebrow mt-12 text-[#476ad6]">Chandrika Rao — Founder &amp; Creative Director</p>
      </div>
    </section>
  );
}
