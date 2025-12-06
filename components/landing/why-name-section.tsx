"use client";

import { useState } from "react";

import { featureItems } from "@/data/landing";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function WhyNameSection() {
  const [openItem, setOpenItem] = useState<string | null>(featureItems[0]?.id ?? null);

  return (
    <section
      id="why-name-io"
      className="relative bg-gradient-to-b from-[#050816] via-[#050816] to-[#020617] py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0a0f1c]/95 shadow-[0_40px_140px_-80px_rgba(0,0,0,1)] ring-1 ring-white/5">
          <div className="pointer-events-none absolute inset-x-6 top-6 h-32 rounded-full bg-[radial-gradient(circle_at_left,rgba(125,211,252,0.12),transparent_55%)] blur-sm" />
          <div className="flex flex-col gap-12 px-6 py-12 sm:px-10 lg:flex-row lg:items-start lg:py-16">
            <div className="relative space-y-5 lg:w-[38%]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-sky-400/80">
                Why {siteConfig.name}
              </p>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl lg:text-[2.6rem]">
                Example infra designed for real-time AI media.
              </h2>
              <p className="max-w-md text-base text-slate-200/90 sm:text-lg">
                Built for live video and audio, not generic batch jobs.
              </p>
            </div>

            <div className="lg:w-[62%]">
              <div className="overflow-hidden rounded-3xl border border-white/8 bg-white/[0.03] shadow-[0_30px_80px_-50px_rgba(0,0,0,1)] divide-y divide-white/5">
                {featureItems.map((feature) => {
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
