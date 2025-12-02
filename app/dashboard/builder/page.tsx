"use client";

import { useMemo } from "react";
import ReactFlow, {
  Background,
  Controls,
  Edge,
  Handle,
  MiniMap,
  Node,
  NodeProps,
  Position,
  useEdgesState,
  useNodesState,
} from "reactflow";
import "reactflow/dist/style.css";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/shad-card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Workflow, Plus } from "lucide-react";
import { solutionsRegistry } from "@/data/solutions";
import { Badge } from "@/components/ui/badge";

type SolutionNodeData = {
  title: string;
  endpoint: string;
  group: string;
  type: string;
};

const solutionPalette = ["transcription", "audio-enhancement", "video-understanding", "llm-sidecar"] as const;

const solutionNodes: Node<SolutionNodeData>[] = solutionPalette
  .map((id, index) => {
    const solution = solutionsRegistry.find((item) => item.id === id);
    if (!solution) return null;

    const row = index % 2;
    const col = index < 2 ? 1 : 2;

    return {
      id: solution.id,
      type: "solution",
      position: { x: 220 + col * 220, y: 60 + row * 160 },
      data: {
        title: solution.title,
        endpoint: solution.endpoint,
        group: solution.group,
        type: solution.type,
      },
    } satisfies Node<SolutionNodeData>;
  })
  .filter(Boolean) as Node<SolutionNodeData>[];

const baseNodes: Node<SolutionNodeData | { label: string }>[] = [
  {
    id: "ingest",
    type: "input",
    position: { x: 80, y: 140 },
    data: { label: "Live ingest (RTMP / WebRTC)" },
  },
  ...solutionNodes,
  {
    id: "delivery",
    type: "output",
    position: { x: 760, y: 140 },
    data: { label: "Outputs (HLS, webhooks, archives)" },
  },
];

const baseEdges: Edge[] = [
  { id: "e-ingest-audio", source: "ingest", target: "audio-enhancement", animated: true },
  { id: "e-audio-transcription", source: "audio-enhancement", target: "transcription", animated: true },
  { id: "e-transcription-video", source: "transcription", target: "video-understanding", animated: true },
  { id: "e-video-llm", source: "video-understanding", target: "llm-sidecar", animated: true },
  { id: "e-llm-delivery", source: "llm-sidecar", target: "delivery", animated: true },
];

const allowedEdgeIds = new Set(baseNodes.map((node) => node.id));
const filteredEdges = baseEdges.filter(
  (edge) => allowedEdgeIds.has(edge.source) && allowedEdgeIds.has(edge.target)
);

function SolutionNode({ data }: NodeProps<SolutionNodeData>) {
  return (
    <div className="relative min-w-[210px] rounded-xl border border-white/10 bg-[#0f1624] px-3 py-3 shadow-[0_10px_40px_-28px_rgba(0,0,0,0.65)]">
      <Handle type="target" position={Position.Left} className="!h-3 !w-3 !bg-slate-500" />
      <Handle type="source" position={Position.Right} className="!h-3 !w-3 !bg-sky-400" />
      <div className="mb-1 flex items-center justify-between text-[11px] uppercase tracking-wide text-slate-300">
        <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5">{data.group}</span>
        <span className="rounded-full bg-slate-900 px-2 py-0.5 text-[10px] text-slate-200">
          {data.type.replace(/-/g, " ")}
        </span>
      </div>
      <div className="text-sm font-semibold text-white">{data.title}</div>
      <div className="mt-1 rounded border border-white/5 bg-white/5 px-2 py-1 font-mono text-[10px] text-slate-200">
        {data.endpoint}
      </div>
    </div>
  );
}

export default function BuilderPage() {
  const [nodes, , onNodesChange] = useNodesState<SolutionNodeData | { label: string }>(baseNodes);
  const [edges, , onEdgesChange] = useEdgesState(filteredEdges);

  const nodeTypes = useMemo(() => ({ solution: SolutionNode }), []);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">Builder</h1>
          <p className="text-sm text-slate-300">Compose blocks into realtime workflows. Visual editor coming soon.</p>
        </div>
        <Button className="inline-flex items-center gap-2">
          <Plus className="h-4 w-4" /> New workflow
        </Button>
      </div>

      <Card className="border border-white/10 bg-white/5 text-white">
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle>Block builder preview</CardTitle>
            <p className="text-xs text-slate-300">Interactive mock showing our solutions chained together.</p>
          </div>
          <Badge variant="category" className="border-white/20 bg-white/5 text-slate-200">
            Powered by React Flow
          </Badge>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="h-[420px] overflow-hidden rounded-xl border border-white/10 bg-[#0a0f1a]">
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              nodeTypes={nodeTypes}
              fitView
              fitViewOptions={{ padding: 0.2 }}
              defaultEdgeOptions={{ style: { stroke: "#38bdf8" } }}
            >
              <Background gap={20} size={1} color="#1e293b" />
              <MiniMap maskColor="#0a0f1a" nodeColor="#38bdf8" />
              <Controls showInteractive={false} className="bg-[#0f1624] text-slate-200" />
            </ReactFlow>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <Badge variant="value" className="border border-white/10 bg-white/5 text-white">
              <ArrowRight className="mr-2 h-3 w-3" /> Flow
            </Badge>
            <span>
              Live ingest feeds into <span className="text-white">Audio enhancement</span> then{" "}
              <span className="text-white">Transcription</span>, gets enriched by{" "}
              <span className="text-white">Video understanding</span> and{" "}
              <span className="text-white">LLM sidecar</span>, and ships to delivery endpoints.
            </span>
          </div>
        </CardContent>
      </Card>

      <Card className="border border-white/10 bg-white/5 text-white">
        <CardHeader>
          <CardTitle>Start from a template</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-slate-300">
          <div className="flex flex-wrap gap-3">
            {["Live captions", "Highlights", "Content safety"].map((tpl) => (
              <Button key={tpl} variant="secondary" className="border border-white/10 bg-white/5 text-white hover:bg-white/10">
                <Workflow className="mr-2 h-4 w-4" /> {tpl}
              </Button>
            ))}
          </div>
          <p className="text-xs text-slate-400">Visual node editor placeholder — connect sources, processors, and outputs.</p>
        </CardContent>
      </Card>

      <Card className="border border-white/10 bg-white/5 text-white">
        <CardHeader>
          <CardTitle>Your drafts</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-slate-300">No workflows yet. Create one to start chaining media blocks.</CardContent>
      </Card>
    </div>
  );
}
