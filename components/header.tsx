"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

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

const solutions = [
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
  return (
    <header className="relative">
      <div className="mx-auto max-w-6xl px-4 pt-1">
        <div className="flex items-center gap-3 rounded-full bg-[#1f242b]/90 px-3 py-1.25 shadow-[0_10px_40px_-28px_rgba(0,0,0,0.85)] backdrop-blur-md md:gap-5 md:px-3.5 md:py-1.5">
          <div className="flex items-center gap-1">
            <span
              className="relative inline-block w-6 h-6 transition-transform duration-200 cursor-pointer hover:scale-110"
              title="Refresh page"
              onClick={() => window.location.reload()}
            >
              <span className="absolute left-1/2 bottom-0 -translate-x-1/2 w-4 h-4 rounded-full bg-sky-400/40 blur-[8px] z-0 animate-pulse"></span>
              <Image
                src="/cube.png"
                alt="soldar.io logo"
                width={25}
                height={25}
                className="relative z-10"
                priority={false}
              />
            </span>
            <span className="text-xs font-semibold text-slate-50 sm:text-[13px]">soldar.io</span>
          </div>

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
        </div>
      </div>
    </header>
  );
}
