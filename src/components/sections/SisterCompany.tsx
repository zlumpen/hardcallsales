"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { useLocale } from "@/i18n/useLocale";

const COPY = {
  sv: {
    eyebrow: "SAMMA TEAM, ETT BOLAG TILL",
    title: "Teamet bakom Hard Call Sales driver även EventPartner",
    body: "EventPartner hjälper företag att hitta konferens- och eventlokaler, och är Cvent Agency Partner för hotell och konferensanläggningar i Norden.",
    site: "Besök EventPartner",
    siteHref: "https://eventpartner.io/sv",
    venues: "För hotell och konferensanläggningar",
    venuesHref: "https://eventpartner.io/sv/venues",
  },
  en: {
    eyebrow: "SAME TEAM, ONE MORE COMPANY",
    title: "The team behind Hard Call Sales also runs EventPartner",
    body: "EventPartner helps companies find conference and event venues, and is a Cvent Agency Partner for hotels and conference venues in the Nordics.",
    site: "Visit EventPartner",
    siteHref: "https://eventpartner.io/en",
    venues: "For hotels and conference venues",
    venuesHref: "https://eventpartner.io/en/venues",
  },
} as const;

/** Short cross-reference to the team's other company, shown on the About page. */
export const SisterCompany: React.FC = () => {
  const t = COPY[useLocale()];
  const link =
    "inline-flex items-center gap-1.5 text-sm font-medium text-white border-b border-[#7851A9] pb-0.5 hover:text-[#9B7BC7] transition-colors";
  return (
    <section id="eventpartner" className="w-full bg-[#0A0A0A] text-white py-16 sm:py-20 border-b border-[#2B2B2B]">
      <Container size="wide">
        <div className="rounded-3xl bg-[#111111]/90 border border-[#2B2B2B] p-8 sm:p-10 max-w-4xl">
          <p className="text-xs font-mono font-semibold tracking-wider text-[#9B7BC7] mb-3">{t.eyebrow}</p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-tight mb-4">{t.title}</h2>
          <p className="text-sm sm:text-base text-[#A8A8A8] leading-relaxed mb-6 max-w-2xl">{t.body}</p>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            <a href={t.siteHref} className={link}>
              {t.site}
              <ArrowUpRight size={15} aria-hidden />
            </a>
            <a href={t.venuesHref} className={link}>
              {t.venues}
              <ArrowUpRight size={15} aria-hidden />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
};
