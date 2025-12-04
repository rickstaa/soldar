"use client";

import { useEffect, useMemo, useState } from "react";
import type React from "react";

import { HeroSection } from "@/components/hero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { listedSolutions, solutionsRegistry } from "@/data/solutions";
import { Card, CardTitle } from "@/components/ui/shad-card";
import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";

type FeatureItem = {
  title: string;
  description: string;
};

const featureRows: FeatureItem[] = [
  {
    title: "Real-time media native",
    description: "Low-latency infrastructure built for streams, frames, and waveforms—not generic tensors.",
  },
  {
    title: "Blocks, not black boxes",
    description: "Swap and chain AI media blocks with transparent inputs, outputs, and controls.",
  },
  {
    title: "Autoscaling by default",
    description: "Scales with stream volume automatically—no manual provisioning or warmups.",
  },
  {
    title: "Decentralized & resilient",
    description: "Runs on a distributed GPU network to stay performant and fault-tolerant.",
  },
];

const pricingMultipliers: Record<string, number> = {
  transcription: 1,
  "video-understanding": 2,
  "video-augmentation": 3,
  "audio-enhancement": 1,
  "llm-sidecar": 0.5,
};

const BASE_RATE = 0.08; // placeholder rate per 1,000 stream-seconds

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#040712] text-white">
      <main className="relative">
        <HeroSection />

        <WhySoldarSection />
        <SolutionsSection />
        <BuilderSection />
        <PricingSection />
        <FooterSection />
      </main>
    </div>
  );
}

