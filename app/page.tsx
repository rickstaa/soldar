import { BuilderSection } from "@/components/landing/builder-section";
import { FooterSection } from "@/components/landing/footer-section";
import { PricingSection } from "@/components/landing/pricing-section";
import { SolutionsSection } from "@/components/landing/solutions-section";
import { WhyNameSection } from "@/components/landing/why-name-section";
import { HeroSection } from "@/components/hero";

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
