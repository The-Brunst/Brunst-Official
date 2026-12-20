"use client";

import { motion } from "framer-motion";
import { useSite } from "@/interiors/components/site/site-context";
import { WordReveal, RevealText } from "@/interiors/components/site/text";
import { RevealImage } from "@/interiors/components/site/media";
import { PillLink } from "@/interiors/components/site/PillButton";

const livingImg = "/interiors/assets/hero-living.webp";
const materialsImg = "/interiors/assets/detail-materials.webp";

const SERVICES = [
  "Interior Design & Space Planning",
  "Concept Development & Design Visualisation",
  "Flooring & Wall Finishes",
  "False Ceilings & Lighting",
  "Electrical & Plumbing",
  "Carpentry & Custom Furniture",
  "Modular Kitchens & Wardrobes",
  "Painting & Texturing",
  "Wall Panelling & Décor",
  "Furniture & Furnishing",
  "Styling & Accessories",
  "Residential Interiors",
  "Commercial Interiors",
  "Café & Bakehouse Interiors",
  "Office Spaces",
  "Remodelling & Renovation",
  "Turnkey Interior Solutions",
  "Final Styling & Finishing",
] as const;

export function WhatWeDoPage() {
  const { ready } = useSite();

  return (
    <main className="bg-bone text-charcoal">
      {/* Hero */}
      <section className="px-6 pb-14 pt-28 md:px-12 md:pb-24 md:pt-52">
        <div className="max-w-6xl">
          <motion.p
            className="text-eyebrow mb-4 text-bronze md:mb-6"
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            What We Do
          </motion.p>
          <h1 className="text-display-lg">
            <WordReveal text="From the first step to the final touch," play={ready} />
            <br />
            <WordReveal text="we make it yours." play={ready} delay={0.18} className="italic text-bronze" />
          </h1>
        </div>
      </section>

      {/* Narrative */}
      <section className="border-t border-border px-6 py-14 md:px-12 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="space-y-6 lg:col-span-7">
            <p className="font-display text-2xl leading-snug text-charcoal md:text-3xl">
              Remember how a space used to feel when everything in it had a story? The floor you walked on, the corner you always loved, the little details that somehow made a place feel like home.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              We believe good design does more than make a space look beautiful. It makes you feel something. It brings your personality into every corner, your memories into every detail, and your vision to life.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              Whether it's a home you've always imagined, a café you've been dreaming of opening, or a workspace that deserves its own identity, we're here to make it happen.
            </p>
            <p className="text-base leading-relaxed text-charcoal md:text-lg">
              From picking the first tile to placing the final cushion, we take care of the whole picture. Because designing a space isn't about filling it up. It's about making every bit of it belong.
            </p>
          </div>

          <div className="lg:col-span-5">
            <RevealImage
              src={materialsImg}
              alt="Curated interior textures, natural stone, and finishes by Brunst Interiors"
              className="aspect-[4/5] w-full"
              from="bottom"
              view
            />
          </div>
        </div>
      </section>

      {/* Services List */}
      <section data-nav-surface="dark" className="bg-charcoal px-6 py-16 text-bone md:px-12 md:py-32">
        <div className="mx-auto max-w-6xl">
          <RevealText
            as="h2"
            text="What our services are:"
            className="text-display-md"
          />

          <ul className="mt-12 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {SERVICES.map((service, i) => (
              <li
                key={service}
                className="flex items-baseline gap-4 border-t border-bone/15 pt-4 transition-colors hover:border-bronze-light/60"
              >
                <span className="font-mono text-xs text-bronze-light">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-xl text-bone/95 md:text-2xl">
                  {service}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing Statement & CTA */}
      <section className="px-6 py-20 text-center md:px-12 md:py-36">
        <div className="mx-auto max-w-4xl">
          <RevealText
            as="h2"
            text="From bare floors to the final finishing touches, every corner will get its moment to shine!"
            className="text-display-md mx-auto text-center"
          />
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 md:mt-12">
            <PillLink to="/contact" variant="solid">Contact Us</PillLink>
            <PillLink to="/projects" variant="outline">View portfolio</PillLink>
          </div>
        </div>
      </section>
    </main>
  );
}
