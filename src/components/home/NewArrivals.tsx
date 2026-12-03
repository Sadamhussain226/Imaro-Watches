import { ProductGrid } from "@/components/products/ProductGrid";
import { Container } from "@/components/ui/Container";
import { MotionFade } from "@/components/ui/MotionFade";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { products } from "@/data/products";

export function NewArrivals() {
  const newArrivalProducts = products.filter((product) => product.isNew);

  if (newArrivalProducts.length === 0) {
    return null;
  }

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <MotionFade>
          <SectionHeading
            eyebrow="Latest Additions"
            title="New Arrivals"
            description="Newly introduced designs crafted to bring understated luxury to every hour."
          />
        </MotionFade>

        <div className="mt-12">
          <ProductGrid
            products={newArrivalProducts}
            showFeaturedBadge={false}
          />
        </div>
      </Container>
    </section>
  );
}
