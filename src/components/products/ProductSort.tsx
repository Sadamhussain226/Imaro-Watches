"use client";

import { ArrowUpDown } from "lucide-react";
import { CatalogSortOption, SORT_OPTIONS } from "@/lib/catalog";

interface ProductSortProps {
  value: CatalogSortOption;
  onChange: (value: CatalogSortOption) => void;
}

export function ProductSort({ value, onChange }: ProductSortProps) {
  return (
    <div className="flex items-center gap-2 shrink-0">
      <label
        htmlFor="catalog-sort"
        className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.08em] text-[#6B7280]"
      >
        <ArrowUpDown className="h-3.5 w-3.5 text-[#C6A56B]" aria-hidden="true" />
        <span>Sort</span>
      </label>
      <select
        id="catalog-sort"
        aria-label="Sort watches"
        value={value}
        onChange={(e) => onChange(e.target.value as CatalogSortOption)}
        className="min-h-11 rounded-[var(--radius-sm)] border border-[#E5E7EB] bg-white px-3.5 py-2 text-sm text-[#171717] focus:border-[#C6A56B] focus:outline-none cursor-pointer"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
