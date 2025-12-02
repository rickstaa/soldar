"use client";

import { useMemo, useRef, useState, useEffect } from "react";
import ReactFlow, {
  Background,
  Controls,
  Edge,
  Handle,
  Node,
  NodeProps,
  Position,
  ReactFlowProvider,
  useReactFlow,
  useEdgesState,
  useNodesState,
} from "reactflow";
import "reactflow/dist/style.css";
import { Button } from "@/components/ui/button";
import { Plus, Workflow, X, Maximize2, Minimize2 } from "lucide-react";
import { solutionsRegistry } from "@/data/solutions";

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

const templates = ["Live captions", "Highlights", "Content safety", "RTMP ingest", "Sidecar actions"];

export default function BuilderPage() {
  const [nodes, setNodes, onNodesChange] = useNodesState<SolutionNodeData | { label: string }>(baseNodes);
  const [edges, , onEdgesChange] = useEdgesState(filteredEdges);
  const [showTemplates, setShowTemplates] = useState(false);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; open: boolean }>({
    x: 0,
    y: 0,
    open: false,
  });

  const libraryBlocks = useMemo(() => solutionsRegistry.slice(0, 8), []);

  return (
    <ReactFlowProvider>
      <BuilderContent
        nodes={nodes}
        setNodes={setNodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        showTemplates={showTemplates}
        setShowTemplates={setShowTemplates}
        contextMenu={contextMenu}
        setContextMenu={setContextMenu}
        libraryBlocks={libraryBlocks}
      />
    </ReactFlowProvider>
  );
}

type BuilderContentProps = {
  nodes: Node<SolutionNodeData | { label: string }, string | undefined>[];
  setNodes: React.Dispatch<
    React.SetStateAction<Node<SolutionNodeData | { label: string }, string | undefined>[]>
  >;
  edges: Edge[];
  onNodesChange: ReturnType<typeof useNodesState>[2];
  onEdgesChange: ReturnType<typeof useEdgesState>[2];
  showTemplates: boolean;
  setShowTemplates: (value: boolean) => void;
  contextMenu: { x: number; y: number; open: boolean };
  setContextMenu: React.Dispatch<React.SetStateAction<{ x: number; y: number; open: boolean }>>;
  libraryBlocks: typeof solutionsRegistry;
};

