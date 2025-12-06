"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Settings,
  BarChart3,
  Blocks,
  Workflow,
  CreditCard,
  LayoutDashboard,
  ChevronsLeft,
  ChevronsRight,
  Menu,
  Loader2,
  BookOpen,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";

import "@/app/globals.css";
import { Button } from "@/components/ui/button";
import { getFirebaseAuth } from "@/lib/firebase";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const navSections = [
  {
    title: "Workspace",
    items: [
      { title: "Overview", href: "/dashboard", icon: LayoutDashboard },
      { title: "Solutions", href: "/dashboard/solutions", icon: Blocks },
      { title: "Builder", href: "/dashboard/builder", icon: Workflow },
    ],
  },
  {
    title: "Operations",
    items: [
      { title: "Monitoring", href: "/dashboard/monitoring", icon: BarChart3 },
      { title: "Billing", href: "/dashboard/billing", icon: CreditCard },
    ],
  },
  {
    title: "Management",
    items: [{ title: "Settings", href: "/dashboard/settings", icon: Settings }],
  },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const auth = useMemo(() => getFirebaseAuth(), []);
  const [authState, setAuthState] = useState<"checking" | "authed" | "redirecting">(
    auth ? "checking" : "redirecting",
  );
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mobileState, setMobileState] = useState({ open: false, path: pathname });

  useEffect(() => {
    if (!auth) {
      router.replace("/auth?mode=login");
      return;
    }
    const unsub = onAuthStateChanged(auth, (user) => {
      if (!user) {
        setAuthState("redirecting");
        router.replace("/auth?mode=login");
      } else {
        setAuthState("authed");
      }
    });
    return () => unsub();
  }, [auth, router]);

  const isMobileOpen = mobileState.open && mobileState.path === pathname;
  const isBuilder = pathname.startsWith("/dashboard/builder");

  const sidebarContent = useMemo(
    () => (
      <div
        className={cn(
          "flex h-full flex-col py-2",
          isCollapsed ? "gap-4 px-2 pt-1" : "gap-7 px-3 pt-5",
        )}
      >
        <div
          className={cn(
            "relative flex items-center pr-3 overflow-hidden mb-2",
            isCollapsed ? "min-h-[38px] justify-center" : "min-h-[50px] justify-start",
          )}
        >
          <Link
            href="/"
            className="group flex items-center gap-3 rounded-xl px-1 py-1 transition hover:text-white"
            aria-label="Back to main site"
            aria-hidden={isCollapsed}
            style={isCollapsed ? { opacity: 0, pointerEvents: "none" } : undefined}
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-white shadow-inner shadow-black/20 transition duration-200 group-hover:scale-105">
              <Image
                src="/cube.png"
                alt={siteConfig.name}
                width={22}
                height={22}
                priority
                className="transition-transform duration-200 group-hover:scale-110"
              />
            </div>
            <div className="leading-tight">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">{siteConfig.name}</p>
              <p className="text-sm font-semibold text-white">Dashboard</p>
            </div>
          </Link>
        </div>

        <nav className={cn(isCollapsed ? "space-y-6" : "space-y-4")}>
          {navSections.map((section) => (
            <div key={section.title} className="space-y-2">
              {!isCollapsed && (
                <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                  {section.title}
                </p>
              )}
              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isOverview = item.href === "/dashboard";
                  const isActive = isOverview
                    ? pathname === item.href
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      className={cn(
                        "group flex items-center gap-3 rounded-xl px-2.5 py-1.5 text-sm font-medium transition",
                        isActive
                          ? "border border-white/10 bg-white/10 text-white shadow-[0_10px_30px_-25px_rgba(0,0,0,0.9)]"
                          : "text-slate-300 hover:bg-white/5 hover:text-white",
                        isCollapsed ? "justify-center" : "justify-start",
                      )}
                      aria-current={isActive ? "page" : undefined}
                      aria-label={isCollapsed ? item.title : undefined}
                    >
                      <Icon className={cn("h-[19px] w-[19px]", isActive ? "text-sky-300" : "text-slate-300")} />
                      {!isCollapsed && <span className="truncate">{item.title}</span>}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>
    ),
    [isCollapsed, pathname],
  );

  const sidebarDocs = isCollapsed ? (
    <Link
      href="/docs"
      className="group inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/12 bg-white/5 text-sky-200 transition-all duration-200 hover:-translate-y-[1px] hover:border-white/30 hover:bg-white/10 hover:text-white hover:shadow-[0_14px_40px_-30px_rgba(56,189,248,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
      aria-label="Open docs"
    >
      <BookOpen className="h-5 w-5" />
    </Link>
  ) : (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-[0_18px_60px_-50px_rgba(0,0,0,0.9)] transition-all">
      <div className="flex items-center gap-3">
        <BookOpen className="h-5 w-5 text-sky-300" />
        <div>
          <p className="text-sm font-semibold text-white">Docs & guides</p>
          <p className="text-xs text-slate-300">See how to deploy realtime media flows in minutes.</p>
        </div>
      </div>
      <Button
        asChild
        variant="secondary"
        className="mt-3 w-full justify-center rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white transition-all duration-200 hover:-translate-y-[2px] hover:border-white/25 hover:bg-white/15 hover:text-white hover:shadow-[0_16px_50px_-32px_rgba(56,189,248,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 active:translate-y-[1px]"
      >
        <Link href="/docs">Open docs</Link>
      </Button>
    </div>
  );

  if (authState !== "authed") {
    return (
      <div className="relative flex min-h-screen items-center justify-center bg-gradient-to-b from-[#070c16] via-[#050811] to-[#03050a]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.08),transparent_35%),radial-gradient(circle_at_80%_10%,rgba(59,130,246,0.08),transparent_30%),radial-gradient(circle_at_50%_70%,rgba(14,165,233,0.08),transparent_35%)]" />
        <div className="relative flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white">
          <Loader2 className="h-4 w-4 animate-spin text-sky-300" />
          <div>
            <p className="text-sm font-semibold">
              {authState === "redirecting" ? "Redirecting to sign in" : "Loading your dashboard"}
            </p>
            <p className="text-xs text-slate-300">
              {authState === "redirecting"
                ? "Checking your session and sending you to sign in."
                : "Verifying your session and fetching workspace data."}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative min-h-screen bg-gradient-to-b from-[#070c16] via-[#050811] to-[#03050a] text-white"
      style={{ scrollbarGutter: "stable" }}
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.85]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.08),transparent_35%),radial-gradient(circle_at_80%_10%,rgba(59,130,246,0.08),transparent_30%),radial-gradient(circle_at_50%_70%,rgba(14,165,233,0.08),transparent_35%)]" />
      </div>
      <div className="relative z-10 flex min-h-screen">
        {/* Mobile sidebar */}
        <div
          className={cn(
            "fixed inset-0 z-30 bg-black/50 backdrop-blur-sm transition-opacity lg:hidden",
            isMobileOpen ? "opacity-100" : "pointer-events-none opacity-0",
          )}
          onClick={() => setMobileState((prev) => ({ ...prev, open: false }))}
        />
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-40 w-72 border-r border-white/10 bg-[#0a0f18]/95 shadow-[0_25px_80px_-50px_rgba(0,0,0,0.9)] transition-transform lg:hidden",
            isMobileOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="flex h-full flex-col">
            <div className="flex-1 overflow-y-auto px-0.5">{sidebarContent}</div>
            <div className="px-2 pb-3">{sidebarDocs}</div>
          </div>
        </aside>

        {/* Desktop sidebar */}
        <aside
          className={cn(
            "relative hidden border-r border-white/10 bg-[#0a0f18]/80 shadow-[0_25px_80px_-50px_rgba(0,0,0,0.9)] transition-[width] duration-300 lg:block",
            isCollapsed ? "w-[4rem]" : "w-72",
          )}
        >
          <div className="absolute right-0 top-5 z-20 translate-x-1/2">
            <button
              type="button"
              onClick={() => setIsCollapsed((prev) => !prev)}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-100 shadow-[0_10px_30px_-26px_rgba(0,0,0,0.9)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-[1px] hover:border-white/30 hover:bg-white/10 hover:text-white hover:shadow-[0_16px_40px_-32px_rgba(56,189,248,0.5)] active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
              aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {isCollapsed ? <ChevronsRight className="h-4 w-4" /> : <ChevronsLeft className="h-4 w-4" />}
            </button>
          </div>
          <div className="flex h-full flex-col">
            <div className="flex-1 overflow-y-auto px-0.5">{sidebarContent}</div>
            <div className="px-4 pb-4">{sidebarDocs}</div>
          </div>
        </aside>

        <div className="flex flex-1 flex-col">
          <div className="flex items-center justify-between border-b border-white/5 px-4 py-4 lg:hidden">
            <button
              type="button"
          onClick={() => setMobileState({ open: true, path: pathname })}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white shadow-[0_10px_30px_-25px_rgba(0,0,0,0.8)]"
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-xl px-1 py-1 transition hover:text-white"
          aria-label="Back to main site"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-white shadow-inner shadow-black/20 transition duration-200 group-hover:scale-105">
            <Image
              src="/cube.png"
              alt={siteConfig.name}
              width={20}
              height={20}
              priority
              className="transition-transform duration-200 group-hover:scale-110"
            />
          </div>
          <div className="leading-tight text-left">
            <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400">{siteConfig.name}</p>
            <p className="text-sm font-semibold text-white">Dashboard</p>
          </div>
        </Link>
      </div>
      <main className="flex-1 px-4 py-6 sm:px-6 lg:px-10">
        {isBuilder ? (
          <div className="h-full w-full">{children}</div>
        ) : (
              <div className="mx-auto w-full max-w-6xl space-y-6">{children}</div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
