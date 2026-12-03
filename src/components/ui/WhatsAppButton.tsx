import { MessageCircle } from "lucide-react";
import { ButtonSize, ButtonVariant, getButtonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface WhatsAppButtonProps {
  href: string;
  label?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

export function WhatsAppButton({
  href,
  label = "Order on WhatsApp",
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
}: WhatsAppButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        getButtonClasses(variant, size),
        fullWidth && "w-full",
        className
      )}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
