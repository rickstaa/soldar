"use client";

import { useState } from "react";

import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function WhyNameSection() {
  const features = [
    {
      id: "realtime",
      title: "Real-time media native",
      blurb: "Purpose-built for live video, audio, and real-time generative workloads where latency is critical.",
    },
    {
      id: "blocks",
      title: "Blocks, not black boxes",
      blurb: "Compose real-time workflows from models, LLMs, and processors — deployable directly to the network.",
    },
    {
      id: "autoscaling",
      title: "Autoscaling without reservations",
      blurb: "Scale GPU capacity instantly based on demand. No reservations, no idle cost, no over-provisioning.",
    },
    {
      title: "Decentralized & resilient",
      id: "decentralized",
      blurb: "Distributed GPU infrastructure designed to keep real-time pipelines online, even during failures or spikes.",
    },
  ];

  const [activeFeatureId, setActiveFeatureId] = useState<string>("realtime");

  return (
    <section
      id="why-name-io"
      className="border-t border-white/5 bg-gradient-to-b from-[#05070f] via-[#05070f] to-[#070a12] pt-20 pb-24"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 sm:gap-10 lg:flex-row lg:items-start">
        <div className="flex-1 max-w-lg lg:pt-1">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-300">Why {siteConfig.name}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Infrastructure built for real-time AI media
          </h2>
          <p className="mt-3 max-w-md text-sm text-slate-300 sm:text-base">
            Soldar gives you low-latency primitives for ingest, understanding, enhancement, and delivery without managing
            GPUs, servers, or bespoke pipelines.
          </p>
        </div>

        <div className="flex-1 w-full lg:mt-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-sky-300">Key advantages</p>
          <div className="rounded-3xl border border-white/6 bg-white/[0.03] p-2 shadow-[0_18px_55px_rgba(0,0,0,0.7)] lg:px-3 lg:py-3">
            {features.map((feature) => {
              const isActive = feature.id === activeFeatureId;
              return (
                <button
                  key={feature.id}
                  type="button"
                  onClick={() => setActiveFeatureId(feature.id)}
                  className={cn(
                    "group relative flex w-full flex-col items-stretch rounded-2xl px-6 py-4 text-left transition-all duration-300 ease-out sm:flex-row sm:items-center lg:px-7 lg:py-5",
                    isActive
                      ? "bg-white/[0.06] shadow-[0_0_25px_rgba(0,180,255,0.15)] border border-sky-300/20"
                      : "hover:bg-white/[0.03] border border-transparent",
                  )}
                >
                  <div className="flex-1">
                    <p className={cn("text-base font-semibold", isActive ? "text-white" : "text-slate-100")}>
                      {feature.title}
                    </p>
                    <p
                      className={cn(
                        "mt-2 text-sm text-slate-400 transition-opacity duration-300 ease-out min-h-[48px]",
                        isActive ? "opacity-100" : "opacity-0",
                      )}
                    >
                      {feature.blurb}
                    </p>
                  </div>
                  <div className="mt-2 flex items-center sm:mt-0 sm:ml-4">
                    <div className="h-1.5 w-10 overflow-hidden rounded-full bg-sky-500/30">
                      <div
                        className={cn(
                          "h-full rounded-full bg-sky-400 transition-all duration-200",
                          isActive ? "w-full" : "w-3 opacity-60",
                        )}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
