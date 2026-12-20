import type { Metadata } from "next";
import { StudioPage } from "@/interiors/pages/studio";

export const metadata: Metadata = {
  title: "Our Studio & Materials Atelier — Brunst Interiors",
  description:
    "Led by Chandrika Rao, Brunst Interiors designs residential, commercial, café & bakehouse, and workspace interiors built around your personality — in your own way.",
};

export default function InteriorsStudioRoute() {
  return <StudioPage />;
}
