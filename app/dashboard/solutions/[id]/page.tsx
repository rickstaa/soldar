"use client";

import Link from "next/link";
import { useMemo, useState, useEffect } from "react";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Clock3, Loader2, Play, Send, Sparkles, Wand2 } from "lucide-react";
import { useParams, useRouter } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardTitle } from "@/components/ui/shad-card";
import { demoConfig, demoDefaults } from "@/lib/demo-config";
import { solutionsClient, type SolutionEntry } from "@/lib/solutions-client";
import { cn } from "@/lib/utils";

type Solution = SolutionEntry;

type LogEntry = {
  id: number;
  label: string;
  meta?: string;
  tone?: "info" | "success" | "warn";
};

export const dynamic = "force-dynamic";

/** Solution detail view with async fetch and fallback redirect. */
export default function SolutionDetailPage() {
  const params = useParams<{ id?: string }>();
  const currentId = params?.id ?? "";
  const [solution, setSolution] = useState<Solution | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const fallbackSolutionId = useMemo(() => solutionsClient.all()[0]?.id, []);

  useEffect(() => {
    let cancelled = false;
    solutionsClient
      .fetchById(currentId)
      .then((found) => {
        if (cancelled) return;
        if (!found && fallbackSolutionId) {
          router.replace(`/dashboard/solutions/${fallbackSolutionId}`);
          return;
        }
        setSolution(found ?? null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [currentId, fallbackSolutionId, router]);

  if (loading) {
    return (
      <div className="flex min-h-full flex-col items-center justify-center gap-3 text-white">
        <Loader2 className="h-6 w-6 animate-spin text-sky-300" />
        <p className="text-sm uppercase tracking-[0.18em] text-slate-400">Loading solution</p>
      </div>
    );
  }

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
  const [sourceUrl, setSourceUrl] = useState(demoDefaults.sourceUrl);
  const [assetUrl, setAssetUrl] = useState(demoDefaults.assetUrl);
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
      `curl -X POST ${demoConfig.apiBase}${solution.endpoint} \\
  -H "Authorization: Bearer $${demoConfig.apiKeyEnvVar}" \\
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
          '  "webhook": "${demoDefaults.webhookUrl}"',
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
    setSourceUrl(demoDefaults.sourceUrl);
    setAssetUrl(demoDefaults.assetUrl);
    setNotes("Align subject to rig, keep torsos centered, emit 3D transforms + keyframes.");
    setStatus("idle");
    setResultText("Waiting to run. Configure inputs and hit Run demo.");
    setLogs([
      { id: 1, label: "Ready for input", meta: "latency target < 120ms", tone: "info" },
      { id: 2, label: "GPU pool warm", meta: "2 nodes | 16GB VRAM each", tone: "success" },
    ]);
  };

  return (
    <div className="flex min-h-full flex-col gap-5 overflow-x-hidden text-white">
      <div className="flex flex-wrap items-center justify-between gap-3">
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

        {solution.image && (
          <div className="relative mb-5 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `linear-gradient(180deg, rgba(5,8,17,0.15), rgba(5,8,17,0.85)), url(${solution.image})`,
              }}
            />
            <div className="relative flex h-44 flex-wrap items-end justify-between gap-3 p-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="border-white/25 bg-black/50 text-white backdrop-blur-sm">
                  {solution.type.replace(/-/g, " ")}
                </Badge>
                <Badge className="border-white/25 bg-sky-500/20 text-sky-100 backdrop-blur-sm">
                  {solution.group === "async" ? "Async" : "Realtime"}
                </Badge>
                {solution.partner && (
                  <Badge className="border-amber-200/50 bg-amber-400/15 text-amber-50 backdrop-blur-sm">
                    {solution.partner}
                  </Badge>
                )}
              </div>
              <div className="rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-slate-200 backdrop-blur-sm">
                Playground
              </div>
            </div>
          </div>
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

// Custom scrollbar for activity log
const customScrollbar = `
  .custom-scrollbar::-webkit-scrollbar { width: 6px; }
  .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 10px; }
`;

// Inject global style for scrollbar
if (typeof document !== "undefined") {
  const styleId = "custom-scrollbar-style";
  if (!document.getElementById(styleId)) {
    const style = document.createElement("style");
    style.id = styleId;
    style.textContent = customScrollbar;
    document.head.appendChild(style);
  }
}

type LlmLog = {
  id: number;
  message: string;
  meta?: string;
  time: string;
  status: "sending" | "receiving" | "closed" | "error";
};

type PlaygroundTab = "playground" | "api" | "activity";

function LlmSolutionPage({ solution }: { solution: Solution }) {
  const nowTime = () => new Date().toLocaleTimeString([], { hour12: false });
  const [tab, setTab] = useState<PlaygroundTab>("playground");
  const [systemPrompt, setSystemPrompt] = useState("You are a fast media assistant. Keep answers concise and actionable.");
  const [prompt, setPrompt] = useState("Summarize the latest live transcript into 3 bullet points and a call-to-action.");
  const [model, setModel] = useState("meta-llama/Meta-Llama-3.1-8B-Instruct");
  const [temperature, setTemperature] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(256);
  const [stream, setStream] = useState(true);
  const [isRunning, setIsRunning] = useState(false);
  const [responseText, setResponseText] = useState("Tokens will stream here.");
  const [logs, setLogs] = useState<LlmLog[]>(() => [
    { id: 1, message: "Gateway ready", meta: "dream-gateway.livepeer.cloud", time: nowTime(), status: "sending" },
    { id: 2, message: "Awaiting first request", meta: "POST /llm", time: nowTime(), status: "receiving" },
  ]);

  const quickPrompts = [
    "Write a 2-sentence show description from this live transcript.",
    "Generate 3 clipped title ideas and hashtags for social.",
    "Create a safety summary for this stream: key risks + why.",
  ];

  const addLog = (message: string, meta?: string, status: LlmLog["status"] = "receiving") => {
    const time = nowTime();
    setLogs((prev) => [{ id: Date.now(), message, meta, time, status }, ...prev].slice(0, 60));
  };

  const handleRun = async () => {
    if (isRunning) return;

    setIsRunning(true);
    setResponseText("");
    addLog("Sending request", stream ? "stream: true (SSE)" : "single JSON", "sending");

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
        const detail = errorText || `Request failed with ${res.status}`;
        addLog("Request failed", detail, "error");
        throw new Error(detail);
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

      addLog("Response received", stream ? "streamed tokens" : "single chunk", "receiving");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error";
      setResponseText(`Error: ${message}`);
      addLog("Request failed", message, "error");
    } finally {
      setIsRunning(false);
      addLog("Stream closed", undefined, "closed");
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
    <div className="flex min-h-full flex-col gap-5 overflow-x-hidden text-white">
      <div className="flex flex-wrap items-center justify-between gap-3">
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
        <div className="relative overflow-hidden rounded-t-2xl border-b border-white/10">
          {solution.image && (
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `linear-gradient(180deg, rgba(5,8,17,0.12), rgba(5,8,17,0.75)), url(${solution.image})`,
              }}
            />
          )}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(59,130,246,0.11),transparent_35%),radial-gradient(circle_at_85%_10%,rgba(94,234,212,0.11),transparent_32%)]" />
          <div className="relative flex min-h-[120px] flex-wrap items-end justify-between gap-3 px-5 py-4 md:items-center md:py-5">
            <div className="space-y-0.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-200">LLM playground</p>
              <p className="text-sm font-medium text-white">
                Batch summarization, prompting, and task orchestration.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-black/60 px-3 py-1.5 text-[11px] font-medium text-slate-100 backdrop-blur-sm">
                <span className="rounded-full bg-emerald-400/25 px-1.5 py-0.5 text-[10px] uppercase tracking-[0.16em] text-emerald-200">
                  POST
                </span>
                <span className="font-mono opacity-90">/api/solutions/llm</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto border-b border-white/10 bg-black/25 px-5 pt-2 pb-2 backdrop-blur-sm">
          {(["playground", "api", "activity"] as PlaygroundTab[]).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setTab(value)}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium transition",
                tab === value
                  ? "bg-white text-slate-900 shadow-sm"
                  : "bg-white/5 text-slate-200 hover:bg-white/10",
              )}
            >
              {value}
            </button>
          ))}
        </div>

        {tab === "playground" && (
          <div className="px-5 pb-5 pt-4">
            <div className="grid min-w-0 gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)]">
              <div className="min-w-0 space-y-4">
                <div className="space-y-2">
                  <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">System</p>
                  <div className="flex flex-col gap-1 text-[12px] text-slate-300 sm:flex-row sm:items-center sm:gap-2">
                    <span className="text-xs text-slate-400">Model</span>
                    <Input
                      value={model}
                      onChange={(event) => setModel(event.target.value)}
                      className="h-8 w-full min-w-0 rounded-lg border border-white/12 bg-black/30 px-2 text-xs sm:max-w-[320px]"
                      placeholder="auto"
                    />
                  </div>
                  <textarea
                    value={systemPrompt}
                    onChange={(event) => setSystemPrompt(event.target.value)}
                    rows={3}
                    className="w-full rounded-lg border border-white/12 bg-black/30 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400/50 focus:ring-offset-0"
                  />
                </div>

                <div className="space-y-2">
                  <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">Prompt</p>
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
                  <textarea
                    value={prompt}
                    onChange={(event) => setPrompt(event.target.value)}
                    rows={6}
                    className="w-full rounded-lg border border-white/12 bg-black/30 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400/50 focus:ring-offset-0"
                    placeholder="Ask the LLM..."
                  />
                </div>

                <div className="grid gap-3 md:grid-cols-2">
                  <div className="rounded-lg border border-white/10 bg-black/25 px-3 py-3">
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
                  <div className="rounded-lg border border-white/10 bg-black/25 px-3 py-3">
                    <div className="flex items-center justify-between text-xs text-slate-300">
                      <span>Max tokens</span>
                      <Input
                        type="number"
                        value={maxTokens}
                        onChange={(event) => setMaxTokens(Number(event.target.value) || 0)}
                        className="h-8 w-20 rounded-md border-white/15 bg-black/30 px-2 text-xs"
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

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3 text-[11px] text-slate-400">
                  <span className="flex items-center gap-1">Streaming SSE · Playground</span>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="rounded-full px-3 py-1.5 text-xs"
                      onClick={() => {
                        setPrompt("");
                        setResponseText("Tokens will stream here.");
                      }}
                    >
                      Reset
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      className="rounded-full px-4 py-1.5 text-xs font-semibold shadow-[0_16px_40px_-25px_rgba(56,189,248,0.8)]"
                      onClick={handleRun}
                      disabled={isRunning}
                    >
                      {isRunning ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                      {isRunning ? "Running..." : "Run request"}
                    </Button>
                  </div>
                </div>
              </div>

              <div className="min-w-0 flex h-full flex-col gap-4">
                <div className="flex-1 rounded-xl border border-white/10 bg-black/60 px-4 py-3 font-mono text-xs text-slate-50 backdrop-blur-sm shadow-[0_8px_20px_-12px_rgba(0,0,0,0.6)]">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                    <span>Streaming from Livepeer gateway</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2 py-0.5">
                      <span className={cn("h-1.5 w-1.5 rounded-full", isRunning ? "bg-amber-400" : "bg-emerald-400")} />
                      <span>{isRunning ? "Running" : "Idle"}</span>
                    </span>
                  </div>
                  <div className="flex h-[calc(100%-34px)] flex-col">
                    <div className="min-h-[280px] max-h-[360px] flex-1 min-w-0 overflow-auto rounded-md border border-white/10 bg-black/45 p-3">
                      <pre className="whitespace-pre-wrap break-words">{responseText}</pre>
                    </div>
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
                <p className="text-xs text-slate-400">Set `stream`: true to receive tokens.</p>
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
            <div className="max-h-[50vh] overflow-y-auto rounded-xl border border-white/10 bg-black/30 backdrop-blur-md px-4 py-3 custom-scrollbar">
              {logs.length === 0 && (
                <div className="text-center text-sm text-slate-300">No activity yet. Run a request to see gateway events.</div>
              )}
              {logs.map((log, idx) => {
                const dotClass =
                  log.status === "sending"
                    ? "bg-sky-400"
                    : log.status === "receiving"
                      ? "bg-emerald-400"
                      : log.status === "error"
                        ? "bg-red-400"
                        : "bg-slate-400";
                return (
                  <div key={log.id} className={cn("flex items-center gap-3 py-1.5 font-mono text-xs", idx > 0 ? "border-t border-white/5" : "")}>
                    <span className="w-[90px] text-slate-500">{log.time}</span>
                    <span className={cn("h-2 w-2 rounded-full", dotClass)} />
                    <span className="flex-1 text-slate-200">{log.message}</span>
                    {log.meta && <span className="text-slate-400">{log.meta}</span>}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
