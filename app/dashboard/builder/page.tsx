import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/shad-card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Workflow, Plus } from "lucide-react";

export default function BuilderPage() {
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
