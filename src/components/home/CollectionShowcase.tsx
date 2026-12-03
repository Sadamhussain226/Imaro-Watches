import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MotionFade } from "@/components/ui/MotionFade";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { collections } from "@/data/collections";

const collectionDisplayTitles: Record<string, string> = {
  men: "Men's Watches",
  women: "Women's Watches",
  classic: "Classic Watches",
  luxury: "Luxury Watches",
  sport: "Sport Watches",
};

export function CollectionShowcase() {
  return (
    <section id="collections" className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <MotionFade>
          <SectionHeading
            eyebrow="Curated Categories"
            title="Shop by Collection"
            description="Explore five distinct horological expressions tailored for formal occasions, daily refinement, and active precision."
          />
        </MotionFade>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {collections.map((collection, idx) => (
            <MotionFade key={collection.slug} delay={idx * 0.05}>
              <Link
                href={`/collections/${collection.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] border border-[#E5E7EB] bg-white shadow-[var(--shadow-subtle)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C6A56B]/60 hover:shadow-[var(--shadow-card-hover)]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#1B2630]">
                  <Image
                    src={collection.image}
                    alt={collection.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#101820]/70 via-[#101820]/10 to-transparent"
                  />
                  <span className="absolute bottom-3 left-4 text-[10px] font-medium uppercase tracking-[0.2em] text-[#C6A56B]">
                    {collection.eyebrow}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 gap-4">
                  <div className="space-y-2">
                    <h3 className="font-serif text-xl font-medium text-[#101820] group-hover:text-[#C6A56B] transition-colors">
                      {collectionDisplayTitles[collection.slug] ??
                        collection.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed">
                      {collection.description}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.1em] text-[#101820] group-hover:text-[#C6A56B] transition-colors pt-2 border-t border-[#F3F4F6]">
                    <span>Explore Collection</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </MotionFade>
          ))}
        </div>
      </Container>
    </section>
  );
}
