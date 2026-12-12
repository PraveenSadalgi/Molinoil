"use client";

import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/config/siteData";

export function AboutSection() {
  const { aboutSection } = SITE_CONFIG;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Visual Column: Industrial Facility + Exhibition Showcase */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
              <div className="relative overflow-hidden rounded-xl border border-neutral-200 bg-[#111111] shadow-md sm:col-span-12">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={aboutSection.facilityImage}
                    alt={aboutSection.facilityAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="border-t border-white/10 bg-[#111111] px-4 py-2.5 text-xs font-medium tracking-wider text-neutral-300 uppercase">
                  Industrial Blending &amp; Production Infrastructure
                </div>
              </div>

              <div className="relative overflow-hidden rounded-xl border border-neutral-200 bg-[#F7F7F7] shadow-sm sm:col-span-12">
                <div className="grid grid-cols-1 items-center sm:grid-cols-12">
                  <div className="relative aspect-[4/3] w-full sm:col-span-5">
                    <Image
                      src={aboutSection.exhibitionImage}
                      alt={aboutSection.exhibitionAlt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, 25vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="p-4 sm:col-span-7 sm:p-5">
                    <span className="inline-block rounded bg-[#FFEB00] px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-[#111111] uppercase">
                      Brand Showcase
                    </span>
                    <h3 className="mt-2 font-heading text-xl font-bold text-[#111111] uppercase">
                      MOLINOL Exhibition Presence
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 sm:text-sm">
                      Showcasing MOLINOL&apos;s multi-grade lubricant lineup for
                      automotive, agricultural and heavy-duty machinery
                      applications.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Brand Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-bold tracking-[0.22em] text-[#E30613] uppercase">
              {aboutSection.label}
            </p>
            <h2
              id="about-heading"
              className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#111111] uppercase sm:text-4xl lg:text-5xl leading-[1.05]"
            >
              {aboutSection.headingLine1}
              <span className="block text-[#D4A017]">
                {aboutSection.headingLine2}
              </span>
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-neutral-600">
              {aboutSection.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {aboutSection.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-lg border border-neutral-200 bg-[#F7F7F7] px-3.5 py-3"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#E30613]"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-bold tracking-wide text-[#111111] uppercase">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-7 border-t border-neutral-200 pt-5 flex flex-wrap items-center justify-between gap-4">
              <span className="font-heading text-xl font-bold tracking-wide text-[#111111]">
                <span className="text-[#E30613]">MOLINOL</span>{" "}
                <span className="italic font-semibold">makes it possible.</span>
              </span>
              <a
                href="#products"
                className="text-sm font-bold text-[#111111] underline decoration-[#FFEB00] decoration-2 underline-offset-4 transition-colors hover:text-[#E30613]"
              >
                View Product Lineup
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
