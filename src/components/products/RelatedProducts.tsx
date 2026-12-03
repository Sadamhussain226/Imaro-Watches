import { ProductGrid } from "@/components/products/ProductGrid";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { products } from "@/data/products";
import type { WatchProduct } from "@/types/product";

interface RelatedProductsProps {
  currentProduct: WatchProduct;
}

function getRelatedWatches(current: WatchProduct, limit = 4): WatchProduct[] {
  const candidates = products.filter((item) => item.id !== current.id);

  const scored = candidates.map((item) => {
    let score = 0;
    if (item.collection === current.collection) score += 4;
    if (item.category === current.category) score += 3;
    if (
      item.secondaryCollections?.includes(current.collection) ||
      current.secondaryCollections?.includes(item.collection)
    ) {
      score += 2;
    }
    if (item.featured) score += 1;
    return { item, score };
  });

  return scored
    .filter((entry) => entry.score >= 2)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.item);
}

export function RelatedProducts({ currentProduct }: RelatedProductsProps) {
  const related = getRelatedWatches(currentProduct, 4);

  if (related.length === 0) {
    return null;
  }

  return (
    <section className="bg-[#F5F1E8]/60 py-14 sm:py-20 border-t border-[#E5E7EB]">
      <Container>
        <SectionHeading
          eyebrow="You May Also Appreciate"
          title="Related Timepieces"
          description="Curated watches sharing similar collection aesthetics and craftsmanship."
        />

        <div className="mt-10">
          <ProductGrid products={related} showFeaturedBadge />
        </div>
      </Container>
    </section>
  );
}
