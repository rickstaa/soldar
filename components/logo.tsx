"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

type LogoMarkProps = {
  size?: number;
  className?: string;
  glowClassName?: string;
} & HTMLAttributes<HTMLSpanElement>;

export function LogoMark({ size = 24, className, glowClassName, ...props }: LogoMarkProps) {
  return (
    <span
      className={cn("relative inline-block", className)}
      style={{ width: size, height: size }}
      {...props}
    >
      <span
        className={cn(
          "absolute left-1/2 bottom-0 -translate-x-1/2 w-4 h-4 rounded-full bg-sky-400/40 blur-[8px] z-0",
          glowClassName,
        )}
      />
      <Image
        src="/cube.png"
        alt="soldar.io logo"
        width={size}
        height={size}
        className="relative z-10"
        priority={false}
      />
    </span>
  );
}

type LogoProps = {
  size?: number;
  label?: string;
  markClassName?: string;
  glowClassName?: string;
  textClassName?: string;
} & HTMLAttributes<HTMLDivElement>;

export function Logo({
  size = 24,
  label = "soldar.io",
  className,
  markClassName,
  glowClassName,
  textClassName,
  ...props
}: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2", className)} {...props}>
      <LogoMark size={size} className={markClassName} glowClassName={glowClassName} />
      <span
        className={cn(
          "text-sm font-semibold uppercase tracking-[0.12em] text-slate-50",
          textClassName,
        )}
      >
        {label}
      </span>
    </div>
  );
}
