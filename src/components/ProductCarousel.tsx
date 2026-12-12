"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { SITE_CONFIG } from "@/config/siteData";
import { ProductCard } from "./ProductCard";

export function ProductCarousel() {
  const prefersReducedMotion = useReducedMotion();
  const [userPaused, setUserPaused] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      dragFree: true,
      containScroll: false,
    },
    [
      AutoScroll({
        speed: 1.05,
        direction: "forward",
        startDelay: 400,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
        playOnInit: true,
      }),
    ]
  );

  // Duplicate product list once for seamless infinite looping across 4-col desktops
  const carouselItems = [
    ...SITE_CONFIG.products.map((p) => ({ ...p, trackKey: `${p.id}-a` })),
    ...SITE_CONFIG.products.map((p) => ({ ...p, trackKey: `${p.id}-b` })),
  ];

  useEffect(() => {
    if (!emblaApi) return;
    const autoScroll = emblaApi.plugins()?.autoScroll;
    if (!autoScroll) return;

    const onPlay = () => setIsAutoPlaying(true);
    const onStop = () => setIsAutoPlaying(false);

    const onPointerUp = () => {
      if (userPaused || prefersReducedMotion) return;
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = setTimeout(() => {
        if (!autoScroll.isPlaying()) {
          autoScroll.play();
        }
      }, 1400);
    };

    emblaApi.on("autoScroll:play", onPlay);
    emblaApi.on("autoScroll:stop", onStop);
    emblaApi.on("pointerUp", onPointerUp);

    if (prefersReducedMotion && autoScroll.isPlaying()) {
      autoScroll.stop();
    }

    return () => {
      emblaApi.off("autoScroll:play", onPlay);
      emblaApi.off("autoScroll:stop", onStop);
      emblaApi.off("pointerUp", onPointerUp);
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, [emblaApi, userPaused, prefersReducedMotion]);

  const scheduleResumeIfAllowed = useCallback(() => {
    if (userPaused || prefersReducedMotion || !emblaApi) return;
    const autoScroll = emblaApi.plugins()?.autoScroll;
    if (!autoScroll) return;
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      if (!autoScroll.isPlaying()) {
        autoScroll.play();
      }
    }, 1800);
  }, [emblaApi, userPaused, prefersReducedMotion]);

  const handlePrev = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollPrev();
    scheduleResumeIfAllowed();
  }, [emblaApi, scheduleResumeIfAllowed]);

  const handleNext = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollNext();
    scheduleResumeIfAllowed();
  }, [emblaApi, scheduleResumeIfAllowed]);

  const toggleAutoScroll = useCallback(() => {
    if (!emblaApi) return;
    const autoScroll = emblaApi.plugins()?.autoScroll;
    if (!autoScroll) return;

    if (autoScroll.isPlaying()) {
      autoScroll.stop();
      setUserPaused(true);
      setIsAutoPlaying(false);
    } else {
      setUserPaused(false);
      autoScroll.play();
      setIsAutoPlaying(true);
    }
  }, [emblaApi]);

  const { productsSection } = SITE_CONFIG;

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="bg-[#F7F7F7] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl"
          >
            <p className="text-xs font-bold tracking-[0.22em] text-[#E30613] uppercase">
              {productsSection.label}
            </p>
            <h2
              id="products-heading"
              className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#111111] uppercase sm:text-4xl lg:text-5xl"
            >
              {productsSection.heading}
            </h2>
            <p className="mt-3 text-base text-neutral-600 sm:text-lg">
              {productsSection.description}
            </p>
          </motion.div>

          {/* Accessible Carousel Controls */}
          <div
            className="flex items-center gap-2.5 self-start md:self-auto"
            role="group"
            aria-label="Product carousel controls"
          >
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous product"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 bg-white text-[#111111] shadow-xs transition-colors hover:border-[#111111] hover:bg-[#FFEB00] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={toggleAutoScroll}
              aria-pressed={!isAutoPlaying}
              aria-label={
                isAutoPlaying
                  ? "Pause automatic product scrolling"
                  : "Resume automatic product scrolling"
              }
              className="inline-flex h-11 items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-4 text-xs font-bold tracking-wider text-[#111111] uppercase shadow-xs transition-colors hover:border-[#111111] hover:bg-[#FFEB00] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            >
              {isAutoPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Play</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next product"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 bg-white text-[#111111] shadow-xs transition-colors hover:border-[#111111] hover:bg-[#FFEB00] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-bleed continuous carousel track */}
      <div className="relative mt-9 sm:mt-11">
        <div
          ref={emblaRef}
          className="overflow-hidden cursor-grab active:cursor-grabbing"
          aria-roledescription="carousel"
          aria-label="MOLINOL and Motoforce lubricant product lineup"
        >
          <div className="flex select-none">
            {carouselItems.map((item) => (
              <div
                key={item.trackKey}
                className="min-w-0 shrink-0 grow-0 basis-[76%] pl-4 sm:basis-1/2 md:basis-1/3 lg:basis-1/4 lg:pl-6"
              >
                <ProductCard product={item} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
