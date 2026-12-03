import type { WatchCollectionSlug, WatchProduct } from "@/types/product";

export type CatalogSortOption =
  | "featured"
  | "newest"
  | "price-asc"
  | "price-desc"
  | "name-asc";

export type PriceRangeKey = "all" | "under-25k" | "25k-35k" | "above-35k";

export interface CatalogFilterState {
  query: string;
  collections: WatchCollectionSlug[];
  featuredOnly: boolean;
  newOnly: boolean;
  priceRange: PriceRangeKey;
  sortBy: CatalogSortOption;
}

export const DEFAULT_CATALOG_FILTERS: CatalogFilterState = {
  query: "",
  collections: [],
  featuredOnly: false,
  newOnly: false,
  priceRange: "all",
  sortBy: "featured",
};

export const PRICE_RANGE_OPTIONS: Array<{
  key: PriceRangeKey;
  label: string;
  min?: number;
  max?: number;
}> = [
  { key: "all", label: "All Prices" },
  { key: "under-25k", label: "Under PKR 25,000", max: 24999 },
  { key: "25k-35k", label: "PKR 25,000 – 35,000", min: 25000, max: 35000 },
  { key: "above-35k", label: "Above PKR 35,000", min: 35001 },
];

export const SORT_OPTIONS: Array<{ value: CatalogSortOption; label: string }> = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name-asc", label: "Name: A to Z" },
];

export function matchesCollection(
  product: WatchProduct,
  selected: WatchCollectionSlug[]
): boolean {
  if (selected.length === 0) return true;
  return selected.some(
    (col) =>
      product.collection === col || product.secondaryCollections?.includes(col)
  );
}

export function matchesPriceRange(
  price: number,
  range: PriceRangeKey
): boolean {
  if (range === "all") return true;
  const preset = PRICE_RANGE_OPTIONS.find((item) => item.key === range);
  if (!preset) return true;
  if (typeof preset.min === "number" && price < preset.min) return false;
  if (typeof preset.max === "number" && price > preset.max) return false;
  return true;
}

export function matchesSearchQuery(
  product: WatchProduct,
  rawQuery: string
): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;

  const searchableValues = [
    product.name,
    product.sku,
    product.category,
    product.collection,
    ...(product.secondaryCollections ?? []),
  ];

  return searchableValues.some(
    (value) => typeof value === "string" && value.toLowerCase().includes(q)
  );
}

export function filterAndSortProducts(
  sourceProducts: WatchProduct[],
  filters: CatalogFilterState
): WatchProduct[] {
  const filtered = sourceProducts.filter((product) => {
    if (!matchesSearchQuery(product, filters.query)) return false;
    if (!matchesCollection(product, filters.collections)) return false;
    if (filters.featuredOnly && !product.featured) return false;
    if (filters.newOnly && !product.isNew) return false;
    if (!matchesPriceRange(product.price, filters.priceRange)) return false;
    return true;
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    switch (filters.sortBy) {
      case "newest":
        if (a.isNew !== b.isNew) return a.isNew ? -1 : 1;
        return b.id.localeCompare(a.id);
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      case "name-asc":
        return a.name.localeCompare(b.name);
      case "featured":
      default:
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        if (a.isNew !== b.isNew) return a.isNew ? -1 : 1;
        return a.id.localeCompare(b.id);
    }
  });

  return sorted;
}

export function countActiveFilters(
  filters: CatalogFilterState,
  lockedCollection?: WatchCollectionSlug
): number {
  let count = 0;
  if (filters.query.trim()) count += 1;
  if (!lockedCollection && filters.collections.length > 0) {
    count += filters.collections.length;
  }
  if (filters.featuredOnly) count += 1;
  if (filters.newOnly) count += 1;
  if (filters.priceRange !== "all") count += 1;
  return count;
}
