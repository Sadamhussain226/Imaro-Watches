import { cn, formatPKR } from "@/lib/utils";

interface ProductPriceProps {
  price: number;
  oldPrice?: number | null;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function ProductPrice({
  price,
  oldPrice,
  size = "md",
  className,
}: ProductPriceProps) {
  const showOldPrice = typeof oldPrice === "number" && oldPrice > price;

  return (
    <div className={cn("flex flex-wrap items-baseline gap-2.5", className)}>
      <span
        className={cn(
          "font-sans font-semibold tabular-nums text-[#101820]",
          size === "lg"
            ? "text-2xl sm:text-3xl"
            : size === "sm"
              ? "text-sm"
              : "text-base sm:text-lg"
        )}
      >
        {formatPKR(price)}
      </span>

      {showOldPrice && (
        <span
          className={cn(
            "font-sans tabular-nums text-[#6B7280] line-through",
            size === "lg" ? "text-base" : "text-xs sm:text-sm"
          )}
        >
          {formatPKR(oldPrice)}
        </span>
      )}
    </div>
  );
}
