import fs from "node:fs";
import path from "node:path";
import { MessageCircle } from "lucide-react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { DesktopNavigation } from "@/components/layout/DesktopNavigation";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { getGeneralEnquiryWhatsAppUrl } from "@/lib/whatsapp";

function checkLogoExists(): boolean {
  const relativeLogo = siteConfig.logoPath.replace(/^\/+/, "");
  const logoFile = path.join(process.cwd(), "public", relativeLogo);
  return fs.existsSync(logoFile);
}

export function Header() {
  const hasLogoAsset = checkLogoExists();

  return (
    <header className="sticky top-0 z-40 w-full bg-[#101820]/95 backdrop-blur-md border-b border-[#C6A56B]/20 shadow-[var(--shadow-header)]">
      <AnnouncementBar />
      <Container>
        <div className="flex h-16 sm:h-[74px] items-center justify-between gap-4">
          <BrandLogo hasLogoAsset={hasLogoAsset} />

          <DesktopNavigation />

          <div className="flex items-center gap-2.5 sm:gap-3">
            <a
              href={getGeneralEnquiryWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Order or enquire via WhatsApp Business"
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-[#C6A56B] px-3 sm:px-4 py-2 text-xs font-medium uppercase tracking-[0.06em] text-[#101820] hover:bg-[#B49155] transition-colors shrink-0"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden xs:inline">WhatsApp</span>
            </a>

            <MobileNavigation />
          </div>
        </div>
      </Container>
    </header>
  );
}
