"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, MessageCircle, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { getGeneralEnquiryWhatsAppUrl } from "@/lib/whatsapp";

const emptySubscribe = () => () => {};

export function MobileNavigation() {
  const [openForPathname, setOpenForPathname] = useState<string | null>(null);
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const isOpen = openForPathname === pathname;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenForPathname(null);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const drawerContent = (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={() => setOpenForPathname(null)}
            className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Slide-Out Drawer (portaled to body to escape header stacking/filter context) */}
          <motion.aside
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed inset-y-0 right-0 z-[71] h-[100dvh] w-full max-w-[340px] bg-[#101820] text-white border-l border-[#C6A56B]/20 shadow-2xl flex flex-col pointer-events-auto"
          >
            {/* Drawer Top Bar */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 shrink-0">
              <div className="flex flex-col leading-none">
                <span className="font-serif text-lg font-semibold tracking-[0.2em] text-white">
                  IMARO
                </span>
                <span className="mt-1 text-[9px] uppercase tracking-[0.35em] text-[#C6A56B]">
                  WATCHES
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpenForPathname(null)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] border border-white/15 text-white/80 hover:border-[#C6A56B] hover:text-[#C6A56B] transition-colors cursor-pointer touch-manipulation"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Navigation Links */}
            <nav
              aria-label="Mobile Navigation Links"
              className="flex-1 overflow-y-auto px-5 py-4 space-y-1"
            >
              {siteConfig.navigation.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setOpenForPathname(null)}
                    className={cn(
                      "flex items-center justify-between min-h-11 px-3 py-2.5 rounded-[var(--radius-sm)] text-sm font-medium tracking-[0.05em] transition-colors touch-manipulation",
                      isActive
                        ? "bg-[#1B2630] text-[#C6A56B] border-l-2 border-[#C6A56B]"
                        : "text-white/85 hover:bg-[#1B2630]/70 hover:text-[#C6A56B]"
                    )}
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Drawer Footer CTA */}
            <div className="p-5 border-t border-white/10 space-y-4 bg-[#0C1219] shrink-0">
              <a
                href={getGeneralEnquiryWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full min-h-11 items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-[#C6A56B] px-4 py-2.5 text-sm font-medium text-[#101820] hover:bg-[#B49155] transition-colors"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp Concierge</span>
              </a>
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-gray-400">
                  {siteConfig.customerWhatsAppDisplay}
                </span>
                <SocialLinks theme="dark" />
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpenForPathname(pathname)}
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-drawer"
        className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-white/15 text-white hover:border-[#C6A56B] hover:text-[#C6A56B] transition-colors cursor-pointer touch-manipulation"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>

      {isClient && createPortal(drawerContent, document.body)}
    </div>
  );
}
