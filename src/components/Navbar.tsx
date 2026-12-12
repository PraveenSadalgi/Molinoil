"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG } from "@/config/siteData";
import { MolinolLogo } from "./MolinolLogo";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? "bg-[#111111]/95 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/20"
          : "bg-[#111111] border-b border-white/10"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#home"
          aria-label="MOLINOL German Lubricants Home"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFEB00] rounded"
        >
          <MolinolLogo variant="light" size="md" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {SITE_CONFIG.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-neutral-200 transition-colors hover:text-[#FFEB00] focus:outline-none focus-visible:text-[#FFEB00]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          <a
            href="#products"
            className="inline-flex items-center gap-1.5 rounded bg-[#FFEB00] px-4 py-2.5 text-sm font-bold text-[#111111] transition-all hover:bg-[#ffe100] hover:shadow-md hover:shadow-[#FFEB00]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Explore Products</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded border border-white/15 text-white transition-colors hover:border-[#FFEB00] hover:text-[#FFEB00] md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden border-t border-white/10 bg-[#111111] md:hidden"
          >
            <div className="flex flex-col space-y-1 px-4 py-4">
              {SITE_CONFIG.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="flex min-h-[44px] items-center rounded px-3 text-base font-medium text-neutral-100 transition-colors hover:bg-white/5 hover:text-[#FFEB00]"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2">
                <a
                  href="#products"
                  onClick={handleLinkClick}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded bg-[#FFEB00] px-4 py-2.5 text-sm font-bold text-[#111111] transition-colors hover:bg-[#ffe100]"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
