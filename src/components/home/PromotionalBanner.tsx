import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MotionFade } from "@/components/ui/MotionFade";

export function PromotionalBanner() {
  return (
    <section className="relative overflow-hidden bg-[#101820] text-white py-16 sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,165,107,0.14),transparent_65%)]"
      />

      <Container size="narrow" className="relative z-10 text-center">
        <MotionFade className="space-y-6">
          <span className="inline-block text-xs font-medium uppercase tracking-[0.26em] text-[#C6A56B]">
            The Complete Showcase
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-white leading-[1.14]">
            Find the Watch That Defines Your Style.
          </h2>
          <p className="mx-auto max-w-xl text-sm sm:text-base text-gray-300 leading-relaxed">
            Browse our complete curated lineup across classic dress watches,
            modern luxury silhouettes, and signature sport chronographs.
          </p>
          <div className="pt-2">
            <ButtonLink href="/watches" variant="primary" size="lg">
              <span>Explore All Watches</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </MotionFade>
      </Container>
    </section>
  );
}
