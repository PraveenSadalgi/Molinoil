export interface ProductItem {
  id: string;
  name: string;
  brand: string;
  isSeparateBrand?: boolean;
  viscosity?: string;
  packSize?: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  accentColor: "gold" | "red" | "blue" | "dark";
}

export interface BenefitItem {
  id: string;
  title: string;
  subtitle: string;
  iconKey: "shield" | "engine" | "fuel" | "settings" | "tractor";
}

export const SITE_CONFIG = {
  brandName: "MOLINOL",
  brandSubtitle: "GERMAN LUBRICANTS",
  tagline: "MOLINOL makes it possible.",
  officialWebsiteUrl: "https://www.molinol.de",
  officialWebsiteDisplay: "www.molinol.de",
  canonicalBaseUrl:
    process.env.NEXT_PUBLIC_SITE_URL || "https://molinol-lubricants.vercel.app",
  seo: {
    title: "MOLINOL German Lubricants | Premium Engine Oils & Lubricants",
    description:
      "Explore MOLINOL's range of engine oils, tractor lubricants, hydraulic oils and gear oils. Discover exciting customer rewards of up to ₹200 on eligible products.",
  },
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "Our Products", href: "#products" },
    { label: "About Us", href: "#about" },
    { label: "Special Offer", href: "#offer" },
  ],
  hero: {
    label: "PREMIUM GERMAN LUBRICANTS",
    headingLine1: "Power Your Engine.",
    headingLine2: "Drive with Confidence.",
    description:
      "Discover the MOLINOL range of lubricants designed to support engine protection, reliable performance and smooth operation across automotive, agricultural and industrial applications.",
    primaryCta: {
      label: "Explore Our Products",
      href: "#products",
    },
    secondaryCta: {
      label: "Discover Special Offer",
      href: "#offer",
    },
    promoHighlight: "Get a Chance to Win Up to ₹200!",
    lineupImage: "/images/molinol-lineup.webp",
    posterImage: "/images/molinol-poster.webp",
  },
  offerBanner: {
    eyebrow: "BUY. DISCOVER. WIN.",
    message: "Get a chance to win up to ₹200 on eligible products!",
    ctaLabel: "Know More",
    ctaHref: "#offer",
  },
  productsSection: {
    label: "ENGINEERED FOR PERFORMANCE",
    heading: "Our Range of Products",
    description:
      "Discover lubricant solutions for engines, tractors, agricultural equipment and industrial machinery.",
  },
  products: [
    {
      id: "molinol-power-15w40",
      name: "MOLINOL Power 15W40",
      brand: "MOLINOL",
      viscosity: "15W40",
      category: "Automotive Engine Oil",
      description:
        "Engine lubricant designed to support reliable performance and engine protection.",
      image: "/images/product-power-15w40.webp",
      imageAlt: "MOLINOL Power 15W40 gold container",
      accentColor: "gold",
    },
    {
      id: "molinol-super-power-15w40",
      name: "MOLINOL Super Power 15W40",
      brand: "MOLINOL",
      viscosity: "15W40",
      category: "Heavy-Duty Engine Oil",
      description: "Engine lubricant for demanding operating conditions.",
      image: "/images/product-super-power-15w40.webp",
      imageAlt: "MOLINOL Super Power 15W40 red container",
      accentColor: "red",
    },
    {
      id: "molinol-tractor-15w40",
      name: "MOLINOL Tractor 15W40",
      brand: "MOLINOL",
      viscosity: "15W40",
      category: "Agricultural Lubricants",
      description:
        "Lubricant designed for tractor engines and agricultural applications.",
      image: "/images/product-tractor-15w40.webp",
      imageAlt: "MOLINOL Tractor 15W40 blue container",
      accentColor: "blue",
    },
    {
      id: "molinol-hydraulic-oil",
      name: "MOLINOL Hydraulic Oil",
      brand: "MOLINOL",
      category: "Industrial & Hydraulic",
      description:
        "Lubricant designed for hydraulic systems and smooth equipment operation.",
      image: "/images/product-hydraulic-oil.webp",
      imageAlt: "MOLINOL Hydraulic Oil gold container",
      accentColor: "dark",
    },
    {
      id: "molinol-gear-oil",
      name: "MOLINOL Gear Oil",
      brand: "MOLINOL",
      category: "Transmission & Gear",
      description:
        "Lubricant designed to support gear protection and efficient transmission operation.",
      image: "/images/product-gear-oil.webp",
      imageAlt: "MOLINOL Gear Oil blue bottle",
      accentColor: "blue",
    },
    {
      id: "molinol-lubricant-bucket",
      name: "MOLINOL Lubricant Bucket",
      brand: "MOLINOL",
      category: "Bulk Packaging",
      description: "Bulk lubricant packaging for larger-volume requirements.",
      image: "/images/product-bucket.webp",
      imageAlt: "MOLINOL German Lubricants red bucket",
      accentColor: "red",
    },
    {
      id: "motoforce-marshal-pump-set-oil",
      name: "Motoforce Marshal Pump Set Oil",
      brand: "Motoforce",
      isSeparateBrand: true,
      viscosity: "SAE 20W40",
      packSize: "3.5 Litres",
      category: "Agricultural Pump Set Oil",
      description: "Designed for agricultural diesel pump sets.",
      image: "/images/product-motoforce-pump-oil.webp",
      imageAlt:
        "Motoforce Marshal Pump Set Oil SAE 20W40 3.5 Litres blue container",
      accentColor: "blue",
    },
  ] satisfies ProductItem[],
  benefitsSection: {
    heading: "Performance You Can Depend On",
    note: "Intended product benefits across supported engine and machinery applications.",
  },
  benefits: [
    {
      id: "longer-engine-life",
      title: "Longer Engine Life",
      subtitle: "Formulated to support wear protection",
      iconKey: "shield",
    },
    {
      id: "superior-performance",
      title: "Superior Performance",
      subtitle: "Built to support dependable output",
      iconKey: "engine",
    },
    {
      id: "better-fuel-efficiency",
      title: "Better Fuel Efficiency",
      subtitle: "Designed to support smooth energy transfer",
      iconKey: "fuel",
    },
    {
      id: "smooth-operation",
      title: "Smooth Operation",
      subtitle: "Supports clean, consistent running",
      iconKey: "settings",
    },
    {
      id: "tractor-applications",
      title: "Tractor Applications",
      subtitle: "Tailored for farm & tractor duty",
      iconKey: "tractor",
    },
  ] satisfies BenefitItem[],
  aboutSection: {
    label: "ABOUT THE BRAND",
    headingLine1: "Built for Performance.",
    headingLine2: "Driven by Quality.",
    paragraphs: [
      "MOLINOL offers a range of lubricant solutions for automotive, agricultural and industrial applications. From engine oils and tractor lubricants to hydraulic and gear oils, its product range is designed to support reliable machinery performance, protection and smooth operation.",
      "With a focus on quality and performance, MOLINOL aims to meet the lubrication requirements of vehicles, agricultural equipment and industrial machinery.",
    ],
    highlights: [
      "Automotive Lubricants",
      "Agricultural Lubricants",
      "Industrial Lubricants",
    ],
    facilityImage: "/images/molinol-facility.webp",
    facilityAlt:
      "Modern industrial lubricant blending and storage facility with stainless steel tanks",
    exhibitionImage: "/images/molinol-exhibition.webp",
    exhibitionAlt:
      "MOLINOL Premium German Lubricants exhibition booth showcasing the product lineup",
  },
  rewardSection: {
    label: "SPECIAL CUSTOMER OFFER",
    heading: "Your Purchase Could Win You",
    amount: "₹200",
    supportingHeading: "Get a Chance to Win Up to ₹200!",
    description:
      "Purchase eligible products and discover your chance to win rewards of up to ₹200. Visit your nearest participating store to learn more about the offer and how to participate.",
    ctaLabel: "Visit the Store & Know More",
    disclaimer:
      "Terms and conditions apply. Offer eligibility and reward availability are subject to the applicable promotional campaign.",
    storeVisitNote:
      "Ask your nearest participating retail store about eligible lubricant packs and current promotional campaign details when purchasing in-store.",
  },
  footer: {
    categories: [
      "Automotive Lubricants",
      "Agricultural Lubricants",
      "Hydraulic & Gear Oils",
      "Bulk Packaging",
    ],
  },
};
