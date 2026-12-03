import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant =
  | "gold"
  | "navy"
  | "ivory"
  | "success"
  | "warning"
  | "muted";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const badgeStyles: Record<BadgeVariant, string> = {
  gold: "bg-[#C6A56B] text-[#101820]",
  navy: "bg-[#101820] text-[#FFFFFF]",
  ivory: "bg-[#F5F1E8] text-[#101820] border border-[#C6A56B]/40",
  success: "bg-emerald-50 text-emerald-800 border border-emerald-200",
  warning: "bg-amber-50 text-amber-800 border border-amber-200",
  muted: "bg-[#F3F4F6] text-[#6B7280]",
};

export function Badge({
  children,
  variant = "gold",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[var(--radius-sm)] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.08em]",
        badgeStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
