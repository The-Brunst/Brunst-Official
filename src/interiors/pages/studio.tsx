"use client";

import { motion } from "framer-motion";
import { Compass, Layers, ShieldCheck, Sparkles } from "lucide-react";
import { useSite } from "@/interiors/components/site/site-context";
import { WordReveal, RevealText } from "@/interiors/components/site/text";
import { RevealImage } from "@/interiors/components/site/media";
import { PillLink } from "@/interiors/components/site/PillButton";
import { TransitionLink } from "@/interiors/components/site/Curtain";
import { MaterialAtelier } from "@/interiors/components/studio/MaterialAtelier";

const founderImg = "/interiors/assets/founder.webp";
const materialsImg = "/interiors/assets/detail-materials.webp";
const livingImg = "/interiors/assets/hero-living.webp";

const PRINCIPLES = [
  {
    num: "01",
    title: "Light first",
    desc: "Before drawing a single wall, we track how sunlight moves across the site so rooms shift naturally from morning to evening.",
  },
  {
    num: "02",
    title: "Honest materials",
    desc: "Honed travertine, unlacquered bronze that patinates with touch, and breathable lime plaster. Nothing faux, nothing rushed.",
  },
  {
    num: "03",
    title: "Quiet rooms",
    desc: "Calm is part of the architecture. Heavy linen drapery, wool rugs, and acoustic detailing soften the city outside.",
  },
  {
    num: "04",
    title: "Measured pacing",
    desc: "A space unfolds in sequence — a quiet entry, an open living room filled with daylight, and warm private quarters.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    name: "Brief & Light Study",
    duration: "Weeks 1 – 3",
    description:
      "We start by listening to how you live, work, and gather, while mapping daylight across every room at different hours.",
    icon: Compass,
  },
  {
    step: "02",
    name: "Material Selection",
    duration: "Weeks 4 – 7",
    description:
      "At our Ramanthapur studio, we assemble a physical palette of stone slabs, timber veneers, textiles, and plaster finishes to review in person.",
    icon: Layers,
  },
  {
    step: "03",
    name: "Drawings & Detailing",
    duration: "Weeks 8 – 14",
    description:
      "Every joinery piece, lighting fixture, and shadow gap is drawn to scale alongside photorealistic views before site work begins.",
    icon: Sparkles,
  },
  {
    step: "04",
    name: "Build & Styling",
    duration: "On-site",
    description:
      "Our team works closely with stonemasons, carpenters, and lighting specialists through installation, art placement, and handover.",
    icon: ShieldCheck,
  },
];

