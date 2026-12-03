import { ProductCard } from "@/components/products/ProductCard";
import { WatchProduct } from "@/types/product";

interface ProductGridProps {
  products: WatchProduct[];
  showFeaturedBadge?: boolean;
  columns?: 3 | 4;
  emptyMessage?: string;
  onResetFilters?: () => void;
}

export function ProductGrid({
  products,
  showFeaturedBadge = true,
  columns = 4,
  emptyMessage = "No timepieces matched your selection.",
  onResetFilters,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="rounded-[var(--radius-md)] border border-[#E5E7EB] bg-[#F5F1E8]/60 px-6 py-14 text-center space-y-4">
        <p className="font-serif text-xl sm:text-2xl text-[#101820]">
          {emptyMessage}
        </p>
        <p className="text-sm text-[#6B7280] max-w-md mx-auto leading-relaxed">
          Try a different watch name, SKU, or category keyword, or reset your
          active filters to explore the complete collection.
        </p>
        {onResetFilters && (
          <div className="pt-1">
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex min-h-10 items-center justify-center rounded-[var(--radius-sm)] bg-[#101820] px-5 py-2 text-xs font-medium uppercase tracking-[0.08em] text-white hover:bg-[#1B2630] transition-colors cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={
        columns === 3
          ? "grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-3.5 xs:gap-4 sm:gap-6"
          : "grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 xs:gap-4 sm:gap-6"
      }
    >
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          showFeaturedBadge={showFeaturedBadge}
        />
      ))}
    </div>
  );
}
