import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import { SITE_CONFIG } from "@/config/siteData";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#111111",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.canonicalBaseUrl),
  title: SITE_CONFIG.seo.title,
  description: SITE_CONFIG.seo.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE_CONFIG.seo.title,
    description: SITE_CONFIG.seo.description,
    url: SITE_CONFIG.canonicalBaseUrl,
    siteName: "MOLINOL German Lubricants",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/molinol-poster.webp",
        width: 768,
        height: 1024,
        alt: "MOLINOL German Lubricants product range",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.seo.title,
    description: SITE_CONFIG.seo.description,
    images: ["/images/molinol-poster.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-white text-[#111111] font-sans antialiased overflow-x-hidden selection:bg-[#FFEB00] selection:text-[#111111]">
        {children}
      </body>
    </html>
  );
}
