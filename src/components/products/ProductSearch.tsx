"use client";

import { Search, X } from "lucide-react";

interface ProductSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function ProductSearch({
  value,
  onChange,
  placeholder = "Search by name, SKU, category, or collection...",
}: ProductSearchProps) {
  return (
    <div className="relative flex-1 min-w-0">
      <label htmlFor="catalog-search" className="sr-only">
        Search watches
      </label>
      <Search
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6B7280]"
        aria-hidden="true"
      />
      <input
        id="catalog-search"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full min-h-11 rounded-[var(--radius-sm)] border border-[#E5E7EB] bg-white pl-10 pr-9 py-2 text-sm text-[#171717] placeholder:text-[#6B7280] focus:border-[#C6A56B] focus:outline-none transition-colors"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search query"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-7 w-7 items-center justify-center rounded-full text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#101820] cursor-pointer"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
