import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProductPrice } from "@/components/products/ProductPrice";
import { Badge } from "@/components/ui/Badge";
import { SafeWatchImage } from "@/components/ui/SafeWatchImage";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { normalizeWatchImages } from "@/lib/utils";
import { getProductWhatsAppUrl } from "@/lib/whatsapp";
import type { WatchProduct } from "@/types/product";

interface ProductCardProps {
  product: WatchProduct;
  showFeaturedBadge?: boolean;
}

export function ProductCard({
  product,
  showFeaturedBadge = true,
}: ProductCardProps) {
  const normalizedImages = normalizeWatchImages(product.images, product.name);
  const primaryImage = normalizedImages[0];
  const whatsAppUrl = getProductWhatsAppUrl(product);
  const isUnavailable =
    product.availability === "unavailable" ||
    product.availability === "out-of-stock";

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-[var(--radius-md)] border border-[#E5E7EB] bg-white shadow-[var(--shadow-subtle)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C6A56B]/50 hover:shadow-[var(--shadow-card-hover)]">
      {/* Image Frame */}
      <Link
        href={`/watches/${product.slug}`}
        className="relative aspect-square w-full overflow-hidden bg-[#F5F1E8]/60"
        aria-label={`View ${product.name} details`}
      >
        <SafeWatchImage
          src={primaryImage.src}
          alt={primaryImage.alt}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-10 flex flex-wrap gap-1">
          {showFeaturedBadge && product.featured && (
            <Badge
              variant="gold"
              className="px-2 py-0.5 text-[10px] sm:px-2.5 sm:py-1 sm:text-[11px]"
            >
              Featured
            </Badge>
          )}
          {product.isNew && (
            <Badge
              variant="navy"
              className="px-2 py-0.5 text-[10px] sm:px-2.5 sm:py-1 sm:text-[11px]"
            >
              New
            </Badge>
          )}
        </div>

        {isUnavailable ? (
          <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 z-10">
            <Badge variant="muted">Unavailable</Badge>
          </div>
        ) : (
          product.availability === "limited-stock" && (
            <div className="hidden sm:block absolute top-3 right-3 z-10">
              <Badge variant="ivory">Limited</Badge>
            </div>
          )
        )}
      </Link>

      {/* Card Content */}
      <div className="flex flex-1 flex-col justify-between p-3 xs:p-3.5 sm:p-5 gap-3 sm:gap-4">
        <div className="space-y-1.5 sm:space-y-2 min-w-0">
          <div className="flex items-center justify-between gap-2 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.1em] text-[#6B7280]">
            <span className="truncate">{product.category || product.collection}</span>
            <span className="text-[#C6A56B] shrink-0">{product.collection}</span>
          </div>

          <h3 className="font-sans text-[13px] xs:text-sm sm:text-[17px] font-semibold leading-snug text-[#171717] group-hover:text-[#101820] line-clamp-2 min-h-[2.4em]">
            <Link
              href={`/watches/${product.slug}`}
              className="hover:text-[#C6A56B] transition-colors"
            >
              {product.name}
            </Link>
          </h3>

          <ProductPrice
            price={product.price}
            oldPrice={product.oldPrice}
            size="sm"
            className="sm:hidden"
          />
          <ProductPrice
            price={product.price}
            oldPrice={product.oldPrice}
            size="md"
            className="hidden sm:flex"
          />
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-2 pt-2.5 sm:pt-3 border-t border-[#F3F4F6]">
          <WhatsAppButton
            href={whatsAppUrl}
            label="Order on WhatsApp"
            variant="primary"
            size="sm"
            fullWidth
            className="px-2 xs:px-2.5 sm:px-4 text-[10px] xs:text-[11px] sm:text-xs tracking-[0.03em] sm:tracking-[0.06em]"
          />
          <Link
            href={`/watches/${product.slug}`}
            className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-[var(--radius-sm)] border border-[#101820]/15 px-2.5 sm:px-3 py-2 text-[10px] xs:text-[11px] sm:text-xs font-medium uppercase tracking-[0.05em] text-[#101820] hover:border-[#101820] hover:bg-[#101820] hover:text-white transition-colors"
          >
            <span>View Details</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
