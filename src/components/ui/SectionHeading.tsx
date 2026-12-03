import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  theme = "light",
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        isCentered ? "items-center text-center mx-auto max-w-2xl" : "items-start text-left max-w-2xl",
        className
      )}
    >
      {eyebrow && (
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#C6A56B]">
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-medium leading-[1.15] tracking-tight",
          isDark ? "text-white" : "text-[#101820]"
        )}
      >
        {title}
      </h2>
      <div
        aria-hidden="true"
        className="h-[2px] w-12 bg-[#C6A56B] my-0.5"
      />
      {description && (
        <p
          className={cn(
            "text-sm sm:text-base leading-relaxed",
            isDark ? "text-gray-300" : "text-[#6B7280]"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
