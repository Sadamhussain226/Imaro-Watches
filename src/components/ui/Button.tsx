import Link from "next/link";
import { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "navy"
  | "outline"
  | "outlineLight"
  | "ghost";

export type ButtonSize = "sm" | "md" | "lg";

const baseStyles =
  "inline-flex items-center justify-center gap-2 font-sans font-medium tracking-[0.03em] transition-all duration-200 rounded-[var(--radius-sm)] cursor-pointer disabled:opacity-50 disabled:pointer-events-none select-none";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#C6A56B] text-[#101820] hover:bg-[#B49155] active:scale-[0.99] shadow-sm",
  navy:
    "bg-[#101820] text-[#FFFFFF] hover:bg-[#1B2630] active:scale-[0.99] shadow-sm",
  outline:
    "border border-[#101820] text-[#101820] bg-transparent hover:bg-[#101820] hover:text-[#FFFFFF]",
  outlineLight:
    "border border-[#C6A56B] text-[#FFFFFF] bg-transparent hover:bg-[#C6A56B] hover:text-[#101820]",
  ghost:
    "text-[#171717] bg-transparent hover:bg-[#F3F4F6] hover:text-[#101820]",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "min-h-10 px-4 py-2 text-xs uppercase tracking-[0.06em]",
  md: "min-h-11 px-6 py-2.5 text-sm",
  lg: "min-h-12 px-8 py-3 text-sm sm:text-base",
};

export function getButtonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string
): string {
  return cn(baseStyles, variantStyles[variant], sizeStyles[size], className);
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={getButtonClasses(variant, size, className)}
      {...props}
    >
      {children}
    </button>
  );
}

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  external?: boolean;
  children: ReactNode;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  external = false,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  const classes = getButtonClasses(variant, size, className);

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
