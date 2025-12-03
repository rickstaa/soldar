"use client";

import Link from "next/link";
import { useMemo, useState, useEffect } from "react";
import {
  Activity,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Loader2,
  Play,
  Send,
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

type Solution = (typeof solutionsRegistry)[number];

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

  if (solution.id === "llm") {
    return <LlmSolutionPage solution={solution} />;
  }

  return <GeneralSolutionPage solution={solution} />;
}

function GeneralSolutionPage({ solution }: { solution: Solution }) {
  const [sourceUrl, setSourceUrl] = useState("rtmp://demo.soldar.io/live/studio-42");
  const [assetUrl, setAssetUrl] = useState("https://assets.soldar.io/reference/body-mesh.glb");
  const [notes, setNotes] = useState("Align subject to rig, keep torsos centered, emit 3D transforms + keyframes.");
  const [status, setStatus] = useState<"idle" | "running" | "complete">("idle");
  const [resultText, setResultText] = useState("Waiting to run. Configure inputs and hit Run demo.");
  const [logs, setLogs] = useState<LogEntry[]>([
    { id: 1, label: "Ready for input", meta: "latency target < 120ms", tone: "info" },
    { id: 2, label: "GPU pool warm", meta: "2 nodes | 16GB VRAM each", tone: "success" },
  ]);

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
          className="rounded-full border border-white/12 bg-white/10 px-3 py-2 text-sm text-white hover:border-white/30 hover:bg-white/15"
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
              {solution.partner && (
                <Badge className="bg-amber-400/20 text-amber-50 border-amber-200/40">
                  {solution.partner}
                </Badge>
              )}
              <Badge variant="category">{solution.type.replace(/-/g, " ")}</Badge>
              <Badge variant="value" className="bg-sky-500/15 text-sky-200 border-white/20">
                {solution.group === "async" ? "Async" : solution.group}
              </Badge>
            </div>
            {solution.partner && (
              <p className="text-xs text-amber-100/80">
                Built in partnership with {solution.partner}.
              </p>
            )}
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

type LlmLog = {
  id: number;
  label: string;
  meta?: string;
};

type PlaygroundTab = "playground" | "api" | "activity";

function LlmSolutionPage({ solution }: { solution: Solution }) {
  const [tab, setTab] = useState<PlaygroundTab>("playground");
  const [systemPrompt, setSystemPrompt] = useState("You are a fast media assistant. Keep answers concise and actionable.");
  const [prompt, setPrompt] = useState("Summarize the latest live transcript into 3 bullet points and a call-to-action.");
  const [model, setModel] = useState("meta-llama/Meta-Llama-3.1-8B-Instruct");
  const [temperature, setTemperature] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(256);
  const [stream, setStream] = useState(true);
  const [isRunning, setIsRunning] = useState(false);
  const [responseText, setResponseText] = useState("Tokens will stream here.");
  const [logs, setLogs] = useState<LlmLog[]>([
    { id: 1, label: "Gateway warm", meta: "dream-gateway.livepeer.cloud" },
    { id: 2, label: "OpenAI compatible", meta: "POST /llm" },
  ]);

  const quickPrompts = [
    "Write a 2-sentence show description from this live transcript.",
    "Generate 3 clipped title ideas and hashtags for social.",
    "Create a safety summary for this stream: key risks + why.",
  ];

  const addLog = (label: string, meta?: string) => {
    setLogs((prev) => [{ id: Date.now(), label, meta }, ...prev].slice(0, 6));
  };

  const handleRun = async () => {
    if (isRunning) return;

    setIsRunning(true);
    setResponseText("");
    addLog("Sending request", stream ? "stream: true (SSE)" : "single JSON");

    const payload = {
      model: model || undefined,
      temperature,
      max_tokens: maxTokens,
      stream,
      messages: [
        ...(systemPrompt.trim()
          ? [
              {
                role: "system",
                content: systemPrompt.trim(),
              } as const,
            ]
          : []),
        { role: "user", content: prompt.trim() || "Say hello" } as const,
      ],
    };

    const headers: Record<string, string> = { "Content-Type": "application/json" };

    try {
      const res = await fetch("https://dream-gateway.livepeer.cloud/llm", {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(errorText || `Request failed with ${res.status}`);
      }

      if (stream && res.body) {
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          const segments = buffer.split("\n\n");
          buffer = segments.pop() ?? "";

          segments.forEach((segment) => {
            segment
              .split("\n")
              .filter((line) => line.startsWith("data:"))
              .forEach((line) => {
                const dataStr = line.replace(/^data:\s*/, "");
                if (!dataStr || dataStr === "[DONE]") return;
                try {
                  const parsed = JSON.parse(dataStr);
                  const delta = parsed?.choices?.[0]?.delta?.content ?? "";
                  if (delta) {
                    setResponseText((prev) => prev + delta);
                  }
                  const finish = parsed?.choices?.[0]?.finish_reason;
                  if (finish) {
                    addLog("Stream closed", finish);
                  }
                } catch {
                  // ignore malformed SSE line
                }
              });
          });
        }
      } else {
        const data = await res.json();
        const content =
          data?.choices?.[0]?.message?.content ||
          (typeof data === "object" ? JSON.stringify(data, null, 2) : String(data));
        setResponseText(content);
      }

      addLog("Response received", stream ? "streamed tokens" : "single chunk");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error";
      setResponseText(`Error: ${message}`);
      addLog("Request failed", message);
    } finally {
      setIsRunning(false);
    }
  };

  const curlSnippet = useMemo(
    () =>
      `curl -X POST https://dream-gateway.livepeer.cloud/llm \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "${model || ""}",
    "temperature": ${temperature.toFixed(2)},
    "max_tokens": ${maxTokens},
    "stream": ${stream},
    "messages": [
      { "role": "system", "content": "${systemPrompt.replace(/"/g, '\\"')}" },
      { "role": "user", "content": "${prompt.replace(/"/g, '\\"')}" }
    ]
  }'`,
    [maxTokens, model, prompt, stream, systemPrompt, temperature],
  );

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
        <div className="flex items-center gap-2">
          <Button
            asChild
            variant="ghost"
            className="rounded-full border border-white/15 bg-white/10 px-3 py-2 text-sm text-white transition hover:border-white/30 hover:bg-white/20 hover:text-white"
          >
            <Link href="/docs">
              View docs
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      <Card className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0a0d14] via-[#0b1018] to-[#05070d] shadow-[0_30px_90px_-70px_rgba(0,0,0,1)]">
        <div
          className="relative flex flex-col gap-4 border-b border-white/10 px-6 pb-6 pt-8 md:flex-row md:items-center md:justify-between"
          style={{
            backgroundImage:
              "radial-gradient(120% 100% at 20% 10%, rgba(255,255,255,0.015), transparent 60%), radial-gradient(150% 120% at 80% 0%, rgba(140,150,180,0.035), transparent 55%)",
            backgroundBlendMode: "screen",
          }}
        >
          {solution.image && (
            <div
              className="pointer-events-none absolute inset-0 opacity-72"
              style={{
                backgroundImage: `linear-gradient(180deg, rgba(5,7,12,0.05), rgba(5,7,12,0.28)), url(${solution.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                filter: "saturate(1.1)",
              }}
            />
          )}
          <div className="relative z-10 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.18em] text-slate-200/80">LLM playground</p>
            <h1 className="text-2xl font-semibold text-white sm:text-3xl">LLM</h1>
            <p className="max-w-3xl text-sm text-slate-200/90">{solution.description}</p>
            <div className="flex flex-wrap gap-2">
              <Badge className="rounded-full bg-slate-800/70 text-slate-100 border-white/20 px-3 py-1 text-xs">
                Async
              </Badge>
            </div>
          </div>
        <div className="relative z-10 rounded-xl border border-white/12 bg-[#0f141e] px-4 py-3 text-sm text-slate-100 shadow-sm shadow-black/30">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-slate-100" />
              <span className="font-medium">POST /api/solutions/llm</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-b border-white/10 px-6 py-3">
          {(["playground", "api", "activity"] as PlaygroundTab[]).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setTab(value)}
              className={cn(
                "rounded-full px-3 py-1.5 text-sm capitalize transition",
                tab === value
                  ? "bg-white/12 text-white shadow-[0_10px_40px_-30px_rgba(0,0,0,0.5)] border border-white/20"
                  : "text-slate-300 hover:bg-white/10",
              )}
            >
              {value}
            </button>
          ))}
        </div>

        {tab === "playground" && (
          <div className="px-6 pb-7 pt-5">
            <div className="grid gap-7 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="space-y-5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[12px] text-slate-300/80">
                    <span className="uppercase tracking-[0.14em] text-slate-300/70">System</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-400">Model</span>
                      <Input
                        value={model}
                        onChange={(event) => setModel(event.target.value)}
                        className="h-8 w-65 rounded-md border-white/15 bg-white/5 px-2 text-xs"
                        placeholder="auto"
                      />
                    </div>
                  </div>
                  <textarea
                    value={systemPrompt}
                    onChange={(event) => setSystemPrompt(event.target.value)}
                    rows={2}
                    className="w-full rounded-md border border-white/12 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400/50 focus:ring-offset-0"
                  />
                </div>

                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-slate-300/80">
                      <span className="uppercase tracking-[0.14em] text-slate-300/70">Prompt</span>
                      <div className="flex flex-wrap gap-1">
                        {quickPrompts.map((item) => (
                          <button
                          key={item}
                          type="button"
                          onClick={() => setPrompt(item)}
                          className="rounded-full border border-white/12 bg-white/5 px-2.5 py-1 text-[11px] text-slate-100 transition hover:border-white/20 hover:bg-white/10"
                        >
                          {item.length > 28 ? `${item.slice(0, 28)}…` : item}
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea
                    value={prompt}
                    onChange={(event) => setPrompt(event.target.value)}
                    rows={6}
                    className="w-full rounded-md border border-white/12 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400/50 focus:ring-offset-0"
                    placeholder="Ask the LLM..."
                  />
                </div>

                <div className="h-px bg-white/10" />

                <div className="grid gap-3 md:grid-cols-2">
                  <div className="rounded-md border border-white/10 bg-transparent px-3 py-3">
                    <div className="flex items-center justify-between text-xs text-slate-300">
                      <span>Temperature</span>
                      <span className="font-mono text-[11px] text-slate-200">{temperature.toFixed(2)}</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={temperature}
                      onChange={(event) => setTemperature(parseFloat(event.target.value))}
                      className="mt-2 w-full accent-sky-400"
                    />
                  </div>
                  <div className="rounded-md border border-white/10 bg-transparent px-3 py-3">
                    <div className="flex items-center justify-between text-xs text-slate-300">
                      <span>Max tokens</span>
                      <Input
                        type="number"
                        value={maxTokens}
                        onChange={(event) => setMaxTokens(Number(event.target.value) || 0)}
                        className="h-8 w-20 rounded-md border-white/15 bg-black/20 px-2 text-xs"
                      />
                    </div>
                    <label className="mt-2 flex items-center gap-2 text-xs text-slate-300">
                      <input
                        type="checkbox"
                        checked={stream}
                        onChange={(event) => setStream(event.target.checked)}
                        className="h-4 w-4 accent-sky-400"
                      />
                      Stream tokens (SSE)
                    </label>
                  </div>
                </div>

                <div className="h-px bg-white/10" />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <Activity className="h-4 w-4 text-slate-200" />
                    <span>{stream ? "Streaming SSE" : "Single JSON"} · Playground</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="ghost"
                      className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white hover:border-white/20 hover:bg-white/10"
                      onClick={() => {
                        setPrompt("");
                        setResponseText("Tokens will stream here.");
                      }}
                    >
                      Reset
                    </Button>
                    <Button
                      type="button"
                      className="rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-white shadow-[0_16px_40px_-25px_rgba(56,189,248,0.8)] transition hover:bg-sky-400 disabled:opacity-50"
                      onClick={handleRun}
                      disabled={isRunning}
                    >
                      {isRunning ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                      {isRunning ? "Running..." : "Run request"}
                    </Button>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <div className="rounded-2xl border border-white/12 bg-black/35 px-4 py-4">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="space-y-0.5">
                      <p className="text-[12px] uppercase tracking-[0.14em] text-slate-300/80">Result</p>
                      <p className="text-sm text-slate-300">Streaming from Livepeer gateway</p>
                    </div>
                    <span
                      className={cn(
                        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium border",
                        isRunning ? "border-amber-200/25 bg-amber-400/10 text-amber-100" : "border-white/15 bg-white/5 text-slate-200",
                      )}
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      {isRunning ? "Running" : "Idle"}
                    </span>
                  </div>
                  <div className="min-h-[280px] rounded-md border border-white/10 bg-black/45 p-3 font-mono text-sm text-slate-100 shadow-inner shadow-black/30">
                    <pre className="whitespace-pre-wrap break-words">{responseText}</pre>
                  </div>
                </div>
                <div className="rounded-md border border-white/10 bg-white/10 px-4 py-3 text-xs text-slate-300">
                  <div className="flex items-center gap-2 text-slate-200">
                    <Sparkles className="h-4 w-4 text-slate-200" />
                    <span>Playground requests are free but rate limited; production use needs a bearer token and enough credits.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "api" && (
          <div className="space-y-4 px-5 pb-6 pt-4">
            <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
              <p className="text-xs uppercase tracking-[0.16em] text-slate-400">cURL</p>
              <pre className="mt-2 whitespace-pre-wrap break-words font-mono text-sm text-slate-100">{curlSnippet}</pre>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-black/15 px-3 py-3">
                <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Endpoint</p>
                <p className="text-sm text-slate-100">POST /llm</p>
                <p className="text-xs text-slate-400">OpenAI chat/completions compatible.</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/15 px-3 py-3">
                <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Streaming</p>
                <p className="text-sm text-slate-100">Server-sent events</p>
                <p className="text-xs text-slate-400">Set "stream": true to receive tokens.</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/15 px-3 py-3">
                <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Auth</p>
                <p className="text-sm text-slate-100">Bearer token</p>
                <p className="text-xs text-slate-400">Livepeer Studio gateway recommended.</p>
              </div>
            </div>
          </div>
        )}

        {tab === "activity" && (
          <div className="space-y-2 px-4 pb-5 pt-4">
            {logs.map((log) => (
              <div
                key={log.id}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200"
              >
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-sky-300" />
                  <span>{log.label}</span>
                </div>
                {log.meta && <span className="text-xs text-slate-400">{log.meta}</span>}
              </div>
            ))}
            {logs.length === 0 && (
              <div className="rounded-xl border border-dashed border-white/10 bg-white/5 px-4 py-3 text-center text-sm text-slate-300">
                No activity yet. Run a request to see gateway events.
              </div>
            )}
          </div>
        )}
      </Card>
    </div>
  );
}
