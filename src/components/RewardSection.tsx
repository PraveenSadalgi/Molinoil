"use client";

import { useState } from "react";
import { Gift, Sparkles, Store, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG } from "@/config/siteData";

export function RewardSection() {
  const [showStoreNote, setShowStoreNote] = useState(false);
  const { rewardSection } = SITE_CONFIG;

  return (
    <section
      id="offer"
      aria-labelledby="offer-heading"
      className="relative overflow-hidden bg-[#111111] py-16 text-white sm:py-22"
    >
      {/* Subtle golden oil-inspired decorative backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#FFEB00]/10 blur-3xl" />
        <div className="absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-[#D4A017]/15 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-1 bg-[#FFEB00]" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-2xl border border-[#D4A017]/40 bg-[#171717] p-6 shadow-2xl sm:p-10 lg:p-12"
        >
          {/* Corner decorative golden accent lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 h-24 w-24 border-t-2 border-r-2 border-[#FFEB00]/40 rounded-tr-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-24 w-24 border-b-2 border-l-2 border-[#D4A017]/40 rounded-bl-2xl"
          />

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Reward Callout */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#FFEB00]/40 bg-[#FFEB00]/10 px-3.5 py-1">
                <Sparkles
                  className="h-3.5 w-3.5 text-[#FFEB00]"
                  aria-hidden="true"
                />
                <span className="text-xs font-bold tracking-[0.2em] text-[#FFEB00] uppercase">
                  {rewardSection.label}
                </span>
              </div>

              <h2
                id="offer-heading"
                className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl lg:text-5xl"
              >
                {rewardSection.heading}
              </h2>

              <p className="mt-2 font-heading text-xl font-bold tracking-wide text-[#FFEB00] uppercase sm:text-2xl">
                {rewardSection.supportingHeading}
              </p>

              <p className="mt-4 text-base leading-relaxed text-neutral-300">
                {rewardSection.description}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => setShowStoreNote((prev) => !prev)}
                  aria-expanded={showStoreNote}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded bg-[#FFEB00] px-6 py-3 text-sm font-bold tracking-wide text-[#111111] uppercase transition-all hover:bg-[#ffe100] hover:shadow-lg hover:shadow-[#FFEB00]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
                >
                  <Store className="h-4 w-4" aria-hidden="true" />
                  <span>{rewardSection.ctaLabel}</span>
                </button>
                <a
                  href="#products"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded border border-white/20 px-5 py-3 text-sm font-semibold text-white uppercase transition-colors hover:border-[#FFEB00] hover:text-[#FFEB00]"
                >
                  <span>View Eligible Range</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <AnimatePresence>
                {showStoreNote && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 rounded-lg border border-[#FFEB00]/30 bg-black/50 p-4 text-sm text-neutral-200">
                      <p className="font-semibold text-[#FFEB00]">
                        In-Store Campaign Details
                      </p>
                      <p className="mt-1 leading-relaxed text-neutral-300">
                        {rewardSection.storeVisitNote}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <p className="mt-5 text-xs leading-relaxed text-neutral-400">
                {rewardSection.disclaimer}
              </p>
            </div>

            {/* Right Prominent ₹200 Badge */}
            <div className="flex justify-center lg:col-span-5">
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative flex w-full max-w-[300px] flex-col items-center justify-center rounded-2xl border-2 border-[#FFEB00] bg-gradient-to-b from-[#FFEB00] to-[#f0cf00] px-6 py-8 text-center text-[#111111] shadow-[0_20px_50px_rgba(255,235,0,0.18)]"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E30613] text-white shadow-md">
                  <Gift className="h-7 w-7" aria-hidden="true" />
                </div>

                <span className="mt-4 text-xs font-extrabold tracking-[0.22em] text-[#111111]/80 uppercase">
                  Chance to Win Up To
                </span>

                <div className="mt-1 font-heading text-7xl font-extrabold leading-none tracking-tight text-[#111111] sm:text-8xl">
                  {rewardSection.amount}
                </div>

                <span className="mt-3 inline-block rounded bg-[#111111] px-3 py-1 text-xs font-bold tracking-wider text-[#FFEB00] uppercase">
                  On Eligible Products
                </span>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
