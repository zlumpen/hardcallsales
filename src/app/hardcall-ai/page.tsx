import React from "react";
import type { Metadata } from "next";
import { languageAlternates, OG_IMAGES } from "@/i18n/config";
import { HardcallAiView } from "@/views/HardcallAiView";

export const metadata: Metadata = {
  title: "Hardcall AI — Autonom AI-Säljagent för B2B",
  description:
    "Vårt eget system för AI-outreach, som kombinerar autonom AI-prospektering och hyper-personaliserad kontakt med seniora säljares telefonavslut.",
  openGraph: {
    images: OG_IMAGES,
    title: "Hardcall AI — Er autonoma AI-säljagent för B2B | Hard Call Sales",
    description:
      "Automatiserad prospektering mot 100M+ beslutsfattare kombinerat med telefonavslut av erfarna säljare. Boka live-demo idag.",
  },
  alternates: languageAlternates("/hardcall-ai", "sv"),
};

export default function HardcallAiPage() {
  return <HardcallAiView locale="sv" />;
}
