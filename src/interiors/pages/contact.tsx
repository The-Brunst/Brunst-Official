"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2, ChevronDown, Clock, Mail, MapPin, MessageSquare, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { useSite } from "@/interiors/components/site/site-context";
import { WordReveal, RevealText } from "@/interiors/components/site/text";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/interiors/components/ui/accordion";
import { PillLink } from "@/interiors/components/site/PillButton";

const SPACE_TYPES = [
  "Residential",
  "Café & Restaurant",
  "Workspaces",
  "Others",
] as const;

const FAQS = [
  {
    q: "How early should we reach out during construction?",
    a: "Ideally while civil layouts or shell plans are still open. Involving us early lets us plan space zoning, false ceilings, electrical and plumbing points, and lighting before site work begins.",
  },
  {
    q: "What types of spaces do you design?",
    a: "We design residential interiors, cafés and bakehouses, restaurants, commercial spaces, and office workspaces, as well as remodelling, renovation, and final styling.",
  },
  {
    q: "Do you handle turnkey interior execution?",
    a: "Yes. From concept development and design visualisation through flooring, carpentry, modular kitchens and wardrobes, painting, furniture, and final styling, we offer complete turnkey interior solutions.",
  },
  {
    q: "How are design and execution structured?",
    a: "After an introductory conversation about your space type and square footage, we align on scope, timeline, and a tailored proposal before moving into concept design and site execution.",
  },
  {
    q: "Can we visit the studio to discuss materials?",
    a: "Yes. Reach out by call, text, or email to schedule an appointment at our K.P.H.B Colony studio in Hyderabad.",
  },
];

