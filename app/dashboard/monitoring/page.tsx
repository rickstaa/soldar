import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/shad-card";
import { Button } from "@/components/ui/button";
import { BarChart3, RefreshCw } from "lucide-react";

export default function MonitoringPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">Monitoring</h1>
          <p className="text-sm text-slate-300">Keep tabs on pipeline runs, latency, and errors.</p>
        </div>
        <Button variant="secondary" className="border border-white/10 bg-white/5 text-white hover:bg-white/10">
          <RefreshCw className="mr-2 h-4 w-4" /> Refresh
        </Button>
      </div>

      <Card className="border border-white/10 bg-white/5 text-white">
        <CardHeader>
          <CardTitle>Live metrics</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-slate-300">No active jobs. Kick off a workflow to see throughput, CPU, and GPU utilization.</CardContent>
      </Card>

      <Card className="border border-white/10 bg-white/5 text-white">
        <CardHeader>
          <CardTitle>Recent incidents</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-slate-300">All clear. Alerts will show here with links to traces.</CardContent>
      </Card>
    </div>
  );
}
