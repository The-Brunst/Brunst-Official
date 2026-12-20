import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { InteriorsShell } from "@/interiors/components/site/InteriorsShell";

export const viewport: Viewport = {
  themeColor: "#1A1A1A",
};

export const metadata: Metadata = {
  title: "Brunst Interiors — A la teva manera / In Your Own Way",
  description:
    "Brunst Interiors crafts residential, commercial, café & bakehouse, office spaces, remodelling, and turnkey interior solutions built around your personality.",
};

export default function InteriorsLayout({ children }: { children: ReactNode }) {
  return <InteriorsShell>{children}</InteriorsShell>;
}
