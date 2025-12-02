"use client";

import Link from "next/link";
import { useMemo, useState, useEffect } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Play,
  Sparkles,
  Wand2,
} from "lucide-react";
import { useParams, useRouter } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardTitle } from "@/components/ui/shad-card";
import { solutionsRegistry } from "@/data/solutions";
import { cn } from "@/lib/utils";

type LogEntry = {
  id: number;
  label: string;
  meta?: string;
  tone?: "info" | "success" | "warn";
};

export const dynamic = "force-dynamic";

export default function SolutionDetailPage() {
  const params = useParams<{ id?: string }>();
  const currentId = params?.id ?? "";
  const solution = solutionsRegistry.find((item) => item.id === currentId);
  const router = useRouter();
  const fallbackSolutionId = solutionsRegistry[0]?.id;

  const [sourceUrl, setSourceUrl] = useState("rtmp://demo.soldar.io/live/studio-42");
  const [assetUrl, setAssetUrl] = useState("https://assets.soldar.io/reference/body-mesh.glb");
  const [notes, setNotes] = useState("Align subject to rig, keep torsos centered, emit 3D transforms + keyframes.");
  const [status, setStatus] = useState<"idle" | "running" | "complete">("idle");
  const [resultText, setResultText] = useState("Waiting to run. Configure inputs and hit Run demo.");
  const [logs, setLogs] = useState<LogEntry[]>([
    { id: 1, label: "Ready for input", meta: "latency target < 120ms", tone: "info" },
    { id: 2, label: "GPU pool warm", meta: "2 nodes | 16GB VRAM each", tone: "success" },
  ]);

  useEffect(() => {
    if (!solution && fallbackSolutionId) {
      router.replace(`/dashboard/solutions/${fallbackSolutionId}`);
    }
  }, [fallbackSolutionId, router, solution]);

  if (!solution) {
    return (
      <div className="flex min-h-full flex-col items-center justify-center gap-3 text-white">
        <p className="text-sm uppercase tracking-[0.18em] text-slate-400">Solution not found</p>
        <p className="text-2xl font-semibold">Unknown solution id: {currentId}</p>
        <Button
          asChild
          className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm text-white hover:border-white/30 hover:bg-white/10"
        >
          <Link href="/dashboard/solutions">Back to solutions</Link>
        </Button>
      </div>
    );
  }

  const statusCopy = {
    idle: "Idle",
    running: "Running dry-run",
    complete: "Complete",
  }[status];

  const apiSnippet = useMemo(
    () =>
      `curl -X POST https://api.soldar.io${solution.endpoint} \\
  -H "Authorization: Bearer $SOLDAR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "ingest_url": "${sourceUrl}",
    "reference_asset": "${assetUrl}",
    "instructions": "${notes}"
  }'`,
    [assetUrl, notes, solution.endpoint, sourceUrl],
  );

  const handleRun = () => {
    setStatus("running");
    setResultText("Streaming frames and aligning mesh…");
    setLogs((prev) => [
      ...prev,
      { id: Date.now(), label: "Run triggered", meta: "dry-run payload captured", tone: "info" },
    ]);

    setTimeout(() => {
      setStatus("complete");
      setResultText(
        [
          "{",
          '  "status": "complete",',
          '  "latency_ms": 87,',
          '  "frames": [',
          '    { "id": "1243", "pose": "aligned", "confidence": 0.93 },',
          '    { "id": "1244", "pose": "aligned", "confidence": 0.91 }',
          "  ],",
          '  "webhook": "https://demo.soldar.io/hooks/mesh-events"',
          "}",
        ].join("\n"),
      );
      setLogs((prev) => [
        ...prev,
        { id: Date.now() + 1, label: "Alignment finished", meta: "2 keyframes published", tone: "success" },
      ]);
    }, 900);
  };

  const resetForm = () => {
    setSourceUrl("rtmp://demo.soldar.io/live/studio-42");
    setAssetUrl("https://assets.soldar.io/reference/body-mesh.glb");
    setNotes("Align subject to rig, keep torsos centered, emit 3D transforms + keyframes.");
    setStatus("idle");
    setResultText("Waiting to run. Configure inputs and hit Run demo.");
    setLogs([
      { id: 1, label: "Ready for input", meta: "latency target < 120ms", tone: "info" },
      { id: 2, label: "GPU pool warm", meta: "2 nodes | 16GB VRAM each", tone: "success" },
    ]);
  };

  return (
    <div className="flex min-h-full flex-col gap-5 text-white">
      <div className="flex items-center justify-between">
        <Link
          href="/dashboard/solutions"
          className="inline-flex items-center gap-2 text-sm text-slate-200 transition hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to solutions
        </Link>
        <Button
          asChild
          variant="ghost"
          className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white hover:border-white/25 hover:bg-white/10"
        >
          <Link href="/docs">
            View docs
            <ArrowUpRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0a0f1f] via-[#0b1224] to-[#060a15] px-6 py-7 shadow-[0_30px_100px_-60px_rgba(0,0,0,1)]">
        {solution.image && (
          <div
            className="pointer-events-none absolute inset-0 opacity-35"
            style={{
              backgroundImage: `linear-gradient(135deg, rgba(9,12,24,0.9), rgba(5,7,15,0.9)), url(${solution.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              filter: "blur(6px)",
              maskImage: "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.9) 45%, rgba(0,0,0,1) 80%)",
            }}
          />
        )}

        <div className="relative flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.2em] text-sky-300/80">
              <span>Solution</span>
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-slate-200">Playground</span>
            </div>
            <h1 className="text-2xl font-semibold leading-tight sm:text-3xl">{solution.title}</h1>
            <p className="max-w-3xl text-sm text-slate-200">{solution.description}</p>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="category">{solution.type.replace(/-/g, " ")}</Badge>
              <Badge
                variant="value"
                className={cn(
                  "border-white/20",
                  solution.group === "partner"
                    ? "bg-amber-400/15 text-amber-100 border-amber-300/30"
                    : "bg-sky-500/15 text-sky-200",
                )}
              >
                {solution.group}
              </Badge>
              {solution.partner && (
                <Badge className="bg-white/5 text-slate-100 border-white/15">
                  Partner: {solution.partner}
                </Badge>
              )}
            </div>
          </div>

          <div className="flex flex-col items-start gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 sm:flex-row sm:items-center sm:gap-4">
            <div className="flex items-center gap-2 text-emerald-200">
              <Sparkles className="h-4 w-4" />
              <span className="font-medium">Realtime ready</span>
            </div>
            <div className="flex items-center gap-2 text-slate-200">
              <Clock3 className="h-4 w-4 text-sky-300" />
              <span className="text-xs uppercase tracking-[0.16em] text-slate-400">Target &lt; 120ms</span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <div className="rounded-xl border border-white/10 bg-black/20 px-4 py-3">
            <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400">Endpoint</p>
            <p className="mt-1 font-mono text-sm text-sky-100">POST {solution.endpoint}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-black/20 px-4 py-3">
            <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400">Best for</p>
            <p className="mt-1 text-sm text-slate-200">Live media + structured outputs</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.1fr)_minmax(360px,0.9fr)]">
        <Card className="overflow-hidden border-white/10 bg-white/5">
          <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
            <CardTitle className="text-base text-white">Playground</CardTitle>
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <Wand2 className="h-4 w-4 text-sky-300" />
              <span>Dry-run only</span>
            </div>
          </div>

          <div className="space-y-4 px-5 pb-5 pt-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-[0.16em] text-slate-400">Stream source</label>
                <Input
                  value={sourceUrl}
                  onChange={(event) => setSourceUrl(event.target.value)}
                  placeholder="rtmp://..."
                  className="bg-white/5"
                />
                <p className="text-xs text-slate-400">Use RTMP or WebRTC ingest; we auto-scale ingest.</p>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-[0.16em] text-slate-400">Reference asset</label>
                <Input
                  value={assetUrl}
                  onChange={(event) => setAssetUrl(event.target.value)}
                  placeholder="https://assets..."
                  className="bg-white/5"
                />
                <p className="text-xs text-slate-400">Attach meshes, prompts, or LUTs you want applied.</p>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-[0.16em] text-slate-400">Instructions</label>
              <textarea
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                rows={4}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-white shadow-inner shadow-black/10 transition focus:outline-none focus:ring-2 focus:ring-sky-400/80 focus:ring-offset-2 focus:ring-offset-[#070a12] placeholder:text-slate-400"
                placeholder="Describe what to align or extract…"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-black/10 px-3 py-3">
                <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Quality</p>
                <p className="text-sm text-slate-100">Balanced</p>
                <p className="text-xs text-slate-400">Good for iterative testing.</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/10 px-3 py-3">
                <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Autoscale</p>
                <p className="text-sm text-slate-100">Enabled</p>
                <p className="text-xs text-slate-400">1-5 concurrent slots.</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/10 px-3 py-3">
                <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Webhook</p>
                <p className="text-sm text-slate-100">demo hook</p>
                <p className="text-xs text-slate-400">Sends frame + metadata.</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <Button
                type="button"
                variant="ghost"
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white hover:border-white/25 hover:bg-white/10"
                onClick={resetForm}
              >
                Reset
              </Button>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  className="rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-white shadow-[0_16px_40px_-25px_rgba(56,189,248,0.8)] transition hover:bg-sky-400"
                  onClick={handleRun}
                  disabled={status === "running"}
                >
                  <Play className="mr-2 h-4 w-4" />
                  Run demo
                </Button>
              </div>
            </div>
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="border-white/10 bg-white/5">
            <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
              <CardTitle className="text-base text-white">Result</CardTitle>
              <span
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium",
                  status === "running"
                    ? "bg-amber-400/20 text-amber-100 border border-amber-200/30"
                    : status === "complete"
                      ? "bg-emerald-400/20 text-emerald-100 border border-emerald-200/30"
                      : "bg-white/5 text-slate-200 border border-white/10",
                )}
              >
                <CheckCircle2 className="h-4 w-4" />
                {statusCopy}
              </span>
            </div>
            <div className="space-y-3 px-5 pb-5 pt-4">
              <div className="rounded-xl border border-white/10 bg-black/30 p-4 font-mono text-sm text-slate-100 shadow-inner shadow-black/20">
                <pre className="whitespace-pre-wrap break-words">{resultText}</pre>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-sky-300" />
                  <span>Preview mode: costs not billed</span>
                </div>
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] uppercase tracking-[0.14em] text-slate-200">
                  Credits est. $0.02/min
                </span>
              </div>
            </div>
          </Card>

          <Card className="border-white/10 bg-white/5">
            <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
              <CardTitle className="text-base text-white">Logs</CardTitle>
              <span className="text-xs text-slate-400">Recent activity</span>
            </div>
            <div className="divide-y divide-white/5 px-5 pb-4 pt-2">
              {logs.map((log) => (
                <div key={log.id} className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-sm text-white">{log.label}</p>
                    {log.meta && <p className="text-xs text-slate-400">{log.meta}</p>}
                  </div>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em]",
                      log.tone === "success"
                        ? "bg-emerald-400/15 text-emerald-100 border border-emerald-200/30"
                        : log.tone === "warn"
                          ? "bg-amber-400/15 text-amber-100 border border-amber-300/30"
                          : "bg-white/5 text-slate-200 border border-white/10",
                    )}
                  >
                    live
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <Card className="border-white/10 bg-white/5">
        <div className="flex flex-col gap-3 border-b border-white/5 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="text-base text-white">API quickstart</CardTitle>
            <p className="text-sm text-slate-300">Use the same payloads in your own services.</p>
          </div>
          <Badge className="bg-white/10 text-slate-200 border-white/15">POST {solution.endpoint}</Badge>
        </div>
        <div className="space-y-4 px-5 pb-5 pt-4">
          <div className="rounded-xl border border-white/10 bg-black/30 p-4 font-mono text-sm text-slate-100 shadow-inner shadow-black/20">
            <pre className="whitespace-pre-wrap break-words">{apiSnippet}</pre>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-black/10 px-3 py-3">
              <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Auth</p>
              <p className="text-sm text-slate-100">Bearer token</p>
              <p className="text-xs text-slate-400">Create keys in Settings → API.</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/10 px-3 py-3">
              <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Response</p>
              <p className="text-sm text-slate-100">JSON + streams</p>
              <p className="text-xs text-slate-400">Receive webhook events per frame.</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/10 px-3 py-3">
              <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Deploy</p>
              <p className="text-sm text-slate-100">Regions</p>
              <p className="text-xs text-slate-400">Auto picks lowest-latency GPU edge.</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
