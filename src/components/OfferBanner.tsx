"use client";

import { Gift, ArrowDownRight } from "lucide-react";
import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/config/siteData";

export function OfferBanner() {
  const { offerBanner } = SITE_CONFIG;

  return (
    <section
      aria-label="Promotional Reward Announcement"
      className="relative border-y-2 border-[#111111] bg-[#FFEB00] text-[#111111]"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-3.5 sm:flex-row sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.35 }}
          className="flex flex-wrap items-center justify-center gap-2.5 text-center sm:justify-start sm:text-left"
        >
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E30613] text-white shadow-sm">
            <Gift className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2.5">
            <span className="font-heading text-lg font-extrabold tracking-wider uppercase text-[#111111] sm:text-xl">
              {offerBanner.eyebrow}
            </span>
            <span
              className="hidden h-4 w-0.5 bg-[#E30613] sm:inline-block"
              aria-hidden="true"
            />
            <span className="text-sm font-semibold text-[#111111] sm:text-base">
              {offerBanner.message}
            </span>
          </div>
        </motion.div>

        <a
          href={offerBanner.ctaHref}
          className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded bg-[#111111] px-4 py-2 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#E30613] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
        >
          <span>{offerBanner.ctaLabel}</span>
          <ArrowDownRight className="h-4 w-4 text-[#FFEB00]" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
