import { siteConfig } from "@/config/site";
import type { WatchImage, WatchImageInput } from "@/types/product";

export const WATCH_IMAGE_FALLBACK = "/images/products/placeholder-watch.svg";

/**
 * Joins conditional class names safely without external dependencies.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Formats an integer PKR price consistently across all cards, detail pages,
 * JSON-LD metadata, and WhatsApp order messages.
 */
export function formatPKR(amount: number): string {
  const formatted = new Intl.NumberFormat("en-PK", {
    maximumFractionDigits: 0,
  }).format(amount);

  return `${siteConfig.currencySymbol} ${formatted}`;
}

/**
 * Builds an absolute canonical URL from a site-relative path.
 */
export function getAbsoluteUrl(path: string): string {
  const base = siteConfig.url.replace(/\/+$/, "");
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalizedPath}`;
}

/**
 * Normalizes product image inputs (plain string path or { src, alt, label })
 * and guarantees a clean fallback image if none are defined.
 */
export function normalizeWatchImages(
  images: WatchImageInput[] | undefined,
  productName: string
): WatchImage[] {
  const normalized = (images ?? [])
    .map((entry, idx): WatchImage | null => {
      if (typeof entry === "string") {
        const src = entry.trim();
        if (!src) return null;
        return {
          src,
          alt: idx === 0 ? productName : `${productName} view ${idx + 1}`,
        };
      }

      const src = entry?.src?.trim();
      if (!src) return null;
      return {
        src,
        alt: entry.alt?.trim() || productName,
        label: entry.label,
      };
    })
    .filter((item): item is WatchImage => item !== null);

  if (normalized.length === 0) {
    return [
      {
        src: WATCH_IMAGE_FALLBACK,
        alt: productName,
      },
    ];
  }

  return normalized;
}
