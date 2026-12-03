import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";

export function AnnouncementBar() {
  if (!siteConfig.announcementBar.enabled) {
    return null;
  }

  return (
    <div className="bg-[#1B2630] text-[#F5F1E8] border-b border-[#C6A56B]/20 text-[11px] sm:text-xs">
      <Container className="py-2 flex items-center justify-center gap-2 sm:gap-3 text-center">
        <Sparkles
          className="h-3.5 w-3.5 text-[#C6A56B] shrink-0 hidden xs:inline-block"
          aria-hidden="true"
        />
        <p className="font-sans tracking-[0.04em] leading-snug">
          {siteConfig.announcementBar.message}
        </p>
        <Link
          href={siteConfig.announcementBar.ctaHref}
          className="hidden sm:inline-flex items-center font-medium text-[#C6A56B] hover:text-white transition-colors underline underline-offset-4 shrink-0"
        >
          {siteConfig.announcementBar.ctaLabel}
        </Link>
      </Container>
    </div>
  );
}
