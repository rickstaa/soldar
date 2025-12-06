import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge class names with clsx + tailwind-merge to dedupe Tailwind tokens. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
