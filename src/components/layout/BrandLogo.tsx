import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  hasLogoAsset: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function BrandLogo({
  hasLogoAsset,
  size = "md",
  className,
}: BrandLogoProps) {
  const imageHeightClass =
    size === "lg"
      ? "h-12 sm:h-14"
      : size === "sm"
        ? "h-8 sm:h-9"
        : "h-9 xs:h-10 sm:h-11";

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.brandName} — Return to home`}
      className={cn(
        "group inline-flex items-center gap-2 sm:gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A56B]",
        className
      )}
    >
      {hasLogoAsset && (
        <Image
          src={siteConfig.logoPath}
          alt={siteConfig.brandName}
          width={1672}
          height={941}
          priority
          className={cn(
            imageHeightClass,
            "w-auto object-contain rounded-[var(--radius-sm)] border border-[#C6A56B]/25 shrink-0 transition-transform duration-200 group-hover:border-[#C6A56B]/60"
          )}
        />
      )}

      <span className="inline-flex flex-col leading-none">
        <span
          className={cn(
            "font-serif font-semibold tracking-[0.2em] text-white transition-colors duration-200 group-hover:text-[#C6A56B]",
            size === "lg"
              ? "text-lg sm:text-xl"
              : size === "sm"
                ? "text-sm sm:text-base"
                : "text-base sm:text-lg"
          )}
        >
          IMARO
        </span>
        <span className="mt-1 flex items-center gap-1.5 text-[8px] sm:text-[9px] font-sans font-medium uppercase tracking-[0.36em] text-[#C6A56B]">
          <span className="h-px w-2.5 bg-[#C6A56B]/70" aria-hidden="true" />
          <span>WATCHES</span>
        </span>
      </span>
    </Link>
  );
}
