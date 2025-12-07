import { BuilderSection } from "@/components/landing/BuilderSection";
import { FooterSection } from "@/components/landing/FooterSection";
import { PricingSection } from "@/components/landing/PricingSection";
import { SolutionsSection } from "@/components/landing/SolutionsSection";
import { WhyNameSection } from "@/components/landing/WhyNameSection";
import { HeroSection } from "@/components/Hero";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#040712] text-white">
      <main className="relative">
        <HeroSection />
        <WhyNameSection />
        <SolutionsSection />
        <BuilderSection />
        <PricingSection />
        <FooterSection />
      </main>
    </div>
  );
}
