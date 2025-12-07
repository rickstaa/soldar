import { Button } from "@/components/ui/Button";

export function BuilderSection() {
  return (
    <section id="builder" className="relative border-t border-white/5 bg-[#03040a] py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="flex flex-col gap-12 lg:flex-row lg:items-center">
          <div className="space-y-4 lg:w-1/2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-sky-400/80">The Builder</p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">Build real-time pipelines in minutes</h2>
            <p className="text-base text-slate-200/90">
              Visually solder blocks into flows that handle ingest, understanding, enhancement, and delivery.
            </p>
            <ul className="space-y-2 text-sm text-slate-200/90">
              <li>• Drag-and-drop real-time and async blocks.</li>
              <li>• Inspect intermediate frames, waveforms, and tokens.</li>
              <li>• Mix live processing with batch summaries and prompts.</li>
              <li>• Deploy flows that auto-scale with your traffic.</li>
            </ul>
            <Button className="mt-4 bg-sky-500 text-white hover:bg-sky-400">Try the builder</Button>
          </div>

          <div className="relative lg:w-1/2">
            <div className="pointer-events-none absolute -inset-x-10 -top-8 h-64 bg-[radial-gradient(circle_at_center,rgba(79,70,229,0.14),transparent_60%)] blur-3xl" />
            <div className="relative rounded-2xl border border-white/10 bg-white/[0.02] p-5 shadow-xl shadow-black/40">
              <div className="grid gap-3">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-emerald-400" />
                  <p className="text-xs uppercase tracking-wide text-slate-300">Flow preview</p>
                </div>
                <div className="space-y-3 rounded-xl border border-white/10 bg-[#0f1420] p-4">
                  <BlockCard label="Ingest" detail="RTMP / WebRTC" />
                  <Connector />
                  <BlockCard label="Video understanding" detail="Embeddings + shots" accent="sky" />
                  <Connector />
                  <BlockCard label="Audio transcription" detail="Diarization + language ID" accent="violet" />
                  <Connector />
                  <BlockCard label="LLM async" detail="Summaries + prompts" accent="amber" />
                  <Connector />
                  <BlockCard label="Delivery" detail="Webhooks + storage" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BlockCard({
  label,
  detail,
  accent = "slate",
}: {
  label: string;
  detail: string;
  accent?: "sky" | "violet" | "amber" | "slate";
}) {
  const accentColor =
    accent === "sky"
      ? "text-sky-200"
      : accent === "violet"
        ? "text-violet-200"
        : accent === "amber"
          ? "text-amber-200"
          : "text-slate-200";

  const dotColor =
    accent === "sky"
      ? "bg-sky-400"
      : accent === "violet"
        ? "bg-violet-400"
        : accent === "amber"
          ? "bg-amber-400"
          : "bg-slate-400";

  return (
    <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 shadow-inner shadow-black/10">
      <div className="flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full ${dotColor}`} />
        <p className="text-sm font-semibold text-white">{label}</p>
      </div>
      <p className={`mt-1 text-xs ${accentColor}`}>{detail}</p>
    </div>
  );
}

function Connector() {
  return <div className="mx-4 h-4 border-l border-dashed border-white/20" />;
}
