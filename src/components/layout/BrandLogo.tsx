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
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.brandName} — Return to home`}
      className={cn(
        "group inline-flex items-center gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A56B]",
        className
      )}
    >
      {hasLogoAsset ? (
        <Image
          src={siteConfig.logoPath}
          alt={siteConfig.brandName}
          width={size === "lg" ? 164 : size === "sm" ? 124 : 144}
          height={size === "lg" ? 44 : size === "sm" ? 32 : 38}
          className="h-8 sm:h-9 w-auto object-contain"
          priority
        />
      ) : (
        <span className="inline-flex flex-col leading-none">
          <span
            className={cn(
              "font-serif font-semibold tracking-[0.22em] text-white transition-colors duration-200 group-hover:text-[#C6A56B]",
              size === "lg"
                ? "text-xl sm:text-2xl"
                : size === "sm"
                  ? "text-base sm:text-lg"
                  : "text-lg sm:text-xl"
            )}
          >
            IMARO
          </span>
          <span className="mt-1 flex items-center gap-1.5 text-[9px] sm:text-[10px] font-sans font-medium uppercase tracking-[0.38em] text-[#C6A56B]">
            <span className="h-px w-3 bg-[#C6A56B]/70" aria-hidden="true" />
            <span>WATCHES</span>
          </span>
        </span>
      )}
    </Link>
  );
}
