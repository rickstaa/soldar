"use client";

import { JSX } from "react";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardTitle } from "@/components/ui/shad-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Plug2,
  Share,
} from "lucide-react";
import { solutionsRegistry } from "@/data/solutions";
import { cn } from "@/lib/utils";

export default function SolutionsPage() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const router = useRouter();

  useEffect(() => {
    setPage(1);
  }, [query]);

  const { filteredSolutions, paginatedSolutions, totalPages } = useMemo(() => {
    const normalizedQuery = query.toLowerCase().trim();
    const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
    const groupTokens = tokens
      .filter((token) => token.startsWith("group:"))
      .map((token) => token.replace("group:", ""));
    const freeTextTokens = tokens.filter(
      (token) => !token.startsWith("group:")
    );

    const filtered = solutionsRegistry.filter((solution) => {
      if (groupTokens.length > 0 && !groupTokens.includes(solution.group))
        return false;

      if (freeTextTokens.length === 0) return true;

      const haystack = `${solution.title} ${solution.description} ${
        solution.endpoint
      } ${(solution.tags || []).join(" ")}`.toLowerCase();
      return freeTextTokens.every((token) => haystack.includes(token));
    });

    const pageSize = 6;
    const start = (page - 1) * pageSize;
    const end = start + pageSize;

    return {
      filteredSolutions: filtered,
      paginatedSolutions: filtered.slice(start, end),
      totalPages: Math.max(1, Math.ceil(filtered.length / pageSize)),
    };
  }, [page, query]);

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  const handleGroupFilter = (group: "realtime" | "sidecar" | "partner") => {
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
            Ready-to-use endpoints you can call directly or combine into
            multi-step flows in the builder.
          </p>
        </div>
        <Button
          variant="secondary"
          className="border border-white/10 bg-white/5 text-white hover:bg-white/10"
        >
          <Share className="mr-2 h-4 w-4" /> Build with these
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
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search solutions or use group:sidecar"
            className="w-full border border-white/10 bg-white/5 px-3 py-2 text-transparent caret-white shadow-sm shadow-black/10"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 pt-1">
          <span className="text-[11px] text-slate-400">Try:</span>
          {["realtime", "sidecar", "partner"].map((group) => {
            const isActive = query.toLowerCase().includes(`group:${group}`);
            return (
              <button
                key={group}
                type="button"
                onClick={() =>
                  handleGroupFilter(group as "realtime" | "sidecar" | "partner")
                }
                className={cn(
                  "rounded-full border px-2.5 py-1 transition",
                  isActive
                    ? "border-sky-400/60 bg-sky-400/15 text-sky-100"
                    : "border-white/10 bg-white/5 text-slate-200 hover:border-white/20 hover:bg-white/10"
                )}
              >
                {group}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-2 flex flex-1 flex-col">
        <div className="flex-1">
          <div className="grid content-start items-start gap-x-6 gap-y-5 min-h-[260px] sm:min-h-[320px] lg:min-h-[610px] md:grid-cols-3">
            {paginatedSolutions.map((solution) => (
              <Card
                key={solution.id}
                role="button"
                tabIndex={0}
                onClick={() => router.push(`/dashboard/solutions/${solution.id}`)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    router.push(`/dashboard/solutions/${solution.id}`);
                  }
                }}
                className="flex h-full min-h-[220px] cursor-pointer flex-col overflow-hidden border border-white/10 bg-[#0d111a] text-white shadow-[0_25px_70px_-45px_rgba(0,0,0,0.8)] transition-all duration-200 hover:scale-[1.02] hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400/70"
              >
                <div className="flex h-full flex-col space-y-2">
                  {solution.image && (
                    <div className="relative overflow-hidden">
                      <div
                        className="h-24 w-full"
                        style={{
                          backgroundImage: `url(${solution.image})`,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0d111a]/35 to-[#0d111a]" />
                      <div className="absolute bottom-2 left-3 flex flex-wrap gap-2">
                        <Badge variant="category" className="backdrop-blur">
                          {solution.type.replace(/-/g, " ")}
                        </Badge>
                        {solution.group === "partner" ? (
                          <Badge
                            variant="value"
                            className="backdrop-blur bg-amber-400/20 text-amber-100 border-amber-300/40"
                          >
                            partner
                          </Badge>
                        ) : (
                          <Badge variant="category" className="backdrop-blur">
                            {solution.group}
                          </Badge>
                        )}
                      </div>
                    </div>
                  )}

                  <div
                    className={cn(
                      "flex flex-1 flex-col gap-1.5 px-3.5 pb-3.5",
                      solution.image ? "pt-2" : "pt-2.5"
                    )}
                  >
                    {!solution.image && (
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="category">
                          {solution.type.replace(/-/g, " ")}
                        </Badge>
                        {solution.group === "partner" ? (
                          <Badge
                            variant="value"
                            className="bg-amber-400/20 text-amber-100 border-amber-300/40"
                          >
                            partner
                          </Badge>
                        ) : (
                          <Badge variant="category">{solution.group}</Badge>
                        )}
                      </div>
                    )}

                    <CardTitle className="text-base">{solution.title}</CardTitle>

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
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-white hover:-translate-y-[1px] hover:border-white/30 hover:bg-white/15 hover:shadow-[0_14px_40px_-30px_rgba(56,189,248,0.4)]"
                        onClick={(event) => {
                          event.stopPropagation();
                          router.push(`/dashboard/solutions/${solution.id}`);
                        }}
                      >
                        <Plug2 className="h-4 w-4" />
                        Open playground
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}

            {Array.from({ length: Math.max(0, 6 - paginatedSolutions.length) }).map((_, index) => (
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
        </div>

        <div className="pt-4 pb-3 md:mt-1 md:pt-8 md:pb-7 flex items-center justify-center gap-3 px-1 text-sm text-slate-200">
          <button
            type="button"
            aria-label="Previous page"
            onClick={() => setPage((prev) => Math.max(1, prev - 1))}
            disabled={page === 1}
            className="rounded-md border border-white/10 bg-white/5 p-2 transition hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-white/5"
          >
            <ChevronLeft className="h-4 w-4 text-slate-200" />
          </button>
          <span className="text-sm text-slate-300">
            {page} / {totalPages}
          </span>
          <button
            type="button"
            aria-label="Next page"
            onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
            disabled={page === totalPages || filteredSolutions.length === 0}
            className="rounded-md border border-white/10 bg-white/5 p-2 transition hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-white/5"
          >
            <ChevronRight className="h-4 w-4 text-slate-200" />
          </button>
        </div>
      </div>
    </div>
  );
}
