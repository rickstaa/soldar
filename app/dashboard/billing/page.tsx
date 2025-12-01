import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/shad-card";
import { Button } from "@/components/ui/button";
import { CreditCard, DollarSign } from "lucide-react";

export default function BillingPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">Billing</h1>
          <p className="text-sm text-slate-300">Usage-based. Connect a payment method to start.</p>
        </div>
        <Button className="inline-flex items-center gap-2">
          <CreditCard className="h-4 w-4" /> Add payment method
        </Button>
      </div>

      <Card className="border border-white/10 bg-white/5 text-white">
        <CardHeader>
          <CardTitle>Current cycle</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-slate-300">
          <div className="flex items-center gap-2 text-lg font-semibold text-white">
            <DollarSign className="h-5 w-5" />0.00
          </div>
          <p className="text-slate-300">No usage yet. Costs will appear once jobs run.</p>
        </CardContent>
      </Card>
    </div>
  );
}
