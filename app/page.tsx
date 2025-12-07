import { BuilderSection } from "@/components/landing/BuilderSection";
import { FooterSection } from "@/components/landing/FooterSection";
import { PricingSection } from "@/components/landing/PricingSection";
import { SolutionsSection } from "@/components/landing/SolutionsSection";
import { WhyNameSection } from "@/components/landing/WhyNameSection";
import { HeroSection } from "@/components/Hero";
import { GithubCorner } from "@/components/GitHubCorner";
import { siteConfig } from "@/lib/site-config";

export default function Home() {
  const githubCornerHref = siteConfig.githubCorner?.href;
  const showGithubCorner = Boolean(siteConfig.githubCorner?.enabled && githubCornerHref);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#040712] text-white">
      {showGithubCorner && githubCornerHref ? (
        <div className="absolute right-0 top-0 z-20">
          <GithubCorner href={githubCornerHref} />
        </div>
      ) : null}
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
