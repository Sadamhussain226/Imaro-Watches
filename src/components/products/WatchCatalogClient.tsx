"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { RotateCcw, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { ProductFilters } from "@/components/products/ProductFilters";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ProductSearch } from "@/components/products/ProductSearch";
import { ProductSort } from "@/components/products/ProductSort";
import {
  CatalogFilterState,
  CatalogSortOption,
  countActiveFilters,
  DEFAULT_CATALOG_FILTERS,
  filterAndSortProducts,
  PriceRangeKey,
} from "@/lib/catalog";
import { WatchCollectionSlug, WatchProduct } from "@/types/product";

interface WatchCatalogClientProps {
  initialProducts: WatchProduct[];
  lockedCollection?: WatchCollectionSlug;
}

export function WatchCatalogClient({
  initialProducts,
  lockedCollection,
}: WatchCatalogClientProps) {
  const [filters, setFilters] = useState<CatalogFilterState>(
    DEFAULT_CATALOG_FILTERS
  );
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const filteredProducts = useMemo(
    () => filterAndSortProducts(initialProducts, filters),
    [initialProducts, filters]
  );

  const activeFilterCount = useMemo(
    () => countActiveFilters(filters, lockedCollection),
    [filters, lockedCollection]
  );

  useEffect(() => {
    if (!mobileDrawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileDrawerOpen(false);
    }

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [mobileDrawerOpen]);

  function toggleCollection(slug: WatchCollectionSlug) {
    setFilters((prev) => {
      const exists = prev.collections.includes(slug);
      return {
        ...prev,
        collections: exists
          ? prev.collections.filter((c) => c !== slug)
          : [...prev.collections, slug],
      };
    });
  }

  function resetAll() {
    setFilters(DEFAULT_CATALOG_FILTERS);
  }

  return (
    <div className="space-y-8">
      {/* Top Toolbar: Search, Mobile Filter Trigger, Sort & Live Product Count */}
      <div className="flex flex-col gap-4 rounded-[var(--radius-md)] border border-[#E5E7EB] bg-[#F5F1E8]/50 p-4 sm:p-5">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <ProductSearch
            value={filters.query}
            onChange={(query) => setFilters((prev) => ({ ...prev, query }))}
          />

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              className="lg:hidden inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-sm)] border border-[#101820]/20 bg-white px-4 py-2 text-sm font-medium text-[#101820] hover:border-[#C6A56B] transition-colors cursor-pointer"
            >
              <SlidersHorizontal
                className="h-4 w-4 text-[#C6A56B]"
                aria-hidden="true"
              />
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C6A56B] px-1.5 text-[11px] font-semibold text-[#101820]">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <ProductSort
              value={filters.sortBy}
              onChange={(sortBy: CatalogSortOption) =>
                setFilters((prev) => ({ ...prev, sortBy }))
              }
            />
          </div>
        </div>

        {/* Dynamic Count & Quick Reset Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[#6B7280] pt-1 border-t border-[#E5E7EB]/80">
          <p>
            Showing{" "}
            <span className="font-semibold text-[#101820]">
              {filteredProducts.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-[#101820]">
              {initialProducts.length}
            </span>{" "}
            {initialProducts.length === 1 ? "watch" : "watches"}
          </p>

          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.06em] text-[#101820] hover:text-[#C6A56B] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Desktop Sidebar + Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside
          aria-label="Desktop Watch Filters"
          className="hidden lg:block lg:col-span-3 rounded-[var(--radius-md)] border border-[#E5E7EB] bg-white p-6 sticky top-28 shadow-[var(--shadow-subtle)]"
        >
          <ProductFilters
            filters={filters}
            lockedCollection={lockedCollection}
            onToggleCollection={toggleCollection}
            onToggleFeatured={() =>
              setFilters((prev) => ({
                ...prev,
                featuredOnly: !prev.featuredOnly,
              }))
            }
            onToggleNew={() =>
              setFilters((prev) => ({ ...prev, newOnly: !prev.newOnly }))
            }
            onChangePriceRange={(priceRange: PriceRangeKey) =>
              setFilters((prev) => ({ ...prev, priceRange }))
            }
            onReset={resetAll}
            activeFilterCount={activeFilterCount}
          />
        </aside>

        <div className="lg:col-span-9 min-w-0">
          <ProductGrid
            products={filteredProducts}
            showFeaturedBadge
            columns={3}
            onResetFilters={activeFilterCount > 0 ? resetAll : undefined}
          />
        </div>
      </div>

      {/* Mobile Slide-Over Filter Drawer */}
      <AnimatePresence>
        {mobileDrawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              onClick={() => setMobileDrawerOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
              aria-hidden="true"
            />

            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Filter Watches Drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.26,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="fixed inset-y-0 right-0 w-full max-w-[340px] bg-white shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#E5E7EB] bg-[#101820] text-white">
                <span className="font-serif text-lg font-medium">
                  Refine Selection
                </span>
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  aria-label="Close filter drawer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-white/15 text-white hover:border-[#C6A56B] hover:text-[#C6A56B] cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5">
                <ProductFilters
                  filters={filters}
                  lockedCollection={lockedCollection}
                  onToggleCollection={toggleCollection}
                  onToggleFeatured={() =>
                    setFilters((prev) => ({
                      ...prev,
                      featuredOnly: !prev.featuredOnly,
                    }))
                  }
                  onToggleNew={() =>
                    setFilters((prev) => ({ ...prev, newOnly: !prev.newOnly }))
                  }
                  onChangePriceRange={(priceRange: PriceRangeKey) =>
                    setFilters((prev) => ({ ...prev, priceRange }))
                  }
                  onReset={resetAll}
                  activeFilterCount={activeFilterCount}
                />
              </div>

              <div className="p-4 border-t border-[#E5E7EB] bg-[#F5F1E8]/60 flex items-center gap-3">
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={resetAll}
                    className="min-h-11 px-4 py-2 rounded-[var(--radius-sm)] border border-[#101820]/20 bg-white text-xs font-medium uppercase tracking-[0.06em] text-[#101820] cursor-pointer"
                  >
                    Reset
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  className="flex-1 min-h-11 px-4 py-2 rounded-[var(--radius-sm)] bg-[#C6A56B] text-xs font-semibold uppercase tracking-[0.06em] text-[#101820] hover:bg-[#B49155] transition-colors cursor-pointer"
                >
                  Show {filteredProducts.length}{" "}
                  {filteredProducts.length === 1 ? "Watch" : "Watches"}
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
