import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { OfferBanner } from "@/components/OfferBanner";
import { ProductCarousel } from "@/components/ProductCarousel";
import { ProductBenefits } from "@/components/ProductBenefits";
import { AboutSection } from "@/components/AboutSection";
import { RewardSection } from "@/components/RewardSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <MotionProvider>
      <div className="flex min-h-screen flex-col bg-white text-[#111111]">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <OfferBanner />
          <ProductCarousel />
          <ProductBenefits />
          <AboutSection />
          <RewardSection />
        </main>
        <Footer />
      </div>
    </MotionProvider>
  );
}
