import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

type BadgeVariant = "category" | "value";

type BadgeProps = {
  variant?: BadgeVariant;
} & HTMLAttributes<HTMLSpanElement>;

export function Badge({ variant = "category", className, ...props }: BadgeProps) {
  const base =
    "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border transition-colors";
  const styles =
    variant === "value"
      ? "bg-sky-500/10 text-sky-300 border-sky-500/20"
      : "bg-white/5 text-slate-200 border-white/10";

  return <span className={cn(base, styles, className)} {...props} />;
}
