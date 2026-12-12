"use client";

import { Shield, Fuel, Settings } from "lucide-react";
import { motion } from "framer-motion";
import { SITE_CONFIG, type BenefitItem } from "@/config/siteData";

function EngineOutlineIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-7 w-7"
      aria-hidden="true"
    >
      <path d="M7 4h6" />
      <path d="M10 4v3" />
      <path d="M4 10v6" />
      <path d="M2 13h2" />
      <path d="M4 11h2l2-2h6l2 2h3a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-3l-2 2H8l-2-2H4" />
      <circle cx="11.5" cy="13.5" r="2.2" />
    </svg>
  );
}

function TractorOutlineIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-7 w-7"
      aria-hidden="true"
    >
      <circle cx="7" cy="16.5" r="3.5" />
      <circle cx="18.5" cy="17.5" r="2.2" />
      <path d="M10.5 16.5h5.8" />
      <path d="M5 13V7.5A1.5 1.5 0 0 1 6.5 6h4.8l1.7 4.5H19a2 2 0 0 1 2 2v3" />
      <path d="M16 10.5V7" />
    </svg>
  );
}

function BenefitIcon({ iconKey }: { iconKey: BenefitItem["iconKey"] }) {
  switch (iconKey) {
    case "shield":
      return <Shield className="h-7 w-7" strokeWidth={1.75} aria-hidden="true" />;
    case "engine":
      return <EngineOutlineIcon />;
    case "fuel":
      return <Fuel className="h-7 w-7" strokeWidth={1.75} aria-hidden="true" />;
    case "settings":
      return <Settings className="h-7 w-7" strokeWidth={1.75} aria-hidden="true" />;
    case "tractor":
      return <TractorOutlineIcon />;
  }
}

export function ProductBenefits() {
  const { benefitsSection, benefits } = SITE_CONFIG;

  return (
    <section
      id="benefits"
      aria-labelledby="benefits-heading"
      className="border-y border-neutral-200 bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2
            id="benefits-heading"
            className="font-heading text-3xl font-extrabold tracking-tight text-[#111111] uppercase sm:text-4xl"
          >
            {benefitsSection.heading}
          </h2>
          <p className="mt-2 text-sm text-neutral-500">
            {benefitsSection.note}
          </p>
        </div>

        <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="group flex flex-col items-center rounded-xl border border-neutral-200 bg-[#F7F7F7] px-4 py-6 text-center transition-colors hover:border-[#D4A017] hover:bg-white last:col-span-2 sm:last:col-span-1"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#111111] shadow-xs transition-colors group-hover:border-[#FFEB00] group-hover:bg-[#FFEB00]">
                <BenefitIcon iconKey={benefit.iconKey} />
              </div>
              <h3 className="mt-4 font-heading text-lg font-bold tracking-wide text-[#111111] uppercase">
                {benefit.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                {benefit.subtitle}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