function BuilderContent({
  nodes,
  setNodes,
  edges,
  onNodesChange,
  onEdgesChange,
  showTemplates,
  setShowTemplates,
  contextMenu,
  setContextMenu,
  libraryBlocks,
}: BuilderContentProps) {
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const reactFlow = useReactFlow();
  const nodeTypes = useMemo(() => ({ solution: SolutionNode }), []);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Keep fullscreen state in sync
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement && canvasRef.current) {
      canvasRef.current.requestFullscreen().catch(() => {});
    } else if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
  };

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">Builder</h1>
          <p className="text-sm text-slate-300">
            Compose blocks into realtime workflows. Visual editor coming soon.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            className="group h-10 rounded-full bg-sky-500 px-4 text-white shadow-md shadow-sky-500/20 transition-all duration-200 hover:scale-[1.01] hover:bg-slate-100 hover:text-slate-900 hover:shadow-lg hover:shadow-sky-400/20 focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1525]"
          >
            <Plus className="mr-2 h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
            New workflow
          </Button>
        </div>
      </header>

      <div
        ref={canvasRef}
        className="relative mt-4 flex flex-1 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#101c2f] via-[#0c1525] to-[#08101c] shadow-[0_25px_80px_-50px_rgba(0,0,0,0.9)]"
        onContextMenu={(event) => {
          event.preventDefault();
          if (!canvasRef.current) return;
          const rect = canvasRef.current.getBoundingClientRect();
          setContextMenu({
            x: event.clientX - rect.left,
            y: event.clientY - rect.top,
            open: true,
          });
        }}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.12),transparent_38%),radial-gradient(circle_at_80%_12%,rgba(14,165,233,0.1),transparent_34%),radial-gradient(circle_at_50%_70%,rgba(56,189,248,0.09),transparent_45%)]" />
        <ReactFlow
          className="h-full w-full"
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          defaultEdgeOptions={{ style: { stroke: "#38bdf8" } }}
          proOptions={{ hideAttribution: true }}
        >
          <Background gap={20} size={1} color="#3a4f6d" />
          <Controls
            showInteractive={false}
            position="bottom-left"
            className="bg-[#0f1c30]/95 text-slate-100 border border-white/12 shadow-[0_16px_40px_-28px_rgba(0,0,0,0.85)] !text-white rounded-lg"
            style={{ color: "#e2e8f0", left: 12, bottom: 12 }}
          />
        </ReactFlow>

        <div className="pointer-events-none absolute inset-x-4 top-4 z-20 flex items-center justify-end gap-2">
          <div className="pointer-events-auto rounded-full border border-white/10 bg-white/10 text-xs text-white backdrop-blur">
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="sm"
                className="rounded-full border-none bg-transparent text-xs text-white hover:bg-white/10"
                onClick={() => setShowTemplates(true)}
              >
                <Workflow className="mr-2 h-4 w-4" />
                View templates
              </Button>
              <div className="h-6 w-px bg-white/10" />
              <Button
                variant="ghost"
                size="sm"
                className="rounded-full border-none bg-transparent text-xs text-white hover:bg-white/10"
                onClick={toggleFullscreen}
              >
                {isFullscreen ? <Minimize2 className="mr-2 h-4 w-4" /> : <Maximize2 className="mr-2 h-4 w-4" />}
                {isFullscreen ? "Exit fullscreen" : "Fullscreen"}
              </Button>
            </div>
          </div>
        </div>

        {contextMenu.open && (
          <div
            className="pointer-events-auto absolute z-30 w-48 rounded-lg border border-white/10 bg-[#0a1020] p-2 text-xs text-slate-100 shadow-lg"
            style={{ left: contextMenu.x, top: contextMenu.y }}
          >
            <div className="mb-2 flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-slate-400">
              Add block
              <button
                type="button"
                onClick={() => setContextMenu((prev) => ({ ...prev, open: false }))}
                className="rounded p-1 text-slate-400 transition hover:bg-white/5 hover:text-white"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
            <div className="space-y-1">
              {libraryBlocks.slice(0, 4).map((block, idx) => (
                <button
                  key={block.id}
                  type="button"
                  className="w-full rounded-md px-2 py-1 text-left transition hover:bg-white/5"
                  onClick={() => {
                    const { project } = reactFlow;
                    const pos = project({ x: contextMenu.x, y: contextMenu.y });
                    setNodes((nds) => [
                      ...nds,
                      {
                        id: `${block.id}-${Date.now()}-${idx}`,
                        type: "solution",
                        position: { x: pos.x, y: pos.y },
                        data: {
                          title: block.title,
                          endpoint: block.endpoint,
                          group: block.group,
                          type: block.type,
                        },
                      },
                    ]);
                    setContextMenu((prev) => ({ ...prev, open: false }));
                  }}
                >
                  {block.title}
                </button>
              ))}
              <p className="pt-1 text-[10px] text-slate-500">Right-click anywhere to add blocks.</p>
            </div>
          </div>
        )}

        {showTemplates && (
          <div className="pointer-events-auto absolute inset-0 z-30 flex items-center justify-center bg-black/60 backdrop-blur-sm">
            <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#0a0f1c] p-5 shadow-[0_18px_60px_-40px_rgba(0,0,0,0.9)]">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-semibold text-white">Choose a template</p>
                <button
                  type="button"
                  onClick={() => setShowTemplates(false)}
                  className="rounded-full p-1 text-slate-400 transition hover:bg-white/5 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {templates.map((tpl, index) => (
                  <button
                    key={tpl}
                    type="button"
                    className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-left text-sm text-white transition hover:border-white/20 hover:bg-white/10"
                    onClick={() => {
                      // Placeholder: hook up to load template flows when available
                      setShowTemplates(false);
                      setContextMenu((prev) => ({ ...prev, open: false }));
                      setNodes((nds) => nds.map((n, idx) => ({ ...n, position: { ...n.position, x: n.position.x + index } })));
                    }}
                  >
                    {tpl}
                    <span className="mt-1 block text-[11px] text-slate-300">Load this setup into the canvas</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
