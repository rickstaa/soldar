"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { solutionsClient, type SolutionEntry } from "@/lib/solutions-client";

const MAX_VISIBLE = 3;
const AUTOPLAY_MS = 6000;
const SWIPE_THRESHOLD = 40;

export function SolutionsSection() {
  const allSolutions = solutionsClient.all();
  const total = allSolutions.length;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const visibleIndexes = useMemo(() => {
    if (total === 0) return [];
    const visibleCount = Math.min(MAX_VISIBLE, total);
    return Array.from({ length: visibleCount }, (_, offset) => (currentIndex + offset) % total);
  }, [currentIndex, total]);

  useEffect(() => {
    if (total < 2) return;
    const id = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [total]);

  const goNext = () => {
    setCurrentIndex((prev) => (total === 0 ? 0 : (prev + 1) % total));
  };

  const goPrev = () => {
    setCurrentIndex((prev) => (total === 0 ? 0 : (prev - 1 + total) % total));
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX == null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(deltaX) > SWIPE_THRESHOLD) {
      if (deltaX < 0) goNext();
      else goPrev();
    }
    setTouchStartX(null);
  };

  return (
    <section id="solutions" className="relative border-t border-white/5 bg-[#eef2f7] pt-16 pb-20">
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
          <Link href="/dashboard/solutions">View all solutions</Link>
        </Button>
      </div>

      <div className="relative mx-auto mt-8 flex max-w-7xl items-center justify-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="hidden h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 bg-white/90 text-slate-700 shadow-sm transition hover:-translate-y-[1px] hover:bg-white sm:inline-flex"
          onClick={goPrev}
          aria-label="Previous solution"
          disabled={total === 0}
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>

        {total > 0 && (
          <div
            className="flex w-full flex-col items-center gap-6 px-2 md:flex-row md:justify-center md:gap-8 md:px-4"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {visibleIndexes.map((idx, position) => (
              <SolutionCard
                key={`${idx}-${position}`}
                solution={allSolutions[idx]}
                highlightPosition={position}
              />
            ))}
          </div>
        )}

        <Button
          variant="ghost"
          size="icon"
          className="hidden h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 bg-white/90 text-slate-700 shadow-sm transition hover:-translate-y-[1px] hover:bg-white sm:inline-flex"
          onClick={goNext}
          aria-label="Next solution"
          disabled={total === 0}
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>

      {total > 0 && (
        <div className="mt-4 flex items-center justify-center gap-2">
          {allSolutions.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              className={cn(
                "h-1.5 rounded-full transition-all",
                currentIndex === idx ? "w-5 bg-slate-900" : "w-2 bg-slate-400/40",
              )}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function SolutionCard({
  solution,
  highlightPosition,
}: {
  solution: SolutionEntry;
  highlightPosition: number;
}) {
  return (
    <Link
      href={`/dashboard/solutions?highlight=${solution.id}`}
      className={cn(
        "relative block h-[240px] w-full max-w-[460px] overflow-hidden rounded-lg border border-white/10 bg-[#050811]/98 shadow-[0_18px_55px_rgba(15,23,42,0.55)] transition-transform duration-200 hover:-translate-y-[6px] hover:shadow-[0_22px_64px_-36px_rgba(15,23,42,0.62)] md:min-w-[260px] lg:min-w-[300px] sm:h-[260px]",
        highlightPosition === 1 ? "hidden sm:block" : "",
        highlightPosition === 2 ? "hidden lg:block" : "",
        "",
      )}
    >
      <div className="relative h-full w-full">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${solution.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
      </div>

      <div className="absolute inset-0 flex h-full flex-col justify-between px-4 py-4 sm:px-5 sm:py-5">
        <div className="flex flex-wrap gap-2 text-[11px] uppercase tracking-wide text-slate-100">
          <span className="rounded-full bg-white/15 px-2 py-0.5 backdrop-blur-sm">
            {solution.type.replace(/-/g, " ")}
          </span>
          {solution.group && (
            <span className="rounded-full bg-white/15 px-2 py-0.5 backdrop-blur-sm">
              {solution.group}
            </span>
          )}
          <span className="rounded-full border border-amber-200/50 bg-amber-400/20 px-2 py-0.5 text-amber-50 backdrop-blur-sm">
            {solution.partner ?? "Cloud"}
          </span>
        </div>

        <div className="space-y-2">
          <h3 className="max-w-[90%] text-xl font-semibold leading-tight text-white sm:text-2xl">
            {solution.title}
          </h3>
          <p className="max-w-[90%] text-sm text-slate-200 sm:text-base">
            {solution.description}
          </p>
        </div>

        <div className="flex items-center justify-between pt-2 text-xs text-slate-300 sm:text-sm">
          <span className="max-w-[70%] truncate rounded-md bg-white/10 px-2 py-1 font-mono text-[11px] text-slate-100 backdrop-blur-sm sm:text-xs">
            {solution.endpoint}
          </span>
          <span className="font-medium text-sky-200">View</span>
        </div>
      </div>
    </Link>
  );
}
