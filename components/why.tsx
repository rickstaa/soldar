 "use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const points = [
  {
    title: "Ready-to-use video primitives",
    detail:
      "Ingest, transcode, augment, and analyze video without wiring up infra. Auto-deploys on a global, decentralized, auto-scaling network.",
    code: `pipeline:
  ingest: rtmp
  steps:
    - understand: embeddings + transcription
    - augment: overlays + effects
  output: hls + webrtc`,
  },
  {
    title: "Zero-ops AI streaming",
    detail:
      "Ship AI video features without an infra team. When you have one, you can still customize every stage.",
    code: `from sdk import init, run

@init
def setup():
    return {"model": load("semantic-search")}

@run
def process(frame, ctx):
    return ctx["model"].encode(frame)`,
  },
  {
    title: "Resilient by design",
    detail:
      "Backed by decentralized nodes across regions. Traffic shifts automatically; no single point of failure.",
    code: `regions:
  - us-east (active)
  - eu-west (warm)
  - ap-south (standby)
failover: automatic`,
  },
  {
    title: "Choose your entry point",
    detail:
      "Build with a block-based canvas, Python decorators, or bring your own container. Same network either way.",
    code: `entrypoints:
  - comfy ui nodes
  - python @init/@run
  - docker image: ghcr.io/you/worker:latest`,
  },
  {
    title: "Hands-on solutions",
    detail:
      "Solution engineers pair with your team to design, test, and tune workflows so the network fits your product.",
    code: `support:
  - design reviews
  - load tests
  - SLA + runbooks`,
  },
  {
    title: "Pay only for compute used",
    detail:
      "Transparent pricing per compute-second. No idle infra, no hidden line items—just usage via the SDK.",
    code: `usage:
  billable_seconds: 1283
  egress_gb: 12.4
  total: $42.18`,
  },
  {
    title: "Network-wide visibility",
    detail:
      "Unified metrics, logs, and traces across ingest, processing, and delivery so you can debug quickly.",
    code: `events.tail():
  - ingest.connected region=us-east
  - ai.batch_completed frames=64
  - output.sent viewers=182`,
  },
];

export function WhySoldar() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#070a12] via-[#070910] to-[#05070d] py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-10%] top-[10%] h-64 w-64 rounded-full bg-sky-500/10 blur-[120px]" />
        <div className="absolute right-[-5%] top-[30%] h-72 w-72 rounded-full bg-indigo-500/10 blur-[140px]" />
      </div>

      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 lg:flex-row lg:items-start lg:gap-10">
        <div className="w-full max-w-xs space-y-6 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.6)] backdrop-blur">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
              Why soldar.io
            </p>
            <h2 className="text-2xl font-semibold text-white leading-tight">
              Built for AI video workflows that never stall.
            </h2>
          </div>
          <div className="space-y-3">
            {points.map((point, idx) => (
              <button
                key={point.title}
                className={cn(
                  "flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium transition",
                  active === idx
                    ? "bg-white/10 text-white shadow-[0_10px_30px_-20px_rgba(59,130,246,0.5)]"
                    : "text-slate-300 hover:bg-white/5 hover:text-white",
                )}
                onMouseEnter={() => setActive(idx)}
                onFocus={() => setActive(idx)}
                onClick={() => setActive(idx)}
              >
                <span
                  className={cn(
                    "h-2 w-2 rounded-full transition",
                    active === idx ? "bg-sky-400" : "bg-slate-500",
                  )}
                />
                {point.title}
              </button>
            ))}
          </div>
        </div>

        <div className="relative flex-1">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_30px_100px_-50px_rgba(0,0,0,0.7)] backdrop-blur">
            <div className="mb-4 flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-emerald-400" />
              <p className="text-sm font-semibold text-white">{points[active].title}</p>
            </div>
            <p className="text-base text-slate-200">{points[active].detail}</p>
            <div className="mt-6 rounded-2xl border border-white/10 bg-black/60 p-4 text-sm text-slate-100 shadow-inner shadow-sky-500/10">
              <pre className="whitespace-pre-wrap font-mono leading-6 text-slate-100">
                {points[active].code}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
