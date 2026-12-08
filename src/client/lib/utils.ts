import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** The stored colour names (what a pipeline stage keeps, and what the API
 *  accepts for one), each drawn in a category family from DESIGN.md: tint
 *  (fill) / text / solid (dot, bar), generated at fixed lightness and chroma
 *  per role so every family reads equally vivid and every text-on-tint pair
 *  passes contrast. Each name keeps its own hue. */
export const colorPalette = {
  sky:     { bg: "bg-cat-9-tint", border: "border-cat-9-solid", text: "text-cat-9-text", ring: "ring-cat-9-solid", dot: "bg-cat-9-solid" },
  emerald: { bg: "bg-cat-7-tint", border: "border-cat-7-solid", text: "text-cat-7-text", ring: "ring-cat-7-solid", dot: "bg-cat-7-solid" },
  amber:   { bg: "bg-cat-5-tint", border: "border-cat-5-solid", text: "text-cat-5-text", ring: "ring-cat-5-solid", dot: "bg-cat-5-solid" },
  rose:    { bg: "bg-cat-3-tint", border: "border-cat-3-solid", text: "text-cat-3-text", ring: "ring-cat-3-solid", dot: "bg-cat-3-solid" },
  violet:  { bg: "bg-cat-1-tint", border: "border-cat-1-solid", text: "text-cat-1-text", ring: "ring-cat-1-solid", dot: "bg-cat-1-solid" },
  fuchsia: { bg: "bg-cat-2-tint", border: "border-cat-2-solid", text: "text-cat-2-text", ring: "ring-cat-2-solid", dot: "bg-cat-2-solid" },
  teal:    { bg: "bg-cat-8-tint", border: "border-cat-8-solid", text: "text-cat-8-text", ring: "ring-cat-8-solid", dot: "bg-cat-8-solid" },
  orange:  { bg: "bg-cat-4-tint", border: "border-cat-4-solid", text: "text-cat-4-text", ring: "ring-cat-4-solid", dot: "bg-cat-4-solid" },
  slate:   { bg: "bg-cat-neutral-tint", border: "border-cat-neutral-solid", text: "text-cat-neutral-text", ring: "ring-cat-neutral-solid", dot: "bg-cat-neutral-solid" },
} as const;

export type ColorToken = keyof typeof colorPalette;

/** Semantic states use the status families, never a category stop. */
const statusPalette = {
  info:    { bg: "bg-info-tint", border: "border-info-solid", text: "text-info", ring: "ring-info-solid", dot: "bg-info-solid" },
  success: { bg: "bg-success-tint", border: "border-success-solid", text: "text-success", ring: "ring-success-solid", dot: "bg-success-solid" },
  warning: { bg: "bg-warning-tint", border: "border-warning-solid", text: "text-warning", ring: "ring-warning-solid", dot: "bg-warning-solid" },
  danger:  { bg: "bg-destructive-tint", border: "border-destructive-solid", text: "text-destructive", ring: "ring-destructive-solid", dot: "bg-destructive-solid" },
} as const;

export type Tone = ColorToken | keyof typeof statusPalette;

export function colorClasses(token: string | null | undefined): Record<"bg" | "border" | "text" | "ring" | "dot", string> {
  return colorPalette[token as ColorToken] ?? statusPalette[token as keyof typeof statusPalette] ?? colorPalette.sky;
}

const TOKENS = Object.keys(colorPalette) as ColorToken[];

/** Deterministically map any string to a stable category color token (DESIGN-APPS
 *  signature #4 — color = data). The same value always gets the same color. */
export function categoryToken(value: string): ColorToken {
  let hash = 0;
  for (let i = 0; i < value.length; i++) hash = ((hash << 5) - hash + value.charCodeAt(i)) | 0;
  return TOKENS[Math.abs(hash) % TOKENS.length];
}

/** Category classes for a value (badge/pill/avatar surface). */
export function categoryClasses(value: string | null | undefined) {
  return colorClasses(value ? categoryToken(value) : "slate");
}

export function getInitials(firstName?: string | null, lastName?: string | null): string {
  return ((firstName?.[0] || "") + (lastName?.[0] || "")).toUpperCase() || "?";
}

/** Format an ISO date string 'YYYY-MM-DD' or full datetime to a short date label. */
export function formatDate(iso: string | null | undefined, opts?: Intl.DateTimeFormatOptions): string {
  if (!iso) return "";
  const d = new Date(iso.length <= 10 ? `${iso}T00:00:00` : iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(undefined, opts ?? { year: "numeric", month: "short", day: "numeric" });
}

/** Format a number as currency. Uses USD by default. */
export function formatMoney(n: number | null | undefined, currency = "USD"): string {
  if (n === null || n === undefined || Number.isNaN(n)) return "—";
  return new Intl.NumberFormat(undefined, { style: "currency", currency, maximumFractionDigits: 0 }).format(n);
}

/** YYYY-MM-DD for a given Date in local time. */
export function toIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** YYYY-MM for the current month. */
export function currentPeriod(): string {
  return toIsoDate(new Date()).slice(0, 7);
}

/** Add or subtract months from a 'YYYY-MM' string. */
export function addMonths(period: string, delta: number): string {
  const [y, m] = period.split("-").map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

/** Pretty 'April 2026' for 'YYYY-MM'. */
export function formatPeriod(period: string): string {
  const [y, m] = period.split("-").map(Number);
  const d = new Date(y, m - 1, 1);
  return d.toLocaleDateString(undefined, { month: "long", year: "numeric" });
}

/** Days between two ISO dates (positive = b after a). */
export function daysBetween(a: string, b: string): number {
  const da = new Date(`${a}T00:00:00`).getTime();
  const db = new Date(`${b}T00:00:00`).getTime();
  return Math.round((db - da) / 86_400_000);
}
