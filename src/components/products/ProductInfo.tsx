import { ShieldCheck } from "lucide-react";
import Link from "next/link";
import { ProductPrice } from "@/components/products/ProductPrice";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { siteConfig } from "@/config/site";
import { getProductWhatsAppUrl } from "@/lib/whatsapp";
import type { WatchAvailability, WatchProduct } from "@/types/product";

interface ProductInfoProps {
  product: WatchProduct;
  collectionTitle: string;
}

const availabilityConfig: Record<
  WatchAvailability,
  { label: string; variant: BadgeVariant }
> = {
  available: { label: "Available", variant: "success" },
  "in-stock": { label: "In Stock", variant: "success" },
  "limited-stock": { label: "Limited Stock", variant: "warning" },
  unavailable: { label: "Currently Unavailable", variant: "muted" },
  "out-of-stock": { label: "Currently Unavailable", variant: "muted" },
};

export function buildSpecificationRows(product: WatchProduct) {
  const specs = product.specifications;
  if (!specs) return [];

  const rows: Array<{ label: string; value?: string }> = [
    { label: "Movement", value: specs.movement },
    { label: "Case Material", value: specs.caseMaterial },
    { label: "Strap Material", value: specs.strapMaterial },
    { label: "Dial Color", value: specs.dialColor },
    { label: "Case Size", value: specs.caseSize ?? specs.caseDiameter },
    { label: "Display Type", value: specs.displayType },
    { label: "Water Resistance", value: specs.waterResistance },
    { label: "Crystal", value: specs.crystal },
    { label: "Warranty", value: specs.warranty },
    ...(specs.other ?? []),
  ];

  return rows.filter(
    (row): row is { label: string; value: string } =>
      typeof row.value === "string" && row.value.trim().length > 0
  );
}

export function ProductInfo({ product, collectionTitle }: ProductInfoProps) {
  const availability =
    availabilityConfig[product.availability] ?? availabilityConfig.available;
  const specificationRows = buildSpecificationRows(product);
  const whatsAppUrl = getProductWhatsAppUrl(product);
  const hasShortDescription = Boolean(product.shortDescription?.trim());
  const hasDescription = Boolean(product.description?.trim());
  const hasSku = Boolean(product.sku?.trim());

  return (
    <div className="space-y-6">
      {/* Category, Collection & Badges */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#6B7280]">
          <Link
            href={`/collections/${product.collection}`}
            className="text-[#C6A56B] hover:text-[#101820] transition-colors"
          >
            {collectionTitle}
          </Link>
          {product.category?.trim() && (
            <>
              <span aria-hidden="true">•</span>
              <span>{product.category}</span>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {product.featured && <Badge variant="gold">Featured</Badge>}
          {product.isNew && <Badge variant="navy">New</Badge>}
        </div>
      </div>

      {/* Product Name & Price */}
      <div className="space-y-3">
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-medium leading-[1.15] text-[#101820]">
          {product.name}
        </h1>

        <ProductPrice price={product.price} oldPrice={product.oldPrice} size="lg" />
      </div>

      {/* Availability & SKU Row */}
      <div className="flex flex-wrap items-center gap-3 py-3 border-y border-[#E5E7EB]">
        <Badge variant={availability.variant}>{availability.label}</Badge>
        {hasSku && (
          <span className="text-xs font-medium uppercase tracking-[0.1em] text-[#6B7280]">
            SKU:{" "}
            <span className="font-semibold text-[#171717]">{product.sku}</span>
          </span>
        )}
      </div>

      {/* Short Description */}
      {hasShortDescription && (
        <p className="text-base text-[#171717]/90 leading-relaxed">
          {product.shortDescription}
        </p>
      )}

      {/* Primary WhatsApp Business Order CTA */}
      <div className="rounded-[var(--radius-md)] border border-[#C6A56B]/35 bg-[#F5F1E8]/60 p-4 sm:p-5 space-y-3">
        <WhatsAppButton
          href={whatsAppUrl}
          label="Order on WhatsApp"
          variant="primary"
          size="lg"
          fullWidth
        />
        <div className="flex items-start gap-2 text-xs text-[#6B7280]">
          <ShieldCheck
            className="h-4 w-4 text-[#C6A56B] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="leading-relaxed">
            Direct ordering via {siteConfig.brandName} WhatsApp Business (
            {siteConfig.customerWhatsAppDisplay}). Your enquiry opens with this
            watch&apos;s name{hasSku ? ", SKU," : ""} and PKR price pre-filled.
          </p>
        </div>
      </div>

      {/* Full Description */}
      {hasDescription && (
        <div className="space-y-2.5 pt-1">
          <h2 className="font-serif text-xl font-medium text-[#101820]">
            Timepiece Overview
          </h2>
          <p className="text-sm sm:text-base text-[#6B7280] leading-relaxed">
            {product.description}
          </p>
        </div>
      )}

      {/* Product Specifications (only rendered if real non-empty fields exist) */}
      {specificationRows.length > 0 && (
        <div className="space-y-3 pt-2">
          <h2 className="font-serif text-xl font-medium text-[#101820]">
            Specifications
          </h2>
          <dl className="divide-y divide-[#E5E7EB] rounded-[var(--radius-md)] border border-[#E5E7EB] bg-white overflow-hidden">
            {specificationRows.map((spec, idx) => (
              <div
                key={spec.label}
                className={
                  idx % 2 === 0
                    ? "grid grid-cols-1 xs:grid-cols-12 gap-1 xs:gap-4 px-4 py-3 bg-[#F3F4F6]/50"
                    : "grid grid-cols-1 xs:grid-cols-12 gap-1 xs:gap-4 px-4 py-3 bg-white"
                }
              >
                <dt className="xs:col-span-5 text-xs font-medium uppercase tracking-[0.08em] text-[#6B7280]">
                  {spec.label}
                </dt>
                <dd className="xs:col-span-7 text-sm font-medium text-[#171717]">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </div>
  );
}
