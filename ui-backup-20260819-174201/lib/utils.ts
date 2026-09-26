import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind classes without conflicts.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format a number as Indian Rupee currency.
 */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format a number with compact notation (1K, 1L, 1Cr).
 */
export function formatCompact(num: number): string {
  if (num >= 10_000_000) return `${(num / 10_000_000).toFixed(1)}Cr`;
  if (num >= 100_000) return `${(num / 100_000).toFixed(1)}L`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return String(num);
}

/**
 * Truncate a string to a given length.
 */
export function truncate(str: string, length = 40): string {
  return str.length > length ? `${str.slice(0, length)}...` : str;
}

/**
 * Delay helper for animations / loading states.
 */
export const sleep = (ms: number) =>
  new Promise<void>((r) => setTimeout(r, ms));

