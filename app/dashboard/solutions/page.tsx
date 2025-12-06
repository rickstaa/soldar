"use client";

import { JSX } from "react";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardTitle } from "@/components/ui/shad-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ChevronLeft, ChevronRight, Plug2, Hammer, Clock3 } from "lucide-react";
import { cn } from "@/lib/utils";
import { solutionsClient, type SolutionEntry } from "@/lib/solutions-client";
import { SolutionCardSkeletonGrid } from "@/components/loading/solution-card-skeletons";

/** Solutions listing with search/filter, async data load, and pagination. */
export default function SolutionsPage() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [solutions, setSolutions] = useState<SolutionEntry[]>(() => solutionsClient.listed());
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;
    solutionsClient
      .fetchListed()
      .then((data) => {
        if (cancelled) return;
        setSolutions(data);
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const { filteredSolutions, paginatedSolutions, totalPages } = useMemo(() => {
    const normalizedQuery = query.toLowerCase().trim();
    const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
    const groupTokens = tokens.filter((token) => token.startsWith("group:")).map((token) => token.replace("group:", ""));
    const freeTextTokens = tokens.filter((token) => !token.startsWith("group:"));

    const source = solutions;
    const filtered = source.filter((solution) => {
      if (groupTokens.length > 0 && !groupTokens.includes(solution.group))
        return false;

      if (freeTextTokens.length === 0) return true;

      const haystack = `${solution.title} ${solution.description} ${
        solution.endpoint
      } ${(solution.tags || []).join(" ")} ${solution.partner ?? ""}`.toLowerCase();
      return freeTextTokens.every((token) => haystack.includes(token));
    });

    const priority = (solution: (typeof source)[number]) => {
      const status = solution.status ?? "available";
      const isAvailable = status === "available";
      const hasPartner = Boolean(solution.partner);
      if (isAvailable && !hasPartner) return 0;
      if (isAvailable && hasPartner) return 1;
      return 2;
    };
    const sorted = [...filtered].sort((a, b) => {
      const pa = priority(a);
      const pb = priority(b);
      if (pa !== pb) return pa - pb;
      return a.title.localeCompare(b.title);
    });

    const pageSize = 6;
    const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
    const currentPage = Math.min(Math.max(page, 1), totalPages);
    const start = (currentPage - 1) * pageSize;
    const end = start + pageSize;

    return {
      filteredSolutions: sorted,
      paginatedSolutions: sorted.slice(start, end),
      totalPages,
    };
  }, [page, query, solutions]);

  const currentPage = Math.min(Math.max(page, 1), totalPages);

  const handleGroupFilter = (group: "realtime" | "async" | "other") => {
    setQuery((prev) => {
      const tokens = prev.split(/\s+/).filter(Boolean);
      const groups = tokens.filter((token) => token.startsWith("group:"));
      const others = tokens.filter((token) => !token.startsWith("group:"));

      const target = `group:${group}`;
      const nextGroups = groups.includes(target)
        ? groups.filter((g) => g !== target)
        : [...groups, target];

      return [...nextGroups, ...others].join(" ").trim();
    });
  };

  const renderHighlight = (text: string) => {
    const parts: JSX.Element[] = [];
    const regex = /(group:)(\S*)/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(
          <span key={lastIndex} className="text-slate-200">
            {text.slice(lastIndex, match.index)}
          </span>
        );
      }

      parts.push(
        <span
          key={`group-${match.index}`}
          className="font-medium text-slate-50"
        >
          {match[1]}
        </span>
      );

      if (match[2]) {
        parts.push(
          <span key={`value-${match.index}`} className="pl-1 text-sky-300">
            {match[2]}
          </span>
        );
      }

      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < text.length) {
      parts.push(
        <span key={lastIndex} className="text-slate-200">
          {text.slice(lastIndex)}
        </span>
      );
    }

    return parts;
  };

  return (
    <div className="flex min-h-full flex-col">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white">Solutions</h1>
          <p className="text-sm text-slate-300">
            Ready-to-use endpoints you can call directly or combine into workflows in the Builder.
          </p>
        </div>
        <Button
          variant="secondary"
          className="border border-white/10 bg-white/5 text-white hover:bg-white/10 mb-1"
        >
          <Hammer className="mr-2 h-4 w-4" />
          Open Builder
        </Button>
      </div>

      <div className="mt-3 mb-2 space-y-2 px-1">
        <div className="relative">
          {query && (
            <div
              className="pointer-events-none absolute inset-0 flex items-center px-3 py-2 text-sm"
              aria-hidden="true"
            >
              <div className="whitespace-pre-wrap">
                {renderHighlight(query)}
              </div>
            </div>
          )}
          <Input
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
            placeholder="Search solutions..."
            className="w-full border border-white/10 bg-white/5 px-3 py-2 text-transparent caret-white shadow-sm shadow-black/10"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 pt-1">
          <span className="text-[11px] text-slate-400">Try:</span>
          {["realtime", "async"].map((group) => {
            const isActive = query.toLowerCase().includes(`group:${group}`);
            return (
              <button
                key={group}
                type="button"
                onClick={() =>
                  handleGroupFilter(group as "realtime" | "async" | "other")
                }
                className={cn(
                  "rounded-full border px-2.5 py-1 transition",
                  isActive
                    ? "border-sky-400/70 bg-sky-400/20 text-sky-50 shadow-[0_0_0_1px_rgba(56,189,248,0.2)]"
                    : "border-white/15 bg-white/5 text-slate-200 hover:border-white/25 hover:bg-white/10"
                )}
              >
                {group === "async" ? "Async" : "Realtime"}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-2 flex flex-1 flex-col">
        <div className="flex-1">
          {loading && (
            <SolutionCardSkeletonGrid />
          )}

          {!loading && filteredSolutions.length === 0 && (
            <div className="mt-2 rounded-2xl border border-dashed border-white/12 bg-white/5 px-6 py-10 text-center">
              <p className="text-sm font-semibold text-white">No solutions match your filters.</p>
              <p className="mt-1 text-sm text-slate-300">
                Clear the search or group filters to see all available solutions.
              </p>
              <Button
                variant="secondary"
                className="mt-3 border border-white/10 bg-white/10 text-white hover:bg-white/15"
                onClick={() => {
                  setQuery("");
                  setPage(1);
                }}
              >
                Reset filters
              </Button>
            </div>
          )}

          {!loading && filteredSolutions.length > 0 && (
            <div className="grid content-start items-start gap-x-6 gap-y-5 min-h-[260px] sm:min-h-[320px] lg:min-h-[610px] md:grid-cols-3 md:gap-x-8 md:gap-y-6">
              {paginatedSolutions.map((solution) => {
              const isComingSoon =
                (solution.status ?? "available") === "coming-soon";
              const groupLabel =
                solution.group === "async"
                  ? "Async"
                  : solution.group === "realtime"
                    ? "Realtime"
                    : "other";
              return (
                <Card
                  key={solution.id}
                  role={isComingSoon ? undefined : "button"}
                  aria-disabled={isComingSoon}
                  tabIndex={isComingSoon ? -1 : 0}
                  onClick={() => {
                    if (isComingSoon) return;
                    router.push(`/dashboard/solutions/${solution.id}`);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      if (isComingSoon) return;
                      event.preventDefault();
                      router.push(`/dashboard/solutions/${solution.id}`);
                    }
                  }}
                  className={cn(
                    "relative flex h-full min-h-[220px] flex-col overflow-hidden border border-white/10 bg-[#0d111a] text-white shadow-[0_25px_70px_-45px_rgba(0,0,0,0.8)] transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400/70",
                    isComingSoon
                      ? "cursor-default opacity-90 hover:scale-100 hover:bg-[#0d111a]"
                      : "cursor-pointer hover:scale-[1.02] hover:bg-white/5"
                  )}
                >
                  {isComingSoon && (
                    <>
                      <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-br from-slate-950/35 via-slate-950/45 to-slate-950/65 ring-1 ring-white/8" />
                      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-end px-3.5 py-3">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-slate-900/70 px-3 py-1 text-xs font-medium text-slate-100 shadow-md shadow-black/20">
                          <Clock3 className="h-3.5 w-3.5" />
                          Coming soon
                        </span>
                      </div>
                    </>
                  )}
                  <div className="flex h-full flex-col space-y-1.5">
                    {solution.image && (
                      <div className="relative overflow-hidden">
                        <div
                          className="h-24 w-full"
                          style={{
                            backgroundImage: `url(${solution.image})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            filter: isComingSoon ? "brightness(0.88)" : undefined,
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0d111a]/30 to-[#0d111a]/90" />
                        <div className="absolute bottom-2 left-3 flex flex-wrap gap-2">
                          {solution.partner && (
                            <Badge
                              variant="value"
                              className="backdrop-blur bg-amber-400/25 text-amber-50 border-amber-200/40"
                            >
                              {solution.partner}
                            </Badge>
                          )}
                          {solution.type !== "other" && (
                            <Badge variant="category" className="backdrop-blur">
                              {solution.type.replace(/-/g, " ")}
                            </Badge>
                          )}
                          {groupLabel !== "other" && (
                            <Badge variant="category" className="backdrop-blur">
                              {groupLabel}
                            </Badge>
                          )}
                        </div>
                      </div>
                    )}

                    <div
                      className={cn(
                        "flex flex-1 flex-col gap-1 px-3.5 pb-3",
                        solution.image ? "pt-1.5" : "pt-2"
                      )}
                    >
                      {!solution.image && (
                        <div className="flex flex-wrap gap-2">
                          {solution.partner && (
                            <Badge className="bg-amber-400/25 text-amber-50 border-amber-200/40">
                              {solution.partner}
                            </Badge>
                          )}
                          {solution.type !== "other" && (
                            <Badge variant="category">
                              {solution.type.replace(/-/g, " ")}
                            </Badge>
                          )}
                          {groupLabel !== "other" && (
                            <Badge variant="category">{groupLabel}</Badge>
                          )}
                        </div>
                      )}

                      <CardTitle className="text-base">
                        {solution.title}
                      </CardTitle>

                      <p className="text-sm leading-snug text-slate-200 line-clamp-2 min-h-[38px]">
                        {solution.description}
                      </p>

                      <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 font-mono text-[11px] text-slate-100">
                        {solution.endpoint}
                      </div>

                      <div className="mt-auto border-t border-white/5 pt-3">
                        <Button
                          type="button"
                          size="sm"
                          disabled={isComingSoon}
                          className={cn(
                            "inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-white",
                            isComingSoon
                              ? "cursor-not-allowed opacity-75"
                              : "hover:-translate-y-[1px] hover:border-white/30 hover:bg-white/15 hover:shadow-[0_14px_40px_-30px_rgba(56,189,248,0.4)]"
                          )}
                          onClick={(event) => {
                            event.stopPropagation();
                            if (isComingSoon) return;
                            router.push(`/dashboard/solutions/${solution.id}`);
                          }}
                        >
                          {isComingSoon ? (
                            <>
                              <Clock3 className="h-4 w-4" />
                              Coming soon
                            </>
                          ) : (
                            <>
                              <Plug2 className="h-4 w-4" />
                              Open playground
                              <ArrowRight className="h-3.5 w-3.5" />
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}

            {Array.from({
              length: Math.max(0, 6 - paginatedSolutions.length),
            }).map((_, index) => (
              <div
                key={`ghost-${index}`}
                className="hidden min-h-[220px] md:block"
                aria-hidden
              />
            ))}

            {paginatedSolutions.length === 0 && (
              <div className="col-span-full rounded-2xl border border-white/10 bg-white/5 px-4 py-6 text-center text-sm text-slate-300">
                No solutions matched your filters. Try removing the group filter
                or using a broader search term.
              </div>
            )}
          </div>
          )}
        </div>

        <div className="pt-4 pb-3 md:mt-1 md:pt-8 md:pb-7 flex items-center justify-center gap-4 px-1 text-sm text-slate-200">
          <button
            type="button"
            aria-label="Previous page"
            onClick={() => setPage((prev) => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            className="rounded-md border border-white/15 bg-white/5 p-2 transition hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-white/5"
          >
            <ChevronLeft className="h-4 w-4 text-slate-200" />
          </button>
          <span className="mx-3 text-sm text-slate-300">
            {currentPage} / {totalPages}
          </span>
          <button
            type="button"
            aria-label="Next page"
            onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages || filteredSolutions.length === 0}
            className="rounded-md border border-white/15 bg-white/5 p-2 transition hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-white/5"
          >
            <ChevronRight className="h-4 w-4 text-slate-200" />
          </button>
        </div>
      </div>
    </div>
  );
}
