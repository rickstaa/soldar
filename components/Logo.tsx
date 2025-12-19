"use client";

import Image from "next/image";
import type { HTMLAttributes } from "react";

import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/** Props for the LogoMark component. */
type LogoMarkProps = {
  /** Extra classes for the wrapper span. */
  className?: string;
  /** Extra classes for the glow accent behind the cube. */
  glowClassName?: string;
  /** Optional pixel size of the square mark. */
  size?: number;
} & HTMLAttributes<HTMLSpanElement>;

/**
 * Standalone site cube mark (icon-only).
 * @param className - Extra classes for the wrapper span.
 * @param glowClassName - Extra classes for the glow accent behind the cube.
 * @param size - Optional pixel size of the square mark.
 */
export function LogoMark({
  className,
  glowClassName,
  size = 24,
  ...props
}: LogoMarkProps) {
  return (
    <span
      className={cn("relative inline-block", className)}
      style={{ width: size, height: size }}
      {...props}
    >
      <span
        className={cn(
          "absolute left-1/2 bottom-0 -translate-x-1/2 w-4 h-4 rounded-full bg-sky-400/40 blur-[8px] z-0",
          glowClassName
        )}
      />
      <Image
        src="/cube.svg"
        alt={`${siteConfig.name} logo`}
        width={size}
        height={size}
        className="relative z-10"
      />
    </span>
  );
}

/** Props for the LogoText component. */
type LogoTextProps = {
  /** Extra classes for the text styling. */
  textClassName?: string;
  /** Optional override for the displayed text. */
  label?: string;
} & HTMLAttributes<HTMLSpanElement>;

/**
 * Wordmark text for the site. Pair with LogoMark when needed.
 * @param textClassName - Extra classes for the text styling.
 * @param className - Extra classes for the wrapper span.
 * @param label - Optional override for the displayed text.
 */
export function LogoText({
  textClassName,
  className,
  label = siteConfig.name,
  ...props
}: LogoTextProps) {
  return (
    <span
      className={cn(
        "text-sm font-semibold uppercase tracking-[0.12em] text-slate-50",
        textClassName,
        className
      )}
      {...props}
    >
      {label}
    </span>
  );
}

/** Props for the composite Logo component. */
type LogoProps = {
  /** Extra classes for the mark wrapper. */
  markClassName?: string;
  /** Extra classes for the glow accent behind the mark. */
  glowClassName?: string;
  /** Extra classes for the wordmark styling. */
  textClassName?: string;
  /** Optional pixel size of the mark. */
  size?: number;
  /** Optional override for the wordmark text. */
  label?: string;
} & HTMLAttributes<HTMLDivElement>;

/**
 * Full site logo (mark + wordmark).
 * @param markClassName - Extra classes for the mark wrapper.
 * @param glowClassName - Extra classes for the glow accent behind the mark.
 * @param textClassName - Extra classes for the wordmark styling.
 * @param className - Extra classes for the logo container.
 * @param size - Optional pixel size of the mark.
 * @param label - Optional override for the wordmark text.
 */
export function Logo({
  className,
  markClassName,
  glowClassName,
  textClassName,
  size = 24,
  label = siteConfig.name,
  ...props
}: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2", className)} {...props}>
      <LogoMark
        size={size}
        className={markClassName}
        glowClassName={glowClassName}
      />
      <LogoText label={label} textClassName={textClassName} />
    </div>
  );
}
