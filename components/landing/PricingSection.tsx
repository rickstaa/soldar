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
    <section id="pricing" className="border-t border-white/5 bg-[#05070f] pt-20 pb-24">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-300">Transparent pricing</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Pricing built for real-time workloads
        </h2>
        <p className="mt-3 text-sm text-slate-300 sm:text-base">
          Only pay for the stream-seconds you use. No GPUs to reserve, no idle time.
        </p>
      </div>

      <div className="mt-8 text-center">
        <span className="inline-flex items-center rounded-full border border-white/8 bg-white/[0.03] px-3 py-1 text-xs text-slate-200">
          Starts at{" "}
          <span className="ml-1 font-semibold text-white">
            ${pricingConfig.baseRate.toFixed(2)}
          </span>
          <span className="mx-1 text-slate-400">per</span>
          <span className="font-semibold text-white">1,000</span>
          <span className="ml-1 text-slate-200">stream-seconds</span>
        </span>
      </div>

      <div className="mx-auto mt-8 max-w-3xl px-4">
        <PricingEstimator pricingOptions={pricingOptions} />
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
    <div className="rounded-xl border border-white/8 bg-white/[0.04] px-8 py-10 shadow-[0_18px_55px_rgba(0,0,0,0.65)]">
      <div className="flex flex-col gap-1 text-left">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-300">Example pricing</p>
        <p className="text-xs text-slate-300">
          Base rate: <span className="font-medium">${pricingConfig.baseRate.toFixed(2)}</span> per 1,000 stream-seconds.
        </p>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 sm:items-end">
        <div className="sm:col-span-2">
          <label className="block text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
            Solution
          </label>
          <select
            className="mt-2 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm text-slate-100 outline-none ring-0 focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
            value={solution}
            onChange={(e) => setSolution(e.target.value)}
          >
            {pricingOptions.map((opt) => (
              <option key={opt.id} value={opt.id} className="bg-[#0b0f15] text-white">
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
            Number of streams
          </label>
          <input
            type="number"
            min={1}
            className="mt-2 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm text-slate-100 outline-none ring-0 focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
            value={streams}
            onChange={(e) => setStreams(Number(e.target.value))}
          />
        </div>

        <div>
          <label className="block text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
            Hours per day
          </label>
          <input
            type="number"
            min={1}
            className="mt-2 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm text-slate-100 outline-none ring-0 focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
            value={hoursPerDay}
            onChange={(e) => setHoursPerDay(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="mt-7 h-px bg-white/10" />

      <div className="mt-7 grid gap-6 sm:grid-cols-2">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-400">Estimated monthly usage</p>
          <p className="mt-2 text-sm font-medium text-slate-100">{estimate.usageDisplay} stream-seconds</p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-400">Estimated monthly cost</p>
          <p className="mt-2 text-3xl font-semibold leading-tight text-white">${estimate.costDisplay}</p>
        </div>
      </div>

      <p className="mt-6 text-[11px] leading-relaxed text-slate-500">
        Estimates are illustrative only and assume continuous usage patterns. Contact us for custom production pricing and
        dedicated GPU capacity.
      </p>
    </div>
  );
}
