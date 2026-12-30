import React from "react";
import type { Locale } from "@/i18n/config";
import { HardcallAiHero } from "@/components/sections/HardcallAiHero";
import { HardcallAiLogos } from "@/components/sections/HardcallAiLogos";
import { HardcallAiManifesto } from "@/components/sections/HardcallAiManifesto";
import { HardcallAiPlaygroundSection } from "@/components/sections/HardcallAiPlaygroundSection";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function HardcallAiView({ locale }: { locale: Locale }) {
  return (
    <div className="flex flex-col w-full min-h-screen bg-[#000000]">
      {/* 1. Hero Section matching 1:1 target visual layout & authentic content */}
      <HardcallAiHero />

      {/* 2. Partner Logos presented cleanly and beautifully without slop */}
      <HardcallAiLogos />

      {/* 3. Typographic Manifesto (Problem & Solution matching Bild 2) */}
      <HardcallAiManifesto />

      {/* 4. Interactive Feature Section (Bild 2 Layout + Bild 1 Playground Window) */}
      <HardcallAiPlaygroundSection />
    </div>
  );
}
