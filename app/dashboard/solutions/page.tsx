import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/shad-card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Plug2, Share } from "lucide-react";

const solutions = [
  {
    title: "Live transcription",
    desc: "Low-latency speech-to-text with diarization and language detection.",
    endpoint: "/api/solutions/transcription",
  },
  {
    title: "Video understanding",
    desc: "Embeddings, shot detection, and content tags for live video.",
    endpoint: "/api/solutions/video-understanding",
  },
  {
    title: "Audio enhancement",
    desc: "Noise suppression and gain control for real-time streams.",
    endpoint: "/api/solutions/audio-enhancement",
  },
];

export default function SolutionsPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">Solutions</h1>
          <p className="text-sm text-slate-300">
            Ready-to-use endpoints you can call directly or combine into multi-step flows in the builder.
          </p>
        </div>
        <Button variant="secondary" className="border border-white/10 bg-white/5 text-white hover:bg-white/10">
          <Share className="mr-2 h-4 w-4" /> Build with these
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {solutions.map((solution) => (
          <Card key={solution.title} className="border border-white/10 bg-white/5 text-white">
            <CardHeader>
              <CardTitle>{solution.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-slate-300">
              <p>{solution.desc}</p>
              <div className="rounded-lg bg-white/5 px-3 py-2 font-mono text-xs text-slate-200">{solution.endpoint}</div>
              <Button size="sm" className="inline-flex items-center gap-2">
                <Plug2 className="h-4 w-4" />
                Call endpoint
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
