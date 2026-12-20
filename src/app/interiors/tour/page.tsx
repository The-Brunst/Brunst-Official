import type { Metadata } from "next";
import { TourPage } from "@/interiors/pages/tour";

export const metadata: Metadata = {
  title: "Interactive 3D Villa Walkthrough — Brunst Interiors",
  description:
    "Walk room by room through a custom 3D modern villa crafted by Brunst Interiors — living salon, travertine kitchen, dusk dining room, primary bedroom suite, skylit spa bath, library, and sky terrace.",
};

export default function InteriorsTourRoute() {
  return <TourPage />;
}