export function StudioPage() {
  const { ready } = useSite();

  return (
    <main className="bg-bone text-charcoal">
      {/* Hero Section */}
      <section className="px-6 pb-14 pt-28 md:px-12 md:pb-28 md:pt-52">
        <div className="max-w-6xl">
            <h1 className="text-display-xl">
              <WordReveal text="Crafted in" play={ready} />
              <br />
              <WordReveal text="Light & Silence." play={ready} delay={0.15} className="italic text-bronze" />
            </h1>
            <motion.div
              className="mt-8 grid gap-6 md:mt-12 md:grid-cols-12 md:gap-16"
              initial={{ opacity: 0, y: 30 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.4 }}
            >
              <p className="text-base leading-relaxed text-muted-foreground md:col-span-7 md:text-xl">
                For the past few years, we have been working with several teams to understand how homeowners and commercial
                space owners want their spaces to look and feel.
              </p>
              <div className="flex flex-col justify-end md:col-span-5">
                <p className="text-sm leading-relaxed text-stone">
                  And now, clap for us as we officially make our way into the market! We are all set to design, create and build.
                </p>
              </div>
            </motion.div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="px-6 py-14 md:px-12 md:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <RevealText
              as="h2"
              text="We don't decorate rooms. We shape how they feel."
              className="text-display-md"
            />
            <p className="mt-8 text-base leading-relaxed text-muted-foreground">
              Every project begins with observation — how afternoon light crosses a plaster wall, how sound carries
              in an open room, and how smoked oak feels underfoot.
            </p>
            <div className="mt-12 space-y-8">
              {PRINCIPLES.map((item) => (
                <div key={item.num} className="border-t border-border pt-6">
                  <div className="flex items-baseline gap-4">
                    <span className="text-eyebrow text-bronze">{item.num}</span>
                    <h3 className="font-display text-2xl text-charcoal">{item.title}</h3>
                  </div>
                  <p className="mt-3 pl-8 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-8 lg:col-span-7">
            <TransitionLink
              to="/projects"
              search={{ open: "maison-lumiere" }}
              className="group block"
              aria-label="Open case study: Maison Lumière"
            >
              <RevealImage
                src={livingImg}
                alt="Living room designed by Brunst Interiors"
                className="aspect-[4/3] w-full"
                imgClassName="transition-[filter] duration-700 group-hover:brightness-105"
                from="center"
                view
              />
              <div className="mt-4 flex justify-between text-xs text-muted-foreground transition-colors group-hover:text-charcoal">
                <span>Maison Lumière · Alibaug</span>
                <span>Natural evening light</span>
              </div>
            </TransitionLink>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-bone-deep px-6 py-16 md:px-12 md:py-36">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <RevealText
              as="h2"
              text="From first sketches to final handover."
              className="text-display-md mx-auto max-w-2xl text-center"
            />
            <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">
              We take on a small number of projects each year so every client works directly with our senior team from concept to completion.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:mt-20 md:grid-cols-2 md:gap-8">
            {PROCESS_STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.step}
                  className="group relative flex flex-col justify-between rounded-lg border border-border/80 bg-bone p-8 transition-shadow duration-500 hover:shadow-xl"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-eyebrow text-bronze">Phase {step.step}</span>
                      <span className="text-xs text-muted-foreground">{step.duration}</span>
                    </div>
                    <div className="mt-6 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-charcoal text-bone">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="font-display text-2xl text-charcoal">{step.name}</h3>
                    </div>
                    <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                  </div>
                  <div className="mt-8 border-t border-border pt-4 text-xs text-bronze opacity-80">
                    Stage {i + 1} of {PROCESS_STEPS.length}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Materials Library */}
      <section className="px-6 py-16 md:px-12 md:py-36">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <a
              href="#material-atelier"
              className="group block"
              aria-label="Scroll to interactive material and lighting study"
            >
              <RevealImage
                src={materialsImg}
                alt="Material samples at Brunst Interiors Hyderabad"
                className="aspect-[4/3] w-full"
                imgClassName="transition-[filter] duration-700 group-hover:brightness-105"
                from="bottom"
                view
              />
            </a>
          </div>
          <div className="lg:col-span-6 lg:pl-8">
            <RevealText
              as="h2"
              text="Stone, timber, linen, and hand-finished plaster."
              className="text-display-md"
            />
            <p className="mt-8 text-base leading-relaxed text-muted-foreground">
              Our Ramanthapur studio houses hundreds of stone samples, limewash tests, hand-loomed linens, and patinated
              metals. We study every combination under real daylight and warm evening lighting before anything goes to site.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-5 border-t border-border pt-6 text-sm sm:grid-cols-2 sm:gap-6">
              <div>
                <p className="font-medium text-charcoal">Travertine & Marble</p>
                <p className="mt-1 text-xs text-muted-foreground">Hand-picked slabs from Indian and Italian quarries</p>
              </div>
              <div>
                <p className="font-medium text-charcoal">Seasoned Timber</p>
                <p className="mt-1 text-xs text-muted-foreground">Teak, smoked oak, and solid walnut joinery</p>
              </div>
              <div>
                <p className="font-medium text-charcoal">Lime Plaster</p>
                <p className="mt-1 text-xs text-muted-foreground">Hand-troweled mineral walls with natural pigments</p>
              </div>
              <div>
                <p className="font-medium text-charcoal">Cast Bronze</p>
                <p className="mt-1 text-xs text-muted-foreground">Custom handles and fixtures finished by local artisans</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Material & Light Study */}
      <MaterialAtelier />

      {/* Founder & Creative Vision */}
      <section className="bg-bone-deep px-6 py-16 md:px-12 md:py-36">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <div className="overflow-hidden bg-charcoal">
              <img
                src={founderImg}
                alt="Chandrika Rao — Founder & Creative Director of Brunst Interiors"
                loading="lazy"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="text-display-lg">Chandrika Rao</h2>
            <p className="text-eyebrow mt-2 text-bronze">Founder &amp; Creative Director</p>

            <blockquote className="mt-8 border-l-2 border-bronze pl-6 font-display text-2xl italic leading-snug text-charcoal md:text-3xl">
              “As you want, as we should, as the design allows, we ensure that no space takes the second spot.”
            </blockquote>

            <div className="mt-10 flex flex-wrap gap-4">
              <PillLink to="/what-we-do" variant="solid">What We Do</PillLink>
              <PillLink to="/contact" variant="outline">Contact Us</PillLink>
            </div>
          </div>
        </div>
      </section>

      {/* Next Step CTA */}
      <section className="border-t border-border px-6 py-24 text-center md:px-12 md:py-36">
        <RevealText
          as="h2"
          text="It will all work out with a call or text."
          className="text-display-lg mx-auto max-w-3xl text-center"
        />
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <PillLink to="/contact" variant="solid">Contact Us</PillLink>
          <PillLink to="/projects" variant="outline">View portfolio</PillLink>
        </div>
      </section>
    </main>
  );
}
