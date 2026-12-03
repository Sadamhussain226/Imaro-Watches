"use client";

import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { getGeneralEnquiryWhatsAppUrl } from "@/lib/whatsapp";

function WhatsAppBrandIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.01 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.25.59 4.45 1.71 6.39L3.1 29l6.79-1.78a12.74 12.74 0 0 0 6.12 1.56h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.64-3.75-9.05A12.71 12.71 0 0 0 16.01 3.2zm7.44 18.08c-.31.88-1.82 1.68-2.53 1.78-.65.1-1.47.14-2.37-.15-.55-.17-1.25-.41-2.15-.8-3.78-1.63-6.24-5.46-6.43-5.71-.19-.25-1.53-2.04-1.53-3.89 0-1.85.97-2.76 1.31-3.13.34-.37.75-.47 1-.47h.72c.23 0 .54-.09.85.64.31.75 1.07 2.61 1.16 2.8.09.19.16.41.03.66-.13.25-.19.41-.38.63-.19.22-.4.49-.57.66-.19.19-.39.4-.17.78.22.38.98 1.62 2.11 2.63 1.45 1.29 2.67 1.69 3.05 1.88.38.19.6.16.82-.1.22-.25.95-1.1 1.2-1.48.25-.38.5-.31.85-.19.35.13 2.22 1.05 2.6 1.24.38.19.63.28.72.44.09.16.09.91-.22 1.79z" />
    </svg>
  );
}

export function FloatingWhatsAppButton() {
  const prefersReducedMotion = useReducedMotion();
  const href = getGeneralEnquiryWhatsAppUrl();
  const label = `Chat with ${siteConfig.brandName} on WhatsApp Business (${siteConfig.customerWhatsAppDisplay})`;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title={label}
      aria-label={label}
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
      animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.07, y: -2 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 inline-flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-[#25D366]/35 bg-white text-[#25D366] shadow-[0_10px_28px_-4px_rgba(16,24,32,0.3)] hover:border-[#25D366] hover:bg-[#F5F1E8] transition-colors"
    >
      <WhatsAppBrandIcon className="h-7 w-7 sm:h-8 sm:w-8" />
    </motion.a>
  );
}
