import { siteConfig } from "@/config/site";
import { formatPKR, getAbsoluteUrl } from "@/lib/utils";
import type { WatchProduct } from "@/types/product";

/**
 * Builds a customer-facing WhatsApp Business URL using ONLY siteConfig.customerWhatsApp.
 */
export function getWhatsAppUrl(message?: string): string {
  const text =
    message && message.trim().length > 0
      ? message
      : `Hello ${siteConfig.brandName}! I would like to enquire about your watches.`;
  const encodedMessage = encodeURIComponent(text);
  return `https://wa.me/${siteConfig.customerWhatsApp}?text=${encodedMessage}`;
}

/**
 * Builds a dynamic, properly encoded WhatsApp order enquiry link for a watch product.
 * Always uses siteConfig.customerWhatsApp (923275656838).
 */
export function getProductWhatsAppUrl(product: WatchProduct): string {
  const productUrl = getAbsoluteUrl(`/watches/${product.slug}`);
  const lines = [
    `Hello ${siteConfig.brandName}!`,
    "",
    "I am interested in ordering this watch.",
    "",
    `Product: ${product.name}`,
    ...(product.sku?.trim() ? [`SKU: ${product.sku.trim()}`] : []),
    `Price: ${formatPKR(product.price)}`,
    `Product URL: ${productUrl}`,
    "",
    "Please share more details about availability and ordering.",
  ];

  return getWhatsAppUrl(lines.join("\n"));
}

/**
 * Builds a general customer concierge WhatsApp URL using siteConfig.customerWhatsApp.
 */
export function getGeneralEnquiryWhatsAppUrl(topic?: string): string {
  const message = topic
    ? `Hello ${siteConfig.brandName}! I would like to enquire about ${topic}.`
    : `Hello ${siteConfig.brandName}! I would like assistance choosing a watch.`;

  return getWhatsAppUrl(message);
}

/**
 * Builds the developer credit WhatsApp link using ONLY siteConfig.developer.developerWhatsApp.
 * Strictly reserved for the footer developer credit link.
 */
export function getDeveloperWhatsAppUrl(): string {
  return `https://wa.me/${siteConfig.developer.developerWhatsApp}`;
}
