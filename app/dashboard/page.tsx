"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Plug2, Workflow, Zap } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/ShadCard";
import { Button } from "@/components/ui/Button";
import { getFirebaseAuth } from "@/lib/firebase";
import { cn } from "@/lib/utils";

const quickLinks = [
  { title: "Browse solutions", href: "/dashboard/solutions", icon: Plug2 },
  { title: "New workflow", href: "/dashboard/builder", icon: Workflow },
  { title: "Usage & monitoring", href: "/dashboard/monitoring", icon: Zap },
];

export default function DashboardHome() {
  const auth = useMemo(() => getFirebaseAuth(), []);
  const [isAuthed, setIsAuthed] = useState(false);

  useEffect(() => {
    if (!auth) return;
    const unsub = auth.onAuthStateChanged((user) => setIsAuthed(Boolean(user)));
    return () => unsub();
  }, [auth]);

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-slate-300">Welcome back</p>
          <h1 className="text-2xl font-semibold text-white">Your realtime AI workspace</h1>
          <p className="text-slate-300">Build, deploy, and monitor your media pipelines across the decentralized network.</p>
        </div>
        <Button
          asChild
          className="group mt-2 h-10 rounded-full bg-sky-500 px-4 text-white shadow-md shadow-sky-500/20 transition-all duration-200 hover:scale-[1.01] hover:bg-slate-100 hover:text-slate-900 hover:shadow-lg hover:shadow-sky-400/20 focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b101b] md:mt-0"
        >
          <Link href="/dashboard/builder">
            Create workflow
            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </Button>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        {quickLinks.map((item) => {
          const Icon = item.icon;
          const disabled = !isAuthed && item.title === "Usage & monitoring";
          return (
            <Card key={item.title} className="border border-white/10 bg-white/5 text-white">
              <CardHeader className="flex flex-row items-center gap-3 pb-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                  <Icon className="h-4 w-4" />
                </div>
                <CardTitle className="text-base">{item.title}</CardTitle>
              </CardHeader>
              <CardContent className="pt-0 text-sm text-slate-300">
                {disabled ? (
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    Sign in to view <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                ) : (
                  <Link href={item.href} className="inline-flex items-center gap-1 text-sky-300 hover:text-sky-200">
                    Open <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card
          className={cn(
            "border border-white/10 bg-white/5 text-white",
            !isAuthed && "opacity-60",
          )}
        >
          <CardHeader>
            <CardTitle>Recent runs</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-300">
            {isAuthed ? (
              "No recent jobs yet. Trigger a workflow to see live metrics."
            ) : (
              <span className="text-slate-400">Sign in to view runs and live metrics.</span>
            )}
          </CardContent>
        </Card>
        <Card
          className={cn(
            "border border-white/10 bg-white/5 text-white",
            !isAuthed && "opacity-60",
          )}
        >
          <CardHeader>
            <CardTitle>Billing snapshot</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-300">
            {isAuthed ? (
              "Usage-based billing coming soon. Connect a payment method to get started."
            ) : (
              <span className="text-slate-400">Sign in to view usage and billing details.</span>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
