import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductGallery } from "@/components/products/ProductGallery";
import { ProductInfo } from "@/components/products/ProductInfo";
import { RelatedProducts } from "@/components/products/RelatedProducts";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { getCollectionBySlug } from "@/data/collections";
import { getProductBySlug, products } from "@/data/products";
import { formatPKR, getAbsoluteUrl, normalizeWatchImages } from "@/lib/utils";
import type { WatchAvailability } from "@/types/product";

interface WatchDetailPageProps {
  params: Promise<{ slug: string }>;
}

const schemaAvailabilityMap: Record<WatchAvailability, string> = {
  available: "https://schema.org/InStock",
  "in-stock": "https://schema.org/InStock",
  "limited-stock": "https://schema.org/LimitedAvailability",
  unavailable: "https://schema.org/OutOfStock",
  "out-of-stock": "https://schema.org/OutOfStock",
};

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: WatchDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Timepiece Not Found",
    };
  }

  const normalizedImages = normalizeWatchImages(product.images, product.name);
  const summary =
    product.shortDescription?.trim() ||
    product.description?.trim() ||
    `${product.name} at ${formatPKR(product.price)}`;

  return {
    title: product.name,
    description: `${summary} Available in Pakistan at ${formatPKR(product.price)}. Order directly on WhatsApp Business with ${siteConfig.brandName}.`,
    alternates: {
      canonical: `/watches/${product.slug}`,
    },
    openGraph: {
      title: `${product.name} | ${siteConfig.brandName}`,
      description: summary,
      images: normalizedImages.map((img) => img.src),
    },
  };
}

export default async function WatchDetailPage({
  params,
}: WatchDetailPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const collection = getCollectionBySlug(product.collection);
  const collectionTitle = collection?.title ?? `${product.collection} Collection`;
  const productUrl = getAbsoluteUrl(`/watches/${product.slug}`);
  const normalizedImages = normalizeWatchImages(product.images, product.name);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    ...(product.description?.trim()
      ? { description: product.description.trim() }
      : product.shortDescription?.trim()
        ? { description: product.shortDescription.trim() }
        : {}),
    ...(product.sku?.trim() ? { sku: product.sku.trim() } : {}),
    image: normalizedImages.map((img) => getAbsoluteUrl(img.src)),
    brand: {
      "@type": "Brand",
      name: siteConfig.brandName,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: siteConfig.currency,
      price: product.price,
      availability:
        schemaAvailabilityMap[product.availability] ??
        "https://schema.org/InStock",
      url: productUrl,
    },
  };

  return (
    <main className="flex-1 bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb Bar */}
      <div className="bg-[#F5F1E8]/70 border-b border-[#E5E7EB]">
        <Container className="py-3.5">
          <Breadcrumbs
            theme="light"
            items={[
              { label: "Home", href: "/" },
              { label: "All Watches", href: "/watches" },
              {
                label: collectionTitle,
                href: `/collections/${product.collection}`,
              },
              { label: product.name },
            ]}
          />
        </Container>
      </div>

      {/* Main Product Showcase */}
      <section className="py-10 sm:py-14 lg:py-16">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-6">
              <ProductGallery
                images={product.images}
                productName={product.name}
              />
            </div>

            <div className="lg:col-span-6">
              <ProductInfo
                product={product}
                collectionTitle={collectionTitle}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Related Watches */}
      <RelatedProducts currentProduct={product} />
    </main>
  );
}
