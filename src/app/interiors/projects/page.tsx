import type { Metadata } from "next";
import { Suspense } from "react";
import { ProjectsPage } from "@/interiors/pages/projects";

export const metadata: Metadata = {
  title: "Selected Works & Portfolio — Brunst Interiors",
  description:
    "Explore residential homes, boutique hotels, commercial spaces, and before-and-after architectural renovations designed by Brunst Interiors across Hyderabad, Mumbai, Goa, and Bengaluru.",
};

export default function InteriorsProjectsRoute() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-bone" />}>
      <ProjectsPage />
    </Suspense>
  );
}
