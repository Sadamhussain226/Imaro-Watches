import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WatchCatalogClient } from "@/components/products/WatchCatalogClient";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { collections, getCollectionBySlug } from "@/data/collections";
import { getProductsByCollection } from "@/data/products";

interface CollectionPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return collections.map((collection) => ({
    slug: collection.slug,
  }));
}

export async function generateMetadata({
  params,
}: CollectionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    return {
      title: "Collection Not Found",
    };
  }

  return {
    title: collection.title,
    description: `${collection.description} Browse ${collection.title} in PKR from ${siteConfig.brandName}.`,
    alternates: {
      canonical: `/collections/${collection.slug}`,
    },
    openGraph: {
      title: `${collection.title} | ${siteConfig.brandName}`,
      description: collection.description,
      images: [collection.image],
    },
  };
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    notFound();
  }

  const collectionProducts = getProductsByCollection(collection.slug);

  return (
    <main className="flex-1 bg-white">
      {/* Collection Editorial Header */}
      <section className="bg-[#101820] text-white py-12 sm:py-16 border-b border-[#C6A56B]/20">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "All Watches", href: "/watches" },
              { label: collection.title },
            ]}
          />

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-block text-xs font-medium uppercase tracking-[0.22em] text-[#C6A56B]">
                {collection.eyebrow}
              </span>
              <h1 className="font-serif text-3xl sm:text-5xl font-medium text-white">
                {collection.title}
              </h1>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-2xl">
                {collection.description}
              </p>

              {/* Other Collections Quick Switcher */}
              <div className="pt-2 flex flex-wrap items-center gap-2">
                {collections.map((item) => {
                  const isActive = item.slug === collection.slug;
                  return (
                    <Link
                      key={item.slug}
                      href={`/collections/${item.slug}`}
                      aria-current={isActive ? "page" : undefined}
                      className={
                        isActive
                          ? "inline-flex min-h-9 items-center rounded-full bg-[#C6A56B] px-3.5 py-1.5 text-xs font-semibold text-[#101820]"
                          : "inline-flex min-h-9 items-center rounded-full border border-white/15 bg-[#1B2630]/80 px-3.5 py-1.5 text-xs font-medium text-gray-200 hover:border-[#C6A56B] hover:text-[#C6A56B] transition-colors"
                      }
                    >
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="hidden lg:block lg:col-span-4">
              <div className="relative ml-auto aspect-[4/3] w-full max-w-xs overflow-hidden rounded-[var(--radius-md)] border border-[#C6A56B]/30 bg-[#1B2630]">
                <Image
                  src={collection.image}
                  alt={collection.imageAlt}
                  fill
                  sizes="320px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Collection Catalog */}
      <section className="py-10 sm:py-14">
        <Container>
          <WatchCatalogClient
            initialProducts={collectionProducts}
            lockedCollection={collection.slug}
          />
        </Container>
      </section>
    </main>
  );
}
