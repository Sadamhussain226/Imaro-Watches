import type { Metadata } from "next";
import Link from "next/link";
import { WatchCatalogClient } from "@/components/products/WatchCatalogClient";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { collections } from "@/data/collections";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "All Watches",
  description: `Explore the complete ${siteConfig.brandName} collection in PKR — men's, women's, classic, luxury, and sport watches with direct WhatsApp Business ordering.`,
  alternates: {
    canonical: "/watches",
  },
  openGraph: {
    title: `All Watches | ${siteConfig.brandName}`,
    description: `Browse all ${products.length} curated timepieces from ${siteConfig.brandName}.`,
  },
};

export default function AllWatchesPage() {
  return (
    <main className="flex-1 bg-white">
      {/* Editorial Header */}
      <section className="bg-[#101820] text-white py-12 sm:py-16 border-b border-[#C6A56B]/20">
        <Container>
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "All Watches" }]}
          />
          <div className="mt-5 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-block text-xs font-medium uppercase tracking-[0.22em] text-[#C6A56B]">
                Complete Showcase
              </span>
              <h1 className="font-serif text-3xl sm:text-5xl font-medium text-white">
                All Watches
              </h1>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                Explore every IMARO WATCHES timepiece crafted for enduring
                character—filter by collection, price range in PKR, or search by
                name and SKU.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {collections.map((col) => (
                <Link
                  key={col.slug}
                  href={`/collections/${col.slug}`}
                  className="inline-flex min-h-9 items-center rounded-full border border-white/15 bg-[#1B2630]/80 px-3.5 py-1.5 text-xs font-medium text-gray-200 hover:border-[#C6A56B] hover:text-[#C6A56B] transition-colors"
                >
                  {col.name}
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Catalog Filter & Grid Workspace */}
      <section className="py-10 sm:py-14">
        <Container>
          <WatchCatalogClient initialProducts={products} />
        </Container>
      </section>
    </main>
  );
}
