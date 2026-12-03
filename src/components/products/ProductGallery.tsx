"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { useEffect, useState } from "react";
import { SafeWatchImage } from "@/components/ui/SafeWatchImage";
import { cn, normalizeWatchImages } from "@/lib/utils";
import type { WatchImageInput } from "@/types/product";

interface ProductGalleryProps {
  images: WatchImageInput[];
  productName: string;
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const safeImages = normalizeWatchImages(images, productName);
  const activeIndex = selectedIndex < safeImages.length ? selectedIndex : 0;
  const activeImage = safeImages[activeIndex];
  const hasMultiple = safeImages.length > 1;

  function goPrev() {
    setZoomed(false);
    setSelectedIndex((prev) =>
      prev === 0 ? safeImages.length - 1 : prev - 1
    );
  }

  function goNext() {
    setZoomed(false);
    setSelectedIndex((prev) =>
      prev === safeImages.length - 1 ? 0 : prev + 1
    );
  }

  useEffect(() => {
    if (!lightboxOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setLightboxOpen(false);
        setZoomed(false);
      } else if (e.key === "ArrowLeft" && hasMultiple) {
        setZoomed(false);
        setSelectedIndex((prev) =>
          prev === 0 ? safeImages.length - 1 : prev - 1
        );
      } else if (e.key === "ArrowRight" && hasMultiple) {
        setZoomed(false);
        setSelectedIndex((prev) =>
          prev === safeImages.length - 1 ? 0 : prev + 1
        );
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen, hasMultiple, safeImages.length]);

  return (
    <div className="space-y-4">
      {/* Main Image Frame */}
      <div className="group relative aspect-square w-full overflow-hidden rounded-[var(--radius-lg)] border border-[#E5E7EB] bg-[#F5F1E8]/60 shadow-[var(--shadow-subtle)]">
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`Enlarge ${activeImage.alt}`}
          className="relative block h-full w-full cursor-zoom-in focus-visible:outline-none"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeImage.src}
              initial={{ opacity: prefersReducedMotion ? 1 : 0.25 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: prefersReducedMotion ? 1 : 0.25 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
              className="relative h-full w-full"
            >
              <SafeWatchImage
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </motion.div>
          </AnimatePresence>
        </button>

        {/* Zoom Trigger Pill */}
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label="Open enlarged watch image"
          className="absolute top-3.5 right-3.5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#101820]/15 bg-white/90 text-[#101820] shadow-sm backdrop-blur-xs hover:border-[#C6A56B] hover:text-[#C6A56B] transition-colors cursor-pointer"
        >
          <ZoomIn className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Optional View Label */}
        {activeImage.label && (
          <span className="pointer-events-none absolute bottom-3.5 left-3.5 z-10 rounded-[var(--radius-sm)] bg-[#101820]/85 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.08em] text-[#F5F1E8] backdrop-blur-xs">
            {activeImage.label}
          </span>
        )}

        {/* Prev / Next Overlay Controls */}
        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous watch image"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#101820]/15 bg-white/90 text-[#101820] shadow-sm backdrop-blur-xs hover:border-[#C6A56B] hover:text-[#C6A56B] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next watch image"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#101820]/15 bg-white/90 text-[#101820] shadow-sm backdrop-blur-xs hover:border-[#C6A56B] hover:text-[#C6A56B] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnail Switcher */}
      {hasMultiple && (
        <div
          className="grid grid-cols-4 sm:grid-cols-5 gap-3"
          role="listbox"
          aria-label="Watch gallery thumbnails"
        >
          {safeImages.map((img, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={`${img.src}-${idx}`}
                type="button"
                role="option"
                aria-selected={isSelected}
                aria-label={
                  img.label ? `Show ${img.label}` : `Show image ${idx + 1}`
                }
                onClick={() => setSelectedIndex(idx)}
                className={cn(
                  "relative aspect-square overflow-hidden rounded-[var(--radius-sm)] border bg-[#F5F1E8]/50 transition-all cursor-pointer",
                  isSelected
                    ? "border-[#C6A56B] ring-2 ring-[#C6A56B]/40"
                    : "border-[#E5E7EB] opacity-75 hover:opacity-100 hover:border-[#C6A56B]/50"
                )}
              >
                <SafeWatchImage
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Enlarged Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${productName} enlarged view`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            className="fixed inset-0 z-50 flex flex-col bg-[#101820]/95 text-white backdrop-blur-md"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between px-4 sm:px-8 py-4 border-b border-white/10">
              <div className="min-w-0">
                <p className="font-serif text-base sm:text-lg truncate text-white">
                  {productName}
                </p>
                {hasMultiple && (
                  <p className="text-xs text-gray-400">
                    Image {activeIndex + 1} of {safeImages.length}
                    {activeImage.label ? ` • ${activeImage.label}` : ""}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  aria-label={zoomed ? "Zoom out" : "Zoom in"}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-white/20 text-white hover:border-[#C6A56B] hover:text-[#C6A56B] transition-colors cursor-pointer"
                >
                  {zoomed ? (
                    <ZoomOut className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ZoomIn className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLightboxOpen(false);
                    setZoomed(false);
                  }}
                  aria-label="Close enlarged view"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-white/20 text-white hover:border-[#C6A56B] hover:text-[#C6A56B] transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Stage */}
            <div className="relative flex-1 flex items-center justify-center p-4 sm:p-10 overflow-hidden">
              {hasMultiple && (
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous image"
                  className="absolute left-3 sm:left-6 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#101820]/80 text-white hover:border-[#C6A56B] hover:text-[#C6A56B] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
              )}

              <div
                onClick={() => setZoomed((z) => !z)}
                className={cn(
                  "relative w-full max-w-2xl aspect-square overflow-hidden rounded-[var(--radius-md)] border border-white/10 bg-[#1B2630]",
                  zoomed ? "cursor-zoom-out" : "cursor-zoom-in"
                )}
              >
                <SafeWatchImage
                  src={activeImage.src}
                  alt={activeImage.alt}
                  fill
                  sizes="(max-width: 768px) 95vw, 720px"
                  className={cn(
                    "object-contain transition-transform duration-300 ease-out",
                    zoomed ? "scale-150" : "scale-100"
                  )}
                />
              </div>

              {hasMultiple && (
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next image"
                  className="absolute right-3 sm:right-6 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#101820]/80 text-white hover:border-[#C6A56B] hover:text-[#C6A56B] transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
