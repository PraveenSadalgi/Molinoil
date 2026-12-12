import { ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/config/siteData";
import { MolinolLogo } from "./MolinolLogo";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#0B0B0B] text-neutral-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#home" aria-label="MOLINOL German Lubricants">
              <MolinolLogo variant="light" size="md" />
            </a>
            <p className="mt-3 text-sm font-medium text-neutral-400">
              German Lubricants
            </p>
            <p className="mt-4 font-heading text-lg font-bold tracking-wide text-white">
              <span className="text-[#FFEB00]">MOLINOL</span>{" "}
              <span className="italic font-semibold text-neutral-200">
                makes it possible.
              </span>
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-base font-bold tracking-wider text-white uppercase">
              Quick Links
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {SITE_CONFIG.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#FFEB00]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="font-heading text-base font-bold tracking-wider text-white uppercase">
              Product Categories
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-neutral-400">
              {SITE_CONFIG.footer.categories.map((category) => (
                <li key={category}>
                  <a
                    href="#products"
                    className="transition-colors hover:text-[#FFEB00]"
                  >
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Website */}
          <div>
            <h3 className="font-heading text-base font-bold tracking-wider text-white uppercase">
              Official Website
            </h3>
            <p className="mt-3 text-sm text-neutral-400">
              For official MOLINOL brand information, visit:
            </p>
            <a
              href={SITE_CONFIG.officialWebsiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-[#FFEB00] transition-colors hover:text-white"
            >
              <span>{SITE_CONFIG.officialWebsiteDisplay}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-neutral-500 sm:flex-row">
          <p>
            &copy; {currentYear} {SITE_CONFIG.brandName} &ndash; German
            Lubricants. All rights reserved.
          </p>
          <p>Promotional showcase &bull; Store offer subject to campaign terms.</p>
        </div>
      </div>
    </footer>
  );
}
