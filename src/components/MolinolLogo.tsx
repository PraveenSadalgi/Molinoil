import Image from "next/image";
import { SITE_CONFIG } from "@/config/siteData";

interface MolinolLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md";
}

export function MolinolLogo({
  variant = "light",
  size = "md",
}: MolinolLogoProps) {
  const isLightText = variant === "light";
  const emblemSize = size === "sm" ? 36 : 42;

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <Image
        src="/images/molinol-emblem.webp"
        alt="MOLINOL emblem"
        width={emblemSize}
        height={Math.round(emblemSize * 0.85)}
        className="h-auto w-auto shrink-0 rounded-[3px]"
        priority
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading font-extrabold tracking-tight ${
            size === "sm" ? "text-xl" : "text-2xl"
          } ${isLightText ? "text-white" : "text-[#111111]"}`}
        >
          {SITE_CONFIG.brandName}
          <sup className="text-[0.5em] font-sans font-bold ml-0.5 align-super">
            ®
          </sup>
        </span>
        <span
          className={`text-[9px] font-semibold tracking-[0.18em] uppercase mt-0.5 ${
            isLightText ? "text-neutral-300" : "text-neutral-700"
          }`}
        >
          {SITE_CONFIG.brandSubtitle}
        </span>
      </span>
    </span>
  );
}
