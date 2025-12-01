import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/shad-card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Plug2, Share } from "lucide-react";
import { solutionsRegistry } from "@/data/solutions";
import { cn } from "@/lib/utils";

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
        {solutionsRegistry.map((solution) => (
          <Card
            key={solution.id}
            className="overflow-hidden border border-white/10 bg-[#0d111a] text-white shadow-[0_25px_70px_-45px_rgba(0,0,0,0.8)]"
          >
            <div className="space-y-3">
              {solution.image && (
                <div className="relative overflow-hidden">
                  <div
                    className="h-32 w-full"
                    style={{
                      backgroundImage: `url(${solution.image})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0d111a]/35 to-[#0d111a]" />
                  <div className="absolute bottom-2 left-3">
                    <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-sky-200 backdrop-blur">
                      {solution.type.replace(/-/g, " ")}
                    </span>
                  </div>
                </div>
              )}

              <div className={cn("space-y-3 px-5 pb-5", solution.image ? "pt-4" : "pt-5")}>
                {!solution.image && (
                  <span className="inline-flex rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-sky-200">
                    {solution.type.replace(/-/g, " ")}
                  </span>
                )}

                <CardTitle className="text-lg">{solution.title}</CardTitle>

                <p className="text-sm text-slate-200">{solution.description}</p>

                <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 font-mono text-xs text-slate-100">
                  {solution.endpoint}
                </div>

                {solution.tags && solution.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 text-[11px] uppercase tracking-wide text-slate-200">
                    {solution.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-slate-100">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <Button size="sm" className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-white hover:-translate-y-[1px] hover:border-white/30 hover:bg-white/15 hover:shadow-[0_14px_40px_-30px_rgba(56,189,248,0.4)]">
                  <Plug2 className="h-4 w-4" />
                  Call endpoint
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
