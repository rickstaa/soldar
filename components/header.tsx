"use client";

import Link from "next/link";
import { ArrowUpRight, ChevronDown, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/use-media-query";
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

function DesktopNav() {
  const navItemClass =
    "inline-flex h-9 items-center rounded-full px-3 text-sm font-medium text-slate-100 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent";

  return (
    <nav className="hidden flex-1 items-center justify-center lg:flex">
      <NavigationMenu className="flex-1 justify-center">
        <NavigationMenuItem>
          <NavigationMenuTrigger className={cn(navItemClass, "gap-1 px-3 data-[state=open]:bg-white/12")}>
            Solutions
          </NavigationMenuTrigger>
          <NavigationMenuContent className="sm:w-[520px] !border-0 !shadow-none !bg-transparent">
            <div className="overflow-hidden rounded-2xl bg-[#1f242b] p-3 shadow-[0_25px_70px_-45px_rgba(0,0,0,0.8)]">
              <div className="rounded-xl bg-[#151922] px-2.5 py-2.5">
                <div className="grid gap-x-1 gap-y-1 sm:grid-cols-2">
                  {solutions.map((solution) => (
                    <NavigationMenuLink asChild key={solution.title}>
                      <Link
                        href={solution.href}
                        className="group flex items-start gap-2 rounded-lg px-1.5 py-1.5 text-left transition hover:bg-white/8"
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
                  className="mt-2 flex items-center justify-between rounded-xl px-4 py-3 text-left transition hover:bg-white/8"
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
                href={item.href ?? "#"}
                className={navItemClass}
              >
                {item.label}
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenu>
    </nav>
  );
}

function DesktopActions() {
  return (
    <div className="hidden items-center gap-2 lg:flex">
      <Button
        asChild
        variant="ghost"
        size="sm"
        className="h-8 px-2.5 text-slate-100 hover:bg-white/10 hover:text-white"
      >
        <Link href="/auth?mode=login">Log in</Link>
      </Button>
      <Button
        asChild
        size="sm"
        className="group relative h-8 overflow-hidden rounded-full border border-sky-300/50 bg-sky-500/10 px-3 text-sky-50 shadow-md shadow-sky-500/10 transition-colors duration-200 hover:bg-gradient-to-r hover:from-sky-400 hover:to-blue-500 hover:text-slate-950"
      >
        <Link href="/auth?mode=signup" className="flex items-center gap-1">
          <span className="text-xs font-semibold sm:text-sm">Sign up</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </Button>
    </div>
  );
}

type MobileDrawerProps = {
  open: boolean;
  shown: boolean;
  mobileLinks: Array<{ label: string; href?: string; children?: typeof solutions }>;
  expandedSection: string | null;
  onToggleSection: (label: string) => void;
  onClose: () => void;
};

function MobileDrawer({ open, shown, mobileLinks, expandedSection, onToggleSection, onClose }: MobileDrawerProps) {
  if (!open) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-40 flex flex-col bg-[#05070c]/85 backdrop-blur transition-opacity duration-400 ease-out",
        shown ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
      )}
    >
      <div
        className={cn(
          "absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(94,186,255,0.18),transparent_38%),linear-gradient(180deg,rgba(10,14,22,0.98),rgba(7,9,15,1))] transition-opacity duration-400 ease-out",
          shown ? "opacity-100" : "opacity-0",
        )}
        onClick={onClose}
      />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-4.5 md:pt-5.5">
        <HeaderShell className="md:h-12 md:gap-5 md:px-4 w-full justify-between">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="group flex items-center gap-2 cursor-pointer"
            aria-label="Reload soldar.io"
          >
            <Logo
              size={28}
              className="cursor-pointer"
              markClassName="transition-transform duration-200 group-hover:scale-120"
              glowClassName="animate-pulse"
            />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center text-slate-100 transition hover:scale-105"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" /> 
          </button>
        </HeaderShell>
      </div>

      <div
        className={cn(
          "relative z-10 mt-1.5 flex h-full w-full flex-col pb-10 overflow-y-auto transition-transform duration-400 ease-out",
          shown ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0",
        )}
      >
        <div className="mb-5 mt-3 flex items-center justify-between gap-4 px-5">
          <Button
            asChild
            variant="ghost"
            className="h-10 max-w-[240px] flex-1 basis-0 rounded-full border border-white/12 bg-white/5 text-slate-100 hover:border-white/25 hover:bg-white/10"
          >
            <Link href="/auth?mode=login" onClick={onClose}>
              Log in
            </Link>
          </Button>
          <Button
            asChild
            className="group h-10 max-w-[240px] flex-1 basis-0 rounded-full border border-sky-300/50 bg-gradient-to-r from-sky-400/80 to-cyan-500/85 text-slate-950 shadow-lg shadow-sky-500/20 transition hover:from-sky-300 hover:to-cyan-400"
          >
            <Link href="/auth?mode=signup" onClick={onClose} className="flex flex-1 items-center justify-center gap-2">
              <span className="flex-1 text-sm font-semibold">Start building</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>

        <div className="flex-1 rounded-2xl mx-2">
          <div className="divide-y divide-white/8 px-4">
            {mobileLinks.map((item) => {
              if ("children" in item) {
                const isOpen = expandedSection === item.label;
                return (
                  <div key={item.label} className="px-2 py-4">
                    <button
                      type="button"
                      onClick={() => onToggleSection(item.label)}
                      className="flex w-full items-center justify-between text-left text-lg font-semibold text-slate-50"
                      aria-expanded={isOpen}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-5 w-5 transition-transform ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    <div
                      className={cn(
                        "overflow-hidden transition-all duration-250 ease-out",
                        isOpen ? "mt-2 max-h-[560px] opacity-100" : "max-h-0 opacity-0",
                      )}
                      aria-hidden={!isOpen}
                    >
                      <div
                        className={cn(
                          "space-y-2 px-1 pb-1 pt-1.5 transition-transform duration-250 ease-out",
                          isOpen ? "translate-y-0" : "-translate-y-1",
                          isOpen ? "pointer-events-auto" : "pointer-events-none",
                        )}
                      >
                        {item.children && item.children.map((child) => (
                          <Link
                            key={child.title}
                            href={child.href}
                            className="block rounded-lg px-2 py-2 text-sm font-semibold text-slate-400 transition hover:bg-white/5 hover:text-white"
                            onClick={onClose}
                          >
                            {child.title}
                          </Link>
                        ))}
                        <Link
                          href="#"
                          className="group flex items-center justify-between rounded-lg px-2 py-3 text-sm font-semibold text-slate-400 transition hover:bg-white/5 hover:text-white"
                          onClick={onClose}
                        >
                          <span>View example blocks</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href ?? "#"}
                  className="block px-2 py-4 text-lg font-semibold text-slate-50 transition hover:bg-white/5"
                  onClick={onClose}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderShell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex h-14 md:h-13 w-full max-w-6xl items-center gap-3 rounded-full bg-[#1f242b]/90 px-4 shadow-[0_10px_40px_-28px_rgba(0,0,0,0.85)] backdrop-blur-md",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function HeaderBar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [drawerShown, setDrawerShown] = useState(false);
  const mobileOpenRef = useRef(mobileOpen);
  const closedByBreakpoint = useRef(false);
  const drawerAnimMs = 420;
   const drawerHideTimer = useRef<number | null>(null);
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  const closeDrawerVisible = useCallback(() => {
    if (drawerHideTimer.current) window.clearTimeout(drawerHideTimer.current);
    drawerHideTimer.current = window.setTimeout(() => setDrawerVisible(false), drawerAnimMs);
  }, [drawerAnimMs]);

  const setMobileOpenState = useCallback(
    (next: boolean) => {
      mobileOpenRef.current = next;
      setMobileOpen(next);
      if (next) {
        document.body.classList.add("overflow-hidden");
        setExpandedSection(null);
        setDrawerVisible(true);
        requestAnimationFrame(() => setDrawerShown(true));
      } else {
        document.body.classList.remove("overflow-hidden");
        setDrawerShown(false);
        closeDrawerVisible();
      }
    },
    [closeDrawerVisible],
  );

  useEffect(() => {
    if (isDesktop) {
      if (mobileOpenRef.current) {
        closedByBreakpoint.current = true;
        requestAnimationFrame(() => setMobileOpenState(false));
      }
    } else if (closedByBreakpoint.current) {
      requestAnimationFrame(() => {
        setMobileOpenState(true);
        closedByBreakpoint.current = false;
      });
    }
  }, [isDesktop, setMobileOpenState]);

  useEffect(() => {
    return () => {
      document.body.classList.remove("overflow-hidden");
      if (drawerHideTimer.current) window.clearTimeout(drawerHideTimer.current);
    };
  }, []);

  type MobileLink =
    | { label: string; href: string }
    | { label: string; children: typeof solutions };

  const mobileLinks: MobileLink[] = [
    { label: "Solutions", children: solutions },
    ...navLinks,
  ];

  return (
    <header className="fixed inset-x-0 top-4 md:top-5 z-50">
      <div className="mx-auto max-w-6xl px-4 pt-0.5">
        <HeaderShell className="md:h-12 md:gap-5 md:px-4 w-full justify-between">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="group flex items-center gap-2 cursor-pointer"
            aria-label="Reload soldar.io"
          >
            <Logo
              size={28}
              className="cursor-pointer"
              markClassName="transition-transform duration-200 group-hover:scale-120"
              glowClassName="animate-pulse"
            />
          </button>

          <DesktopNav />
          <DesktopActions />

          <div className="ml-auto flex flex-1 items-center justify-end lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpenState(!mobileOpen)}
              className="inline-flex h-10 w-10 items-center justify-center text-slate-100 transition hover:scale-105"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              <span className="relative block h-5 w-5">
                {/* hamburger lines */}
                <span
                  className={cn(
                    "absolute left-[3px] h-[2px] w-[17px] rounded-full bg-slate-100 transition-all duration-500 ease-out",
                    mobileOpen ? "top-1/2 -translate-y-1/2 scale-x-50 opacity-0" : "top-[3px] scale-x-100 opacity-100 rotate-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-[3px] h-[2px] w-[17px] rounded-full bg-slate-100 transition-all duration-500 ease-out",
                    mobileOpen ? "top-1/2 -translate-y-1/2 scale-x-50 opacity-0" : "top-[9px] scale-x-100 opacity-100 rotate-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-[3px] h-[2px] w-[17px] rounded-full bg-slate-100 transition-all duration-500 ease-out",
                    mobileOpen ? "top-1/2 -translate-y-1/2 scale-x-50 opacity-0" : "bottom-[3px] scale-x-100 opacity-100 rotate-0",
                  )}
                />
                {/* cross lines */}
                <span
                  className={cn(
                    "absolute left-[1px] top-1/2 h-[2px] w-[19px] -translate-y-1/2 rounded-full bg-slate-100 transition-all duration-500 ease-out",
                    mobileOpen ? "opacity-100 rotate-45 scale-100" : "opacity-0 rotate-0 scale-75",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-[1px] top-1/2 h-[2px] w-[19px] -translate-y-1/2 rounded-full bg-slate-100 transition-all duration-500 ease-out",
                    mobileOpen ? "opacity-100 -rotate-45 scale-100" : "opacity-0 rotate-0 scale-75",
                  )}
                />
              </span>
            </button>
          </div>
        </HeaderShell>
      </div>

      <MobileDrawer
        open={drawerVisible}
        shown={drawerShown}
        mobileLinks={mobileLinks}
        expandedSection={expandedSection}
        onToggleSection={(label) =>
          setExpandedSection((prev) => (prev === label ? null : label))
        }
        onClose={() => setMobileOpenState(false)}
      />
    </header>
  );
}
