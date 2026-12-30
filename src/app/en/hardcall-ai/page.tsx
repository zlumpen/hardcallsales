import React from "react";
import type { Metadata } from "next";
import { languageAlternates, OG_IMAGES } from "@/i18n/config";
import { HardcallAiView } from "@/views/HardcallAiView";

export const metadata: Metadata = {
  title: "Hardcall AI — Autonomous AI Sales Agent for B2B",
  description:
    "Our own AI outreach system, combining autonomous AI prospecting and hyper-personalized outreach with phone closing by senior sales reps.",
  openGraph: {
    images: OG_IMAGES,
    title: "Hardcall AI — Your autonomous AI sales agent for B2B | Hard Call Sales",
    description:
      "Automated prospecting across 100M+ decision-makers, combined with phone closing by experienced sales reps. Book a live demo today.",
  },
  alternates: languageAlternates("/hardcall-ai", "en"),
};

export default function HardcallAiPageEn() {
  return <HardcallAiView locale="en" />;
}
