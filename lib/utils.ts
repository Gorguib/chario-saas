// ============================================
// CHARIO SAAS - Utility Functions
// ============================================

import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ---- Currency Formatting ----
const CURRENCY_LOCALES: Record<string, string> = {
  XOF: "fr-SN",
  XAF: "fr-CM",
  EUR: "fr-FR",
  USD: "en-US",
  GNF: "fr-GN",
};

export function formatPrice(amount: number, currency = "XOF"): string {
  const locale = CURRENCY_LOCALES[currency] || "fr-SN";
  return new Intl.NumberFormat(locale, {
    style:    "currency",
    currency,
    minimumFractionDigits: currency === "XOF" || currency === "XAF" ? 0 : 2,
  }).format(amount);
}

// ---- Slug Generation ----
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

// ---- Truncate Text ----
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + "…";
}

// ---- Format Number ----
export function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000)     return `${(n / 1_000).toFixed(1)}k`;
  return n.toString();
}

// ---- Relative Time ----
export function timeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  const units: [number, string][] = [
    [31536000, "an"],
    [2592000,  "mois"],
    [86400,    "jour"],
    [3600,     "heure"],
    [60,       "minute"],
    [1,        "seconde"],
  ];
  for (const [secs, label] of units) {
    const interval = Math.floor(seconds / secs);
    if (interval >= 1) {
      return `il y a ${interval} ${label}${interval > 1 && label !== "mois" ? "s" : ""}`;
    }
  }
  return "à l'instant";
}

// ---- Generate Random Token ----
export function generateToken(length = 32): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
}

// ---- Product Type Icon ----
export function getProductTypeIcon(type: string): string {
  const icons: Record<string, string> = {
    PDF:   "📄",
    ZIP:   "🗜️",
    MP4:   "🎬",
    MP3:   "🎵",
    DOCX:  "📝",
    IMAGE: "🖼️",
    OTHER: "📦",
  };
  return icons[type] || "📦";
}

// ---- Product Type Label ----
export function getProductTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    PDF:   "PDF",
    ZIP:   "Archive ZIP",
    MP4:   "Vidéo MP4",
    MP3:   "Audio MP3",
    DOCX:  "Document Word",
    IMAGE: "Image",
    OTHER: "Autre",
  };
  return labels[type] || type;
}

// ---- Validate Email ----
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ---- Calculate Discount Percentage ----
export function discountPercent(original: number, sale: number): number {
  if (!original || original <= sale) return 0;
  return Math.round(((original - sale) / original) * 100);
}

// ---- Debounce ----
export function debounce<T extends (...args: unknown[]) => void>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout>;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}
