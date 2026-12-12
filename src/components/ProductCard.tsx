"use client";

import Image from "next/image";
import type { ProductItem } from "@/config/siteData";

interface ProductCardProps {
  product: ProductItem;
}

export function ProductCard({ product }: ProductCardProps) {
  const accentBarClass =
    product.accentColor === "red"
      ? "bg-[#E30613]"
      : product.accentColor === "blue"
        ? "bg-[#0B5ED7]"
        : product.accentColor === "dark"
          ? "bg-[#111111]"
          : "bg-[#D4A017]";

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-lg">
      {/* Subtle top brand-color indicator bar */}
      <div className={`h-1 w-full ${accentBarClass}`} aria-hidden="true" />

      {/* Product Image Stage */}
      <div className="relative flex h-56 w-full items-center justify-center bg-[#F7F7F7] p-4 sm:h-60">
        {product.isSeparateBrand && (
          <span className="absolute top-3 left-3 z-10 rounded bg-[#111111] px-2 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
            {product.brand} Brand
          </span>
        )}
        {product.viscosity && (
          <span className="absolute top-3 right-3 z-10 rounded border border-neutral-200 bg-white px-2.5 py-0.5 text-xs font-extrabold tracking-wide text-[#111111] shadow-xs">
            {product.viscosity}
          </span>
        )}
        <div className="relative h-full w-full transition-transform duration-300 group-hover:scale-105">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            loading="lazy"
            sizes="(max-width: 640px) 75vw, (max-width: 1024px) 45vw, 25vw"
            className="object-contain p-1 drop-shadow-[0_8px_14px_rgba(0,0,0,0.14)]"
          />
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="text-[11px] font-bold tracking-wider text-[#E30613] uppercase">
              {product.category}
            </span>
            {product.packSize && (
              <span className="rounded bg-neutral-100 px-2 py-0.5 text-[11px] font-semibold text-neutral-700">
                {product.packSize}
              </span>
            )}
          </div>

          <h3 className="mt-1.5 font-heading text-xl font-bold tracking-tight text-[#111111] uppercase leading-snug">
            {product.name}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            {product.description}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-3 text-xs font-medium text-neutral-500">
          <span>
            {product.isSeparateBrand
              ? `Separately branded (${product.brand})`
              : "MOLINOL Range"}
          </span>
          {product.viscosity && (
            <span className="font-semibold text-[#111111]">
              Grade: {product.viscosity}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
