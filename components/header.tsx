"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

const navLinks = [
  { label: "Pricing", href: "#" },
  { label: "Customers", href: "#" },
  { label: "Blog", href: "#" },
  { label: "Docs", href: "#" },
];

export const solutions = [
  {
    title: "Transcoding",
    description: "Multi-format, streaming-ready outputs at scale.",
    href: "#",
  },
  {
    title: "Audio transcription",
    description: "Low-latency speech-to-text with diarization support.",
    href: "#",
  },
  {
    title: "Video understanding",
    description: "Embeddings, shot detection, and content classification.",
    href: "#",
  },
  {
    title: "Audio understanding",
    description: "Embeddings, event detection, and semantic tags.",
    href: "#",
  },
  {
    title: "Video augmentation",
    description: "Filters, overlays, and generative effects.",
    href: "#",
  },
];

export function HeaderBar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>("Solutions");

  useEffect(() => {
    if (mobileOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }

    return () => document.body.classList.remove("overflow-hidden");
  }, [mobileOpen]);

  type MobileLink =
    | { label: string; href: string }
    | { label: string; children: typeof solutions };

  const mobileLinks: MobileLink[] = [
    { label: "Builder", href: "#" },
    { label: "Solutions", children: solutions },
    ...navLinks,
  ];

  return (
    <header className="relative">
      <div className="mx-auto max-w-6xl px-4 pt-0.5">
        <div className="flex h-12 w-full items-center gap-3 rounded-full bg-[#1f242b]/90 px-4 shadow-[0_10px_40px_-28px_rgba(0,0,0,0.85)] backdrop-blur-md md:gap-5 md:px-4">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="flex items-center gap-2 cursor-pointer"
            aria-label="Reload soldar.io"
          >
            <span className="relative inline-block w-6 h-6 transition-transform duration-200 hover:scale-110">
              <span className="absolute left-1/2 bottom-0 -translate-x-1/2 w-4 h-4 rounded-full bg-sky-400/40 blur-[8px] z-0 animate-pulse"></span>
              <Image
                src="/cube.png"
                alt="soldar.io logo"
                width={24}
                height={24}
                className="relative z-10"
                priority={false}
              />
            </span>
            <span className="text-xs font-semibold text-slate-50 sm:text-[13px]">soldar.io</span>
          </button>

          <nav className="hidden flex-1 items-center justify-center md:flex">
            <NavigationMenu className="flex-1 justify-center">
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    href="#"
                    className="rounded-full px-2.5 py-1.5 text-sm font-medium text-slate-100 transition hover:bg-white/10 hover:text-white"
                  >
                    Builder
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="rounded-full px-3 py-1.5 text-sm font-medium text-slate-100 transition hover:bg-white/10 hover:text-white">
                  Solutions
                </NavigationMenuTrigger>
                <NavigationMenuContent className="sm:w-[520px]">
                  <div className="overflow-hidden rounded-2xl bg-[#161b24]/95 p-5 shadow-[0_25px_70px_-45px_rgba(0,0,0,0.8)] backdrop-blur">
                    <div className="rounded-xl bg-[#0f141c]/95 px-5 py-5">
                      <div className="grid gap-x-0 gap-y-4 sm:grid-cols-2">
                        {solutions.map((solution) => (
                          <NavigationMenuLink asChild key={solution.title}>
                            <Link
                              href={solution.href}
                              className="group flex items-start gap-2 rounded-lg px-1 py-1 text-left transition hover:bg-white/5"
                            >
                              <span className="space-y-1">
                                <p className="text-sm font-semibold text-slate-100 group-hover:text-white">
                                  {solution.title}
                                </p>
                                <p className="text-xs text-slate-400 group-hover:text-slate-300">
                                  {solution.description}
                                </p>
                              </span>
                            </Link>
                          </NavigationMenuLink>
                        ))}
                      </div>
                    </div>
                    <NavigationMenuLink asChild>
                      <Link
                        href="#"
                        className="mt-4 flex items-center justify-between rounded-xl px-4 py-3 text-left transition hover:bg-white/5"
                      >
                        <div className="space-y-0.5">
                          <p className="text-sm font-semibold text-white">View example blocks</p>
                          <p className="text-xs text-slate-300/85">
                            See how primitives chain into end-to-end pipelines.
                          </p>
                        </div>
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition group-hover:translate-x-0.5 group-hover:bg-white/15">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </Link>
                    </NavigationMenuLink>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {navLinks.map((item) => (
                <NavigationMenuItem key={item.label}>
                  <NavigationMenuLink asChild>
                    <Link
                      href={item.href}
                      className="rounded-full px-2.5 py-1.5 text-sm font-medium text-slate-100 transition hover:bg-white/10 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenu>
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <Button
              variant="ghost"
              size="sm"
              className="h-8 px-2.5 text-slate-100 hover:bg-white/10 hover:text-white"
            >
              Log in
            </Button>
            <Button
              size="sm"
              className="group relative h-8 overflow-hidden rounded-full border border-sky-300/50 bg-sky-500/10 px-3 text-sky-50 shadow-md shadow-sky-500/10 transition-colors duration-200 hover:bg-gradient-to-r hover:from-sky-400 hover:to-blue-500 hover:text-slate-950"
            >
              <span className="text-xs font-semibold sm:text-sm">Sign up</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </div>

          <div className="ml-auto flex flex-1 items-center justify-end md:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center text-slate-100 transition hover:scale-105"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-[#05070c]/80 backdrop-blur">
          <div
            className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(94,186,255,0.12),transparent_38%),linear-gradient(180deg,rgba(10,14,22,0.96),rgba(7,9,15,0.98))]"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 flex h-full w-full flex-col px-3 pb-10 pt-4 sm:px-5">
            <div className="sticky top-0 mb-4 flex w-full items-center justify-between gap-3 rounded-full bg-[#1f242b]/95 px-3.5 py-1.5 shadow-[0_18px_60px_-30px_rgba(0,0,0,0.7)] backdrop-blur-md">
              <div className="flex items-center gap-2">
                <span
                  className="relative inline-block h-7 w-7 cursor-pointer transition-transform duration-200 hover:scale-105"
                  title="Refresh page"
                  onClick={() => window.location.reload()}
                >
                  <span className="absolute left-1/2 bottom-0 -translate-x-1/2 w-4 h-4 rounded-full bg-sky-400/35 blur-[8px] z-0" />
                  <Image
                    src="/cube.png"
                    alt="soldar.io logo"
                    width={24}
                    height={24}
                    className="relative z-10"
                  />
                </span>
                <span className="text-sm font-semibold text-slate-50">soldar.io</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center text-slate-100 transition hover:scale-105"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto rounded-2xl border border-white/10 bg-[#0d121a]/92 shadow-[0_30px_80px_-50px_rgba(0,0,0,0.85)] backdrop-blur-md">
              <div className="divide-y divide-white/8">
                {mobileLinks.map((item) => {
                  // Type guard to check if item has children
                  if ("children" in item) {
                    const isOpen = expandedSection === item.label;
                    return (
                      <div key={item.label} className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedSection((prev) => (prev === item.label ? null : item.label))
                          }
                          className="flex w-full items-center justify-between text-left text-lg font-semibold text-slate-50"
                          aria-expanded={isOpen}
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={`h-5 w-5 transition-transform ${isOpen ? "rotate-180" : ""}`}
                          />
                        </button>
                        {isOpen && (
                          <div className="mt-2 space-y-2 px-1">
                            {item.children.map((child) => (
                              <Link
                                key={child.title}
                                href={child.href}
                                className="block rounded-lg px-2 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/5 hover:text-white"
                                onClick={() => setMobileOpen(false)}
                              >
                                <div className="font-semibold text-slate-50/95">{child.title}</div>
                                <div className="text-[13px] text-slate-400">{child.description}</div>
                              </Link>
                            ))}
                            <Link
                              href="#"
                              className="group flex items-center justify-between rounded-lg px-2 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/5"
                              onClick={() => setMobileOpen(false)}
                            >
                              <span>View example blocks</span>
                              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                            </Link>
                          </div>
                        )}
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="block px-4 py-3 text-lg font-semibold text-slate-50 transition hover:bg-white/5"
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <Button
                variant="ghost"
                className="h-10 flex-1 rounded-full border border-white/12 bg-white/5 text-slate-100 hover:border-white/25 hover:bg-white/10"
              >
                Log in
              </Button>
              <Button
                className="group h-10 flex-1 rounded-full border border-sky-300/50 bg-gradient-to-r from-sky-400/80 to-cyan-500/85 text-slate-950 shadow-lg shadow-sky-500/20 transition hover:from-sky-300 hover:to-cyan-400"
              >
                <span className="flex-1 text-sm font-semibold">Start building</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
