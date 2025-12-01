"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Settings, BarChart3, Blocks, Workflow, CreditCard } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";

import "@/app/globals.css";
import { getFirebaseAuth } from "@/lib/firebase";

const nav = [
  { title: "Builder", href: "/dashboard", icon: Workflow },
  { title: "Solutions", href: "/dashboard/solutions", icon: Blocks },
  { title: "Monitoring", href: "/dashboard/monitoring", icon: BarChart3 },
  { title: "Billing", href: "/dashboard/billing", icon: CreditCard },
  { title: "Settings", href: "/dashboard/settings", icon: Settings },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [checkedAuth, setCheckedAuth] = useState(false);

  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!auth) {
      router.replace("/auth?mode=login");
      return;
    }
    const unsub = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.replace("/auth?mode=login");
      } else {
        setCheckedAuth(true);
      }
    });
    return () => unsub();
  }, [router]);

  if (!checkedAuth) {
    return <div className="min-h-screen bg-gradient-to-b from-[#070c16] via-[#050811] to-[#03050a]" />;
  }
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#070c16] via-[#050811] to-[#03050a] text-white">
      <div className="mx-auto flex max-w-6xl gap-6 px-4 py-8 sm:px-6 lg:px-8">
        <aside className="hidden w-56 shrink-0 rounded-2xl border border-white/8 bg-white/5 p-4 shadow-[0_20px_60px_-45px_rgba(0,0,0,0.8)] lg:block">
          <div className="mb-6 space-y-1">
            <p className="text-sm text-slate-300">Soldar dashboard</p>
            <p className="text-lg font-semibold text-white">Realtime AI</p>
          </div>
          <nav className="space-y-1">
            {nav.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition hover:bg-white/10 ${
                    isActive ? "bg-white/10 text-white" : "text-slate-300"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  <Icon className="h-4 w-4" />
                  {item.title}
                </Link>
              );
            })}
          </nav>
        </aside>
        <main className="flex-1 space-y-6">
          {children}
        </main>
      </div>
    </div>
  );
}
