/**
 * Utility helpers used by shadcn/ui components.
 *
 * `cn` merges className strings safely:
 * - clsx: conditional class building
 * - tailwind-merge: resolves Tailwind class conflicts
 */
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge class names safely.
 *
 * @param {...unknown} inputs
 * @returns {string}
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
