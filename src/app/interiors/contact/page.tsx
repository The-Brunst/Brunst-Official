import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactPage } from "@/interiors/pages/contact";

export const metadata: Metadata = {
  title: "Contact Us — Brunst Interiors",
  description:
    "Let's talk about your space. Get in touch with Brunst Interiors at brunststudios@gmail.com or +91 98634 95371 / 81213 22689.",
};

export default function InteriorsContactRoute() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-bone" />}>
      <ContactPage />
    </Suspense>
  );
}
