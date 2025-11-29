import { HeroSection } from "@/components/hero";
import { WhySoldar } from "@/components/why";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#0b0f15] via-[#0b1119] to-[#06070d] text-white">
      <main className="relative">
        <HeroSection />
        <WhySoldar />
      </main>
    </div>
  );
}
