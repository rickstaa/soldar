import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/shad-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SettingsPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold text-white">Settings</h1>
        <p className="text-sm text-slate-300">Manage your profile and organization defaults.</p>
      </div>

      <Card className="border border-white/10 bg-white/5 text-white">
        <CardHeader>
          <CardTitle>Profile</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-slate-300">
          <label className="flex flex-col gap-1">
            <span className="text-xs uppercase text-slate-400">Name</span>
            <Input placeholder="Your name" className="bg-white/5" />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-xs uppercase text-slate-400">Email</span>
            <Input placeholder="you@example.com" className="bg-white/5" />
          </label>
          <Button className="mt-1 w-fit">Save</Button>
        </CardContent>
      </Card>
    </div>
  );
}