function WhySoldarSection() {
  const features = featureRows.map((f, idx) => ({ ...f, id: `item-${idx}` }));
  const [openItem, setOpenItem] = useState<string | null>(features[0]?.id ?? null);

  return (
    <section
      id="why-livepeer"
      className="relative bg-gradient-to-b from-[#050816] via-[#050816] to-[#020617] py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0a0f1c]/95 shadow-[0_40px_140px_-80px_rgba(0,0,0,1)] ring-1 ring-white/5">
          <div className="pointer-events-none absolute inset-x-6 top-6 h-32 rounded-full bg-[radial-gradient(circle_at_left,rgba(125,211,252,0.12),transparent_55%)] blur-sm" />
          <div className="flex flex-col gap-12 px-6 py-12 sm:px-10 lg:flex-row lg:items-start lg:py-16">
            <div className="relative space-y-5 lg:w-[38%]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-sky-400/80">Why Soldar</p>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl lg:text-[2.6rem]">
                Infra designed for real-time AI media.
              </h2>
              <p className="max-w-md text-base text-slate-200/90 sm:text-lg">
                Built for live video and audio, not generic batch jobs.
              </p>
            </div>

            <div className="lg:w-[62%]">
              <div className="overflow-hidden rounded-3xl border border-white/8 bg-white/[0.03] shadow-[0_30px_80px_-50px_rgba(0,0,0,1)] divide-y divide-white/5">
                {features.map((feature) => {
                  const isOpen = openItem === feature.id;
                  return (
                    <div key={feature.id} className="group">
                      <button
                        type="button"
                        onClick={() => setOpenItem(isOpen ? null : feature.id)}
                        className="flex w-full items-center justify-between gap-3 px-5 py-5 text-left transition-all duration-200 hover:-translate-y-[1px] hover:bg-white/[0.05] sm:px-6 sm:py-6"
                        aria-expanded={isOpen}
                      >
                        <div className="flex flex-1 flex-col gap-1.5">
                          <h3 className="text-base font-semibold text-white sm:text-lg">{feature.title}</h3>
                        </div>
                        <span
                          className={cn(
                            "hidden h-1 w-12 rounded-full bg-sky-400/30 transition sm:inline-flex",
                            isOpen && "bg-sky-400/80",
                          )}
                        />
                      </button>
                      <div
                        className={cn(
                          "overflow-hidden transition-[max-height] duration-200",
                          isOpen ? "max-h-32" : "max-h-0",
                        )}
                      >
                        <div className="px-5 pb-6 pt-0 text-sm text-slate-300 sm:px-6">
                          {feature.description}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SolutionsSection() {
  const homepageSolutions = useMemo(() => solutionsRegistry, []);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const visibleIndexes = useMemo(() => {
    if (homepageSolutions.length === 0) return [];
    const visibleCount = Math.min(3, homepageSolutions.length);
    return Array.from({ length: visibleCount }, (_, offset) => (currentIndex + offset) % homepageSolutions.length);
  }, [currentIndex, homepageSolutions.length]);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % homepageSolutions.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + homepageSolutions.length) % homepageSolutions.length);
  };

  useEffect(() => {
    const id = setInterval(() => {
      if (homepageSolutions.length > 1) {
        setCurrentIndex((prev) => (prev + 1) % homepageSolutions.length);
      }
    }, 6000);
    return () => clearInterval(id);
  }, [homepageSolutions.length]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX == null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX;
    const threshold = 40;

    if (Math.abs(deltaX) > threshold) {
      if (deltaX < 0) {
        next();
      } else {
        prev();
      }
    }

    setTouchStartX(null);
  };

  return (
    <section
      id="solutions"
      className="relative bg-[#E8ECF3] py-24"
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">Solutions</p>
          <h2 className="mt-2 text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl">
            Ready-to-use media solutions
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
            Call them directly over API or plug them into multi-step flows in the builder.
          </p>
        </div>
        <Button
          variant="secondary"
          size="sm"
          className="rounded-full border border-slate-200 bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-[0_12px_30px_-18px_rgba(15,23,42,0.6)] transition hover:-translate-y-[1px] hover:bg-slate-800"
          asChild
        >
          <a href="/dashboard/solutions">View all solutions</a>
        </Button>
      </div>

      <div className="relative mt-8 flex items-center justify-center gap-2 mx-auto max-w-7xl">
        <Button
          variant="ghost"
          size="icon"
          className="hidden h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 bg-white/90 text-slate-700 shadow-sm transition hover:-translate-y-[1px] hover:bg-white sm:inline-flex"
          onClick={prev}
          aria-label="Previous solution"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>

        {homepageSolutions.length > 0 && (
          <div
            className="flex w-full flex-col items-center gap-6 px-2 md:flex-row md:justify-center md:gap-8 md:px-4"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {visibleIndexes.map((idx, position) => (
              <a
                key={`${idx}-${position}`}
                href={`/dashboard/solutions?highlight=${homepageSolutions[idx].id}`}
                className={cn(
                  "relative block overflow-hidden rounded-lg border border-white/10 bg-[#050811]/98 shadow-[0_18px_45px_rgba(15,23,42,0.55)] transition-transform duration-200 hover:-translate-y-[6px] hover:shadow-[0_22px_54px_-36px_rgba(15,23,42,0.62)]",
                  "relative w-full max-w-[460px] md:min-w-[260px] lg:min-w-[300px]",
                  position === 1 ? "hidden sm:block" : "",
                  position === 2 ? "hidden lg:block" : "",
                  "h-[200px] sm:h-[220px] md:h-[240px]",
                )}
              >
                <div className="relative h-full w-full">
                  <div
                    className="absolute inset-0"
                    style={{ backgroundImage: `url(${homepageSolutions[idx].image})`, backgroundSize: "cover", backgroundPosition: "center" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
                </div>

                <div className="absolute inset-0 flex h-full flex-col justify-between p-5 sm:p-8">
                  <div className="flex flex-wrap gap-2 text-[11px] uppercase tracking-wide text-slate-100">
                    <span className="rounded-full bg-white/15 px-2 py-0.5 backdrop-blur-sm">
                      {homepageSolutions[idx].type.replace(/-/g, " ")}
                    </span>
                    {homepageSolutions[idx].group && (
                      <span className="rounded-full bg-white/15 px-2 py-0.5 backdrop-blur-sm">
                        {homepageSolutions[idx].group}
                      </span>
                    )}
                    <span className="rounded-full border border-amber-200/50 bg-amber-400/20 px-2 py-0.5 text-amber-50 backdrop-blur-sm">
                      {homepageSolutions[idx].partner ?? "Cloud"}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="max-w-[90%] text-xl font-semibold leading-tight text-white sm:text-2xl">
                      {homepageSolutions[idx].title}
                    </h3>
                    <p className="max-w-[90%] text-sm text-slate-200 sm:text-base">
                      {homepageSolutions[idx].description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 text-xs text-slate-300 sm:text-sm">
                    <span className="max-w-[70%] truncate rounded-md bg-white/10 px-2 py-1 font-mono text-[11px] text-slate-100 backdrop-blur-sm sm:text-xs">
                      {homepageSolutions[idx].endpoint}
                    </span>
                    <span className="font-medium text-sky-200">View</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}

        <Button
          variant="ghost"
          size="icon"
          className="hidden h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 bg-white/90 text-slate-700 shadow-sm transition hover:-translate-y-[1px] hover:bg-white sm:inline-flex"
          onClick={next}
          aria-label="Next solution"
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>

      {homepageSolutions.length > 0 && (
        <div className="mt-4 flex items-center justify-center gap-2">
          {homepageSolutions.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              className={cn("h-1.5 rounded-full transition-all", currentIndex === idx ? "w-5 bg-slate-900" : "w-2 bg-slate-400/40")}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function BuilderSection() {
  return (
    <section id="builder" className="relative border-t border-white/5 bg-[#03040a] py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="flex flex-col gap-12 lg:flex-row lg:items-center">
          <div className="space-y-4 lg:w-1/2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-sky-400/80">The Builder</p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">Build real-time pipelines in minutes</h2>
            <p className="text-base text-slate-200/90">
              Visually solder blocks into flows that handle ingest, understanding, enhancement, and delivery.
            </p>
            <ul className="space-y-2 text-sm text-slate-200/90">
              <li>• Drag-and-drop real-time and async blocks.</li>
              <li>• Inspect intermediate frames, waveforms, and tokens.</li>
              <li>• Mix live processing with batch summaries and prompts.</li>
              <li>• Deploy flows that auto-scale with your traffic.</li>
            </ul>
            <Button className="mt-4 bg-sky-500 text-white hover:bg-sky-400">Try the builder</Button>
          </div>

          <div className="relative lg:w-1/2">
            <div className="pointer-events-none absolute -inset-x-10 -top-8 h-64 bg-[radial-gradient(circle_at_center,rgba(79,70,229,0.14),transparent_60%)] blur-3xl" />
            <div className="relative rounded-2xl border border-white/10 bg-white/[0.02] p-5 shadow-xl shadow-black/40">
              <div className="grid gap-3">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-emerald-400" />
                  <p className="text-xs uppercase tracking-wide text-slate-300">Flow preview</p>
                </div>
                <div className="space-y-3 rounded-xl border border-white/10 bg-[#0f1420] p-4">
                  <BlockCard label="Ingest" detail="RTMP / WebRTC" />
                  <Connector />
                  <BlockCard label="Video understanding" detail="Embeddings + shots" accent="sky" />
                  <Connector />
                  <BlockCard label="Audio transcription" detail="Diarization + language ID" accent="violet" />
                  <Connector />
                  <BlockCard label="LLM async" detail="Summaries + prompts" accent="amber" />
                  <Connector />
                  <BlockCard label="Delivery" detail="Webhooks + storage" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BlockCard({ label, detail, accent = "slate" }: { label: string; detail: string; accent?: "sky" | "violet" | "amber" | "slate" }) {
  const accentColor =
    accent === "sky"
      ? "text-sky-200"
      : accent === "violet"
        ? "text-violet-200"
        : accent === "amber"
          ? "text-amber-200"
          : "text-slate-200";

  const dotColor =
    accent === "sky"
      ? "bg-sky-400"
      : accent === "violet"
        ? "bg-violet-400"
        : accent === "amber"
          ? "bg-amber-400"
          : "bg-slate-400";

  return (
    <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 shadow-inner shadow-black/10">
      <div className="flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full ${dotColor}`} />
        <p className="text-sm font-semibold text-white">{label}</p>
      </div>
      <p className={`mt-1 text-xs ${accentColor}`}>{detail}</p>
    </div>
  );
}

function Connector() {
  return <div className="mx-4 h-4 border-l border-dashed border-white/20" />;
}

function PricingSection() {
  return (
    <section id="pricing" className="relative border-t border-white/5 bg-[#040712] py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] p-8 shadow-[0_40px_140px_-90px_rgba(0,0,0,1)] ring-1 ring-white/10 sm:p-10">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">Pay only for what you stream</h2>
            <p className="mt-2 text-base text-slate-200/90">
              Pricing is based on stream-seconds and the complexity of the blocks you use.
            </p>
          </div>

          <div className="space-y-8">
            <PricingEstimatorWidget />
          </div>
        </div>
      </div>
    </section>
  );
}

function PricingEstimatorWidget() {
  const pricingOptions = useMemo(
    () =>
      listedSolutions.map((s) => ({
        id: s.id,
        label: s.title,
        multiplier: pricingMultipliers[s.id] ?? 1,
      })),
    []
  );

  const [solution, setSolution] = useState(pricingOptions[0]?.id ?? "");
  const [streams, setStreams] = useState(10);
  const [hoursPerDay, setHoursPerDay] = useState(4);

  const estimate = useMemo(() => {
    const monthlySeconds = streams * hoursPerDay * 3600 * 30;
    const usageDisplay = monthlySeconds.toLocaleString();
    const selectedMultiplier =
      pricingOptions.find((opt) => opt.id === solution)?.multiplier ?? 1;
    const cost = (monthlySeconds / 1000) * BASE_RATE * selectedMultiplier;
    const costDisplay = cost.toFixed(2);
    return { usageDisplay, costDisplay };
  }, [hoursPerDay, pricingOptions, solution, streams]);

  return (
    <div className="mx-auto max-w-xl space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 shadow-lg shadow-black/30">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-wide text-slate-400">Example pricing</p>
        <p className="text-sm text-slate-200">
          Base rate: <span className="font-mono">${BASE_RATE.toFixed(2)}</span> per 1,000 stream-seconds.
        </p>
      </div>

      <div className="grid gap-4">
        <div className="space-y-1">
          <label className="text-xs uppercase tracking-wide text-slate-400">Solution</label>
          <select
            value={solution}
            onChange={(e) => setSolution(e.target.value)}
            className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white shadow-inner shadow-black/10 focus:outline-none focus:ring-2 focus:ring-sky-400/70"
          >
            {pricingOptions.map((opt) => (
              <option key={opt.id} value={opt.id} className="bg-[#0b0f15] text-white">
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1">
            <label className="text-xs uppercase tracking-wide text-slate-400">Number of streams</label>
            <Input
              type="number"
              min={1}
              value={streams}
              onChange={(e) => setStreams(Number(e.target.value))}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs uppercase tracking-wide text-slate-400">Hours per day</label>
            <Input
              type="number"
              min={0}
              max={24}
              value={hoursPerDay}
              onChange={(e) => setHoursPerDay(Number(e.target.value))}
            />
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-white/10 bg-white/5 p-4">
        <p className="text-sm text-slate-200">
          Estimated monthly usage: <span className="font-mono text-white">{estimate.usageDisplay}</span> stream-seconds
        </p>
        <p className="mt-1 text-sm text-slate-200">
          Estimated monthly cost:{" "}
          <span className="font-mono text-white">
            ${estimate.costDisplay}
          </span>
        </p>
        <p className="mt-2 text-xs text-slate-400">These numbers are illustrative. Contact us for production pricing.</p>
      </div>
    </div>
  );
}

function FooterSection() {
  return (
    <footer className="relative overflow-hidden border-t border-white/8 bg-[#060914]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:justify-between">
          <div className="space-y-3 lg:max-w-sm">
            <Logo />
            <p className="text-sm text-slate-400 max-w-sm">
              Real-time media infrastructure: ready-to-use blocks for video, audio, and async AI.
            </p>
            <div className="flex items-center gap-3 text-slate-300">
              <a
                aria-label="X"
                href="https://twitter.com"
                className="rounded-full border border-white/12 bg-white/5 p-2 transition hover:border-sky-300/50 hover:bg-sky-500/10"
              >
                <FaXTwitter className="h-4 w-4" />
              </a>
              <a
                aria-label="GitHub"
                href="https://github.com"
                className="rounded-full border border-white/12 bg-white/5 p-2 transition hover:border-sky-300/50 hover:bg-sky-500/10"
              >
                <FaGithub className="h-4 w-4" />
              </a>
              <a
                aria-label="LinkedIn"
                href="https://linkedin.com"
                className="rounded-full border border-white/12 bg-white/5 p-2 transition hover:border-sky-300/50 hover:bg-sky-500/10"
              >
                <FaLinkedinIn className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="grid flex-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Product</p>
              <div className="space-y-1 text-sm text-slate-300">
                <a href="#solutions" className="block text-slate-300 transition hover:text-white">
                  Solutions
                </a>
                <a href="#builder" className="block text-slate-300 transition hover:text-white">
                  Builder
                </a>
                <a href="#pricing" className="block text-slate-300 transition hover:text-white">
                  Pricing
                </a>
                <a href="/docs" className="block text-slate-300 transition hover:text-white">
                  Docs
                </a>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Company</p>
              <div className="space-y-1 text-sm text-slate-300">
                <a href="/about" className="block text-slate-300 transition hover:text-white">
                  About
                </a>
                <a href="/blog" className="block text-slate-300 transition hover:text-white">
                  Blog
                </a>
                <a href="/careers" className="block text-slate-300 transition hover:text-white">
                  Careers
                </a>
                <a href="/contact" className="block text-slate-300 transition hover:text-white">
                  Contact
                </a>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Legal</p>
              <div className="space-y-1 text-sm text-slate-300">
                <a href="/terms" className="block text-slate-300 transition hover:text-white">
                  Terms
                </a>
                <a href="/privacy" className="block text-slate-300 transition hover:text-white">
                  Privacy
                </a>
                <a href="/security" className="block text-slate-300 transition hover:text-white">
                  Security
                </a>
                <a href="/changelog" className="block text-slate-300 transition hover:text-white">
                  Release log
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 border-t border-white/8 py-4 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Soldar. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
