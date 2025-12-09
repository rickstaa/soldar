"use client";

import Link from "next/link";
import { useMemo } from "react";
import ReactFlow, { Background, Controls, Handle, Position } from "reactflow";

import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import "reactflow/dist/style.css";

type PreviewNodeData = {
  label: string;
  detail: string;
  accent?: "sky" | "violet" | "amber" | "slate";
  variant?: "io" | "llm" | "default";
  handles?: {
    type: "source" | "target";
    id: string;
    position: Position;
    top?: string;
    left?: string;
  }[];
};

export function BuilderSection() {
  const flowNodes = useMemo(
    () => [
      {
        id: "ingest",
        type: "previewNode",
        position: { x: 180, y: 0 },
        draggable: true,
        data: {
          label: "Video / Audio / Text",
          detail: "Ingest",
          variant: "io",
          handles: [
            { type: "source", id: "out-audio", position: Position.Bottom, left: "25%" },
            { type: "source", id: "out-video", position: Position.Bottom, left: "75%" },
            { type: "source", id: "out-transcode", position: Position.Bottom, left: "50%" },
          ],
        },
      },
      {
        id: "audio",
        type: "previewNode",
        position: { x: 20, y: 180 },
        draggable: true,
        data: {
          label: "Audio transcription",
          detail: "Diarization + language ID",
          accent: "violet",
          handles: [
            { type: "target", id: "in-top", position: Position.Top, left: "50%" },
            { type: "source", id: "out-bottom", position: Position.Bottom, left: "50%" },
          ],
        },
      },
      {
        id: "video",
        type: "previewNode",
        position: { x: 340, y: 180 },
        draggable: true,
        data: {
          label: "Video understanding",
          detail: "Embeddings + shots",
          accent: "sky",
          handles: [
            { type: "target", id: "in-top", position: Position.Top, left: "50%" },
            { type: "source", id: "out-bottom", position: Position.Bottom, left: "50%" },
          ],
        },
      },
      {
        id: "transcode",
        type: "previewNode",
        position: { x: 205, y: 280 },
        draggable: true,
        data: {
          label: "Transcoding",
          detail: "Adaptive delivery",
          handles: [
            { type: "target", id: "in-top", position: Position.Top, left: "50%" },
            { type: "source", id: "out-bottom", position: Position.Bottom, left: "50%" },
          ],
        },
      },
      {
        id: "output",
        type: "previewNode",
        position: { x: 200, y: 430 },
        draggable: true,
        data: {
          label: "Outputs",
          detail: "Video / Audio / Text",
          variant: "io",
          handles: [
            { type: "target", id: "in-audio", position: Position.Top, left: "25%" },
            { type: "target", id: "in-transcode", position: Position.Top, left: "50%" },
            { type: "target", id: "in-video", position: Position.Top, left: "75%" },
          ],
        },
      },
    ],
    [],
  );

  const flowEdges = useMemo(
    () => [
      { id: "e1", source: "ingest", sourceHandle: "out-audio", target: "audio", targetHandle: "in-top" },
      { id: "e2", source: "ingest", sourceHandle: "out-video", target: "video", targetHandle: "in-top" },
      { id: "e3", source: "ingest", sourceHandle: "out-transcode", target: "transcode", targetHandle: "in-top" },
      { id: "e4", source: "audio", sourceHandle: "out-bottom", target: "output", targetHandle: "in-audio" },
      { id: "e5", source: "video", sourceHandle: "out-bottom", target: "output", targetHandle: "in-video" },
      { id: "e6", source: "transcode", sourceHandle: "out-bottom", target: "output", targetHandle: "in-transcode" },
    ],
    [],
  );

  const nodeTypes = useMemo(
    () => ({
      previewNode: FlowPreviewNode,
    }),
    [],
  );

  return (
    <section id="builder" className="relative border-t border-white/5 bg-[#05070f] pt-20 pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="flex flex-col gap-12 lg:flex-row lg:items-center">
          <div className="space-y-4 lg:w-1/2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-sky-400/80">The Builder</p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">Build real-time pipelines in minutes</h2>
            <p className="mt-4 text-base text-slate-200/90">
              Visually solder blocks into flows that handle ingest, understanding, enhancement, and delivery.
            </p>
            <ul className="space-y-2 text-sm text-slate-200/90">
              <li>• Drag-and-drop real-time and async blocks.</li>
              <li>• Inspect intermediate frames, audio, and tokens.</li>
              <li>• Mix live processing with batch summaries and prompts.</li>
              <li>• Deploy flows that auto-scale with your traffic.</li>
            </ul>
            <Button asChild className="mt-4 bg-sky-500 text-white hover:bg-sky-400">
              <Link href="/dashboard/builder">Try the builder</Link>
            </Button>
          </div>

          <div className="relative lg:w-1/2">
            <div className="pointer-events-none absolute -inset-x-10 -top-8 z-0 h-64 bg-[radial-gradient(circle_at_center,rgba(79,70,229,0.14),transparent_60%)] blur-3xl" />
            <div className="relative z-10 rounded-2xl border border-white/10 bg-white/[0.02] p-4 shadow-xl shadow-black/40">
              <div className="mb-4 flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-emerald-400" />
                <p className="text-xs uppercase tracking-wide text-slate-300">Flow preview</p>
              </div>
              <div className="relative z-10 h-[460px] w-full rounded-xl border border-white/10 bg-[#0f1420]/90">
                <ReactFlow
                  nodes={flowNodes}
                  edges={flowEdges}
                  nodeTypes={nodeTypes}
                  fitView
                  fitViewOptions={{ padding: 0.2 }}
                  nodesDraggable
                  nodesConnectable={false}
                  elementsSelectable={false}
                  panOnDrag={false}
                  zoomOnScroll={false}
                  zoomOnPinch={false}
                  zoomOnDoubleClick={false}
                  proOptions={{ hideAttribution: true }}
                  defaultEdgeOptions={{
                    type: "straight",
                    animated: true,
                    style: { stroke: "rgba(125,211,252,0.7)", strokeWidth: 2 },
                  }}
                  style={{ background: "transparent" }}
                >
                  <Background className="!bg-transparent" />
                  <Controls
                    showInteractive={false}
                    position="top-right"
                    className="!bg-[#0f1420] !border-white/10 !text-slate-200"
                  />
                </ReactFlow>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FlowPreviewNode({ data }: { data: PreviewNodeData }) {
  const accentColor =
    data.accent === "sky"
      ? "bg-sky-400"
      : data.accent === "violet"
        ? "bg-violet-400"
        : data.accent === "amber"
          ? "bg-amber-400"
          : "bg-slate-400";

  const detailColor =
    data.accent === "sky"
      ? "text-sky-200"
      : data.accent === "violet"
        ? "text-violet-200"
        : data.accent === "amber"
          ? "text-amber-200"
          : "text-slate-200";
  const isIO = data.variant === "io";
  const bgClass = isIO ? "bg-white text-slate-900" : "bg-[#0f1420] text-white";
  const borderClass = isIO ? "border-sky-200/60" : "border-white/10";

  return (
    <div
      className={cn(
        "relative rounded-xl px-4 py-3 shadow-inner shadow-black/20 border",
        bgClass,
        borderClass,
      )}
    >
      {data.handles ? (
        data.handles.map((h) => (
          <Handle
            key={h.id}
            id={h.id}
            type={h.type}
            position={h.position}
            style={{
              top: h.top,
              left: h.left,
              width: 12,
              height: 12,
              backgroundColor: isIO ? "#6b7280" : "#38bdf8",
            }}
          />
        ))
      ) : (
        <>
          <Handle
            type="target"
            position={Position.Left}
            className={cn("!h-3 !w-3", isIO ? "!bg-slate-500" : "!bg-slate-400")}
          />
          <Handle type="source" position={Position.Right} className="!h-3 !w-3 !bg-sky-400" />
        </>
      )}
      <div className="flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full ${accentColor}`} />
        <p className="text-sm font-semibold">{data.label}</p>
      </div>
      <p className={`mt-1 text-xs ${isIO ? "text-slate-600" : detailColor}`}>{data.detail}</p>
    </div>
  );
}
