import { ArrowRight } from "lucide-react";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MotionFade } from "@/components/ui/MotionFade";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { products } from "@/data/products";

export function FeaturedWatches() {
  const featuredProducts = products.filter((product) => product.featured);

  if (featuredProducts.length === 0) {
    return null;
  }

  return (
    <section className="bg-[#F3F4F6]/60 py-16 sm:py-20 lg:py-24">
      <Container>
        <MotionFade>
          <SectionHeading
            eyebrow="Signature Selection"
            title="Featured Watches"
            description="Handpicked timepieces balancing architectural dials, dependable precision, and refined wrist presence."
          />
        </MotionFade>

        <div className="mt-12">
          <ProductGrid products={featuredProducts} showFeaturedBadge />
        </div>

        <div className="mt-12 text-center">
          <ButtonLink href="/watches" variant="navy" size="md">
            <span>View Full Collection</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
