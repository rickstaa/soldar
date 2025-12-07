"use client";

import { useMemo, useState } from "react";

import { Input } from "@/components/ui/Input";
import { pricingConfig } from "@/data/landing";
import { listedSolutions } from "@/data/solutions";

type PricingEstimate = {
  usageDisplay: string;
  costDisplay: string;
};

type PricingOption = {
  id: string;
  label: string;
  multiplier: number;
};

export function PricingSection() {
  const pricingOptions = useMemo<PricingOption[]>(
    () =>
      listedSolutions.map((solution) => ({
        id: solution.id,
        label: solution.title,
        multiplier: pricingConfig.multipliers[solution.id] ?? 1,
      })),
    [],
  );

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
            <PricingEstimator pricingOptions={pricingOptions} />
          </div>
        </div>
      </div>
    </section>
  );
}

function PricingEstimator({ pricingOptions }: { pricingOptions: PricingOption[] }) {
  const [solution, setSolution] = useState(pricingOptions[0]?.id ?? "");
  const [streams, setStreams] = useState(10);
  const [hoursPerDay, setHoursPerDay] = useState(4);

  const estimate = useMemo<PricingEstimate>(() => {
    if (!solution) {
      return { usageDisplay: "0", costDisplay: "0.00" };
    }
    const monthlySeconds = streams * hoursPerDay * 3600 * 30;
    const usageDisplay = monthlySeconds.toLocaleString();
    const selectedMultiplier = pricingOptions.find((opt) => opt.id === solution)?.multiplier ?? 1;
    const cost = (monthlySeconds / 1000) * pricingConfig.baseRate * selectedMultiplier;
    const costDisplay = cost.toFixed(2);
    return { usageDisplay, costDisplay };
  }, [hoursPerDay, pricingOptions, solution, streams]);

  return (
    <div className="mx-auto max-w-xl space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 shadow-lg shadow-black/30">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-wide text-slate-400">Example pricing</p>
        <p className="text-sm text-slate-200">
          Base rate: <span className="font-mono">${pricingConfig.baseRate.toFixed(2)}</span> per 1,000 stream-seconds.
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
