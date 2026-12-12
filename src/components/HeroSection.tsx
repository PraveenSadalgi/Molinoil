"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Gift, ChevronDown } from "lucide-react";
import { SITE_CONFIG } from "@/config/siteData";

export function HeroSection() {
  const { hero } = SITE_CONFIG;

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay, ease: "easeOut" as const },
  });

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#111111] text-white"
    >
      {/* Subtle golden oil-inspired backdrop lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -top-32 right-0 h-[440px] w-[440px] rounded-full bg-[#D4A017]/12 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-64 w-96 rounded-full bg-[#FFEB00]/8 blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#D4A017]/50 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Content */}
          <div className="lg:col-span-6">
            <motion.div
              {...fadeUp(0)}
              className="inline-flex items-center gap-2 rounded-sm border border-[#D4A017]/40 bg-[#D4A017]/10 px-3 py-1.5"
            >
              <span
                className="h-2 w-2 rounded-full bg-[#FFEB00]"
                aria-hidden="true"
              />
              <span className="text-xs font-bold tracking-[0.2em] text-[#FFEB00] uppercase">
                {hero.label}
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.08)}
              className="mt-5 font-heading text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.02]"
            >
              {hero.headingLine1}
              <span className="block text-[#FFEB00]">{hero.headingLine2}</span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.16)}
              className="mt-5 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg"
            >
              {hero.description}
            </motion.p>

            {/* Compact Promo Highlight */}
            <motion.div {...fadeUp(0.22)} className="mt-6">
              <a
                href="#offer"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#FFEB00]/35 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-[#FFEB00] hover:bg-white/10"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E30613] text-white">
                  <Gift className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="text-[#FFEB00]">{hero.promoHighlight}</span>
              </a>
            </motion.div>

            {/* CTAs */}
            <motion.div
              {...fadeUp(0.28)}
              className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <a
                href={hero.primaryCta.href}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded bg-[#FFEB00] px-6 py-3 text-sm font-bold tracking-wide text-[#111111] uppercase transition-all hover:bg-[#ffe100] hover:shadow-lg hover:shadow-[#FFEB00]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={hero.secondaryCta.href}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded border border-white/25 bg-transparent px-6 py-3 text-sm font-semibold tracking-wide text-white uppercase transition-colors hover:border-[#FFEB00] hover:text-[#FFEB00] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFEB00]"
              >
                <span>{hero.secondaryCta.label}</span>
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Right Product Lineup Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-xl border border-white/10 bg-[#171717] p-4 sm:p-6 shadow-2xl">
              {/* Subtle golden oil sheen accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#D4A017] to-transparent"
              />
              <div className="mb-3 flex items-center justify-between text-xs uppercase tracking-widest text-neutral-400">
                <span>MOLINOL Product Lineup</span>
                <span className="font-semibold text-[#D4A017]">
                  Automotive &bull; Agri &bull; Industrial
                </span>
              </div>

              <div className="relative flex items-center justify-center rounded-lg bg-gradient-to-b from-[#1f1f1f] via-[#1a1814] to-[#111111] px-2 pt-6 pb-4 sm:px-4 sm:pt-8 sm:pb-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 bottom-3 h-8 rounded-full bg-[#D4A017]/20 blur-xl"
                />
                <Image
                  src={hero.lineupImage}
                  alt="MOLINOL Power 15W40, Super Power 15W40, Lubricant Bucket, Tractor 15W40, Hydraulic Oil and Gear Oil product lineup"
                  width={714}
                  height={232}
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="relative z-10 h-auto w-full object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.75)]"
                />
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-3 text-center text-[11px] sm:text-xs text-neutral-300">
                <div>
                  <span className="block font-bold text-white">Engine Oils</span>
                  <span className="text-neutral-400">15W40 Range</span>
                </div>
                <div className="border-x border-white/10">
                  <span className="block font-bold text-white">Tractor Duty</span>
                  <span className="text-neutral-400">Agri &amp; Pump Sets</span>
                </div>
                <div>
                  <span className="block font-bold text-white">Industrial</span>
                  <span className="text-neutral-400">Hydraulic &amp; Gear</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