export function ContactPage() {
  const { ready } = useSite();
  const searchParams = useSearchParams();
  const paletteParam = searchParams.get("palette");

  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    spaceType: "",
    sqft: "",
    notes: paletteParam ? `Selected material palette: ${paletteParam}\n\n` : "",
  });

  useEffect(() => {
    if (!paletteParam) return;
    setFormData((prev) => {
      if (prev.notes.includes(paletteParam)) return prev;
      return {
        ...prev,
        notes: `Selected material palette: ${paletteParam}\n\n${prev.notes}`,
      };
    });
  }, [paletteParam]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const summaryText = `Name: ${formData.name}\nContact: ${formData.contact}\nSpace Type: ${formData.spaceType}\nSqft: ${formData.sqft || "Not specified"}${formData.notes ? `\n\nNotes:\n${formData.notes}` : ""}`;
  const mailtoHref = `mailto:brunststudios@gmail.com?subject=${encodeURIComponent(`New ${formData.spaceType || "Space"} Inquiry — ${formData.name}`)}&body=${encodeURIComponent(summaryText)}`;
  const whatsappHref = `https://wa.me/919863495371?text=${encodeURIComponent(`Hello Brunst Interiors,\n\n${summaryText}`)}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.contact.trim() || !formData.spaceType) {
      toast.error("Please fill in the required fields", {
        description: "Name, contact details, and space type are required.",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            ...formData,
            submittedAt: new Date().toISOString(),
          }),
        });
        if (!res.ok) throw new Error(`Server responded with ${res.status}`);
      } else {
        try {
          const existing = JSON.parse(localStorage.getItem("brunst_inquiries") ?? "[]") as unknown[];
          localStorage.setItem(
            "brunst_inquiries",
            JSON.stringify([{ ...formData, createdAt: new Date().toISOString() }, ...existing].slice(0, 10)),
          );
        } catch {
          // Ignore storage quota / privacy mode failures
        }
      }
      setSubmitted(true);
      toast.success("Inquiry received", {
        description: "Thank you — it will all work out with a call or text.",
      });
    } catch {
      toast.error("Could not reach the studio endpoint", {
        description: "You can send your details directly via Email or WhatsApp below.",
      });
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="bg-bone text-charcoal">
      {/* Header */}
      <section className="px-6 pb-12 pt-28 md:px-12 md:pb-24 md:pt-52">
        <div className="max-w-4xl">
          <motion.p
            className="text-eyebrow mb-4 text-bronze md:mb-6"
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Contact Us
          </motion.p>
          <h1 className="text-display-xl">
            <WordReveal text="Let's talk" play={ready} />
            <br />
            <WordReveal text="about your space." play={ready} delay={0.15} className="italic text-bronze" />
          </h1>
          <motion.p
            className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:mt-10 md:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
          >
            Get in touch! It will all work out with a call or text.
          </motion.p>
        </div>

        {/* Contact Cards */}
        <div className="no-scrollbar -mx-6 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 sm:mx-0 sm:mt-16 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          <div className="w-[76vw] max-w-[300px] shrink-0 snap-center rounded-lg border border-border bg-bone-deep p-5 sm:w-auto sm:max-w-none sm:p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-charcoal text-bone">
              <Mail className="h-4 w-4 text-bronze-light" />
            </div>
            <p className="text-eyebrow mt-4 text-bronze">Email</p>
            <a
              href="mailto:brunststudios@gmail.com"
              className="mt-1 block truncate font-display text-xl text-charcoal hover:text-bronze"
            >
              brunststudios@gmail.com
            </a>
            <a
              href="mailto:brunststudios@gmail.com"
              className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-bronze hover:underline"
            >
              Send an email <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

          <div className="w-[76vw] max-w-[300px] shrink-0 snap-center rounded-lg border border-border bg-bone-deep p-5 sm:w-auto sm:max-w-none sm:p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-charcoal text-bone">
              <Phone className="h-4 w-4 text-bronze-light" />
            </div>
            <p className="text-eyebrow mt-4 text-bronze">Call or Text</p>
            <a href="tel:+919863495371" className="mt-1 block font-display text-xl text-charcoal hover:text-bronze">
              +91 - 9863495371
            </a>
            <a href="tel:+918121322689" className="mt-1 block text-xs text-muted-foreground hover:text-charcoal">
              +91 8121322689
            </a>
            <a
              href="https://wa.me/919863495371?text=Hello%20Brunst%20Interiors,%20I%20would%20like%20to%20discuss%20a%20space."
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-bronze hover:underline"
            >
              Message on WhatsApp <MessageSquare className="h-3 w-3" />
            </a>
          </div>

          <div className="w-[76vw] max-w-[300px] shrink-0 snap-center rounded-lg border border-border bg-bone-deep p-5 sm:w-auto sm:max-w-none sm:p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-charcoal text-bone">
              <MapPin className="h-4 w-4 text-bronze-light" />
            </div>
            <p className="text-eyebrow mt-4 text-bronze">Studio</p>
            <p className="mt-1 font-display text-xl text-charcoal">K.P.H.B Colony</p>
            <p className="mt-1 text-xs text-muted-foreground">Kukatpally, Hyderabad, TS 500072</p>
            <a
              href="https://maps.google.com/?q=KPHB+Colony+Hyderabad"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-bronze hover:underline"
            >
              View on Maps <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

          <div className="w-[76vw] max-w-[300px] shrink-0 snap-center rounded-lg border border-border bg-bone-deep p-5 sm:w-auto sm:max-w-none sm:p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-charcoal text-bone">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 text-bronze-light"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </div>
            <p className="text-eyebrow mt-4 text-bronze">Follow</p>
            <a
              href="https://instagram.com/brunstinteriors"
              target="_blank"
              rel="noreferrer"
              className="mt-1 block font-display text-xl text-charcoal hover:text-bronze"
            >
              Instagram
            </a>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock className="h-3 w-3 shrink-0" />
              <span>Mon–Sat · 10:00 – 19:00 IST</span>
            </p>
            <a
              href="https://instagram.com/brunstinteriors"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-bronze hover:underline"
            >
              Follow our work <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </section>

      {/* Project Inquiry Form */}
      <section className="border-t border-border bg-bone-deep px-6 py-16 md:px-12 md:py-32">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <RevealText
              as="h2"
              text="Get in touch!"
              className="text-display-md mx-auto text-center"
            />
          </div>

          <div className="mt-10 rounded-xl border border-border bg-bone p-5 shadow-sm sm:p-8 md:mt-14 md:p-12">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12 text-center"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-charcoal text-bronze">
                    <CheckCircle2 className="h-8 w-8 text-bronze-light" />
                  </div>
                  <h3 className="mt-6 font-display text-4xl text-charcoal">Thank you, {formData.name}.</h3>
                  <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
                    We've received your details for your {formData.spaceType || "space"} project and will reach out soon.
                  </p>
                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-2.5 text-xs uppercase tracking-widest text-bone transition-colors hover:bg-[#476ad6]"
                    >
                      <Mail className="h-3.5 w-3.5" /> Open in Email
                    </a>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-charcoal px-6 py-2.5 text-xs uppercase tracking-widest text-charcoal transition-colors hover:bg-charcoal hover:text-bone"
                    >
                      <MessageSquare className="h-3.5 w-3.5" /> Send via WhatsApp
                    </a>
                  </div>
                  <div className="mt-6 flex flex-wrap justify-center gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: "", contact: "", spaceType: "", sqft: "", notes: "" });
                      }}
                      className="link-underline text-eyebrow text-muted-foreground"
                    >
                      Send another message
                    </button>
                    <PillLink to="/projects" variant="outline">
                      Browse portfolio
                    </PillLink>
                  </div>
                </motion.div>
              ) : (
                <form key="form" onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="text-eyebrow mb-2 block text-charcoal">
                        Name <span className="text-bronze">*</span>
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full rounded-md border border-input bg-bone px-3.5 py-2.5 text-sm text-charcoal placeholder:text-muted-foreground/60 focus:border-bronze focus:outline-none focus:ring-1 focus:ring-bronze"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact" className="text-eyebrow mb-2 block text-charcoal">
                        Contact <span className="text-bronze">*</span>
                      </label>
                      <input
                        id="contact"
                        type="text"
                        required
                        placeholder="Phone number or email"
                        value={formData.contact}
                        onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                        className="w-full rounded-md border border-input bg-bone px-3.5 py-2.5 text-sm text-charcoal placeholder:text-muted-foreground/60 focus:border-bronze focus:outline-none focus:ring-1 focus:ring-bronze"
                      />
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="spaceType" className="text-eyebrow mb-2 block text-charcoal">
                        Space Type <span className="text-bronze">*</span>
                      </label>
                      <div className="relative">
                        <select
                          id="spaceType"
                          required
                          value={formData.spaceType}
                          onChange={(e) => setFormData({ ...formData, spaceType: e.target.value })}
                          className="w-full appearance-none rounded-md border border-input bg-bone px-3.5 py-2.5 pr-10 text-sm text-charcoal focus:border-bronze focus:outline-none focus:ring-1 focus:ring-bronze"
                        >
                          <option value="" disabled>
                            Select space type
                          </option>
                          {SPACE_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="sqft" className="text-eyebrow mb-2 block text-charcoal">
                        Sqft
                      </label>
                      <input
                        id="sqft"
                        type="text"
                        placeholder="e.g. 2,400 sq ft"
                        value={formData.sqft}
                        onChange={(e) => setFormData({ ...formData, sqft: e.target.value })}
                        className="w-full rounded-md border border-input bg-bone px-3.5 py-2.5 text-sm text-charcoal placeholder:text-muted-foreground/60 focus:border-bronze focus:outline-none focus:ring-1 focus:ring-bronze"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="notes" className="text-eyebrow mb-2 block text-charcoal">
                      Notes (Optional)
                    </label>
                    <textarea
                      id="notes"
                      rows={4}
                      placeholder="Tell us a little about your space, timeline, or ideas..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full rounded-md border border-input bg-bone p-3.5 text-sm leading-relaxed text-charcoal placeholder:text-muted-foreground/60 focus:border-bronze focus:outline-none focus:ring-1 focus:ring-bronze"
                    />
                  </div>

                  <div className="flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
                    <p className="text-xs text-muted-foreground">
                      All inquiries are kept confidential.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-charcoal px-8 py-3.5 text-xs uppercase tracking-widest text-bone transition-transform duration-300 hover:scale-[1.02] hover:bg-charcoal/90 active:scale-95 disabled:opacity-50 sm:w-auto"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="h-3 w-3 animate-spin rounded-full border border-bone border-t-transparent" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send inquiry</span>
                          <Send className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="px-6 py-16 md:px-12 md:py-36">
        <div className="mx-auto max-w-3xl">
          <RevealText
            as="h2"
            text="Common questions."
            className="text-display-md mx-auto text-center"
          />

          <div className="mt-10 md:mt-14">
            <Accordion type="single" collapsible className="w-full space-y-3 md:space-y-4">
              {FAQS.map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="rounded-lg border bg-bone-deep/50 px-4 sm:px-6">
                  <AccordionTrigger className="py-4 text-left font-display text-lg text-charcoal hover:no-underline sm:py-5 sm:text-xl">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 text-sm leading-relaxed text-muted-foreground">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Direct Channels */}
      <section data-nav-surface="dark" className="border-t border-border bg-charcoal px-6 py-20 text-bone md:px-12 md:py-28">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-3">
          <div>
            <p className="text-eyebrow text-bronze-light">Contact</p>
            <a href="mailto:brunststudios@gmail.com" className="link-underline mt-4 inline-block text-xs uppercase tracking-widest text-bronze-light">
              brunststudios@gmail.com
            </a>
          </div>

          <div>
            <p className="text-eyebrow text-bronze-light">Phone</p>
            <div className="mt-4 flex flex-wrap gap-x-2 text-xs uppercase tracking-widest text-bronze-light">
              <a href="tel:+919863495371" className="link-underline">+91 - 9863495371</a>
              <span aria-hidden>/</span>
              <a href="tel:+918121322689" className="link-underline">8121322689</a>
            </div>
          </div>

          <div>
            <p className="text-eyebrow text-bronze-light">Follow</p>
            <a
              href="https://instagram.com/brunstinteriors"
              target="_blank"
              rel="noreferrer"
              className="link-underline mt-4 inline-block text-xs uppercase tracking-widest text-bronze-light"
            >
              Instagram
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
