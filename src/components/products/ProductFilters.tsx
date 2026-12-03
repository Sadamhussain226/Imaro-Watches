"use client";

import { RotateCcw } from "lucide-react";
import { collections } from "@/data/collections";
import {
  CatalogFilterState,
  PRICE_RANGE_OPTIONS,
  PriceRangeKey,
} from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { WatchCollectionSlug } from "@/types/product";

interface ProductFiltersProps {
  filters: CatalogFilterState;
  lockedCollection?: WatchCollectionSlug;
  onToggleCollection: (slug: WatchCollectionSlug) => void;
  onToggleFeatured: () => void;
  onToggleNew: () => void;
  onChangePriceRange: (range: PriceRangeKey) => void;
  onReset: () => void;
  activeFilterCount: number;
}

export function ProductFilters({
  filters,
  lockedCollection,
  onToggleCollection,
  onToggleFeatured,
  onToggleNew,
  onChangePriceRange,
  onReset,
  activeFilterCount,
}: ProductFiltersProps) {
  return (
    <div className="space-y-7">
      <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
        <h2 className="font-serif text-lg font-medium text-[#101820]">
          Filter Watches
        </h2>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#C6A56B] hover:text-[#101820] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Collection Filters (hidden when inside a dedicated collection route) */}
      {!lockedCollection && (
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#101820]">
            Collections
          </p>
          <div className="space-y-2">
            {collections.map((col) => {
              const checked = filters.collections.includes(col.slug);
              return (
                <label
                  key={col.slug}
                  className="flex items-center gap-3 py-1 cursor-pointer group"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleCollection(col.slug)}
                    className="h-4 w-4 rounded border-[#D1D5DB] accent-[#C6A56B] cursor-pointer"
                  />
                  <span
                    className={cn(
                      "text-sm transition-colors",
                      checked
                        ? "font-medium text-[#101820]"
                        : "text-[#6B7280] group-hover:text-[#101820]"
                    )}
                  >
                    {col.name}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      )}

      {/* Highlights */}
      <div className="space-y-3 border-t border-[#E5E7EB] pt-5">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#101820]">
          Highlights
        </p>
        <div className="space-y-2">
          <label className="flex items-center gap-3 py-1 cursor-pointer group">
            <input
              type="checkbox"
              checked={filters.featuredOnly}
              onChange={onToggleFeatured}
              className="h-4 w-4 rounded border-[#D1D5DB] accent-[#C6A56B] cursor-pointer"
            />
            <span
              className={cn(
                "text-sm transition-colors",
                filters.featuredOnly
                  ? "font-medium text-[#101820]"
                  : "text-[#6B7280] group-hover:text-[#101820]"
              )}
            >
              Featured
            </span>
          </label>

          <label className="flex items-center gap-3 py-1 cursor-pointer group">
            <input
              type="checkbox"
              checked={filters.newOnly}
              onChange={onToggleNew}
              className="h-4 w-4 rounded border-[#D1D5DB] accent-[#C6A56B] cursor-pointer"
            />
            <span
              className={cn(
                "text-sm transition-colors",
                filters.newOnly
                  ? "font-medium text-[#101820]"
                  : "text-[#6B7280] group-hover:text-[#101820]"
              )}
            >
              New Arrivals
            </span>
          </label>
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-3 border-t border-[#E5E7EB] pt-5">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#101820]">
          Price Range (PKR)
        </p>
        <div className="space-y-2">
          {PRICE_RANGE_OPTIONS.map((option) => {
            const active = filters.priceRange === option.key;
            return (
              <label
                key={option.key}
                className="flex items-center gap-3 py-1 cursor-pointer group"
              >
                <input
                  type="radio"
                  name={lockedCollection ? `price-${lockedCollection}` : "price-all"}
                  checked={active}
                  onChange={() => onChangePriceRange(option.key)}
                  className="h-4 w-4 border-[#D1D5DB] accent-[#C6A56B] cursor-pointer"
                />
                <span
                  className={cn(
                    "text-sm transition-colors",
                    active
                      ? "font-medium text-[#101820]"
                      : "text-[#6B7280] group-hover:text-[#101820]"
                  )}
                >
                  {option.label}
                </span>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
}
