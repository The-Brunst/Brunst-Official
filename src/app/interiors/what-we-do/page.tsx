import type { Metadata } from "next";
import { WhatWeDoPage } from "@/interiors/pages/what-we-do";

export const metadata: Metadata = {
  title: "What We Do — Brunst Interiors",
  description:
    "From the first step to the final touch, we make it yours. Full-scope interior design, residential, commercial, café & bakehouse, office spaces, remodelling, and turnkey interior solutions.",
};

export default function InteriorsWhatWeDoRoute() {
  return <WhatWeDoPage />;
}
