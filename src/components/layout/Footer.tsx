import fs from "node:fs";
import path from "node:path";
import { Mail, MessageCircle } from "lucide-react";
import Link from "next/link";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { Container } from "@/components/ui/Container";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { siteConfig } from "@/config/site";
import {
  getDeveloperWhatsAppUrl,
  getGeneralEnquiryWhatsAppUrl,
} from "@/lib/whatsapp";

function checkLogoExists(): boolean {
  const relativeLogo = siteConfig.logoPath.replace(/^\/+/, "");
  const logoFile = path.join(process.cwd(), "public", relativeLogo);
  return fs.existsSync(logoFile);
}

export function Footer() {
  const hasLogoAsset = checkLogoExists();
  const developerWhatsAppUrl = getDeveloperWhatsAppUrl();

  return (
    <footer className="bg-[#101820] text-white border-t border-[#C6A56B]/20 mt-auto">
      {/* Main 4-Column Footer Grid (Compact 2-Col Quick Links + Collections on Mobile; unchanged 4-Col on lg+) */}
      <Container className="py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-7 sm:gap-8">
          {/* Column 1: Brand Identity */}
          <div className="col-span-2 lg:col-span-1 space-y-2.5 lg:space-y-4">
            <BrandLogo hasLogoAsset={hasLogoAsset} size="lg" />
            <p className="text-sm font-medium text-[#F5F1E8] pt-0.5 lg:pt-1">
              {siteConfig.tagline}
            </p>
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-md lg:max-w-xs">
              {siteConfig.brandPositioning}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="col-span-1 space-y-2.5 lg:space-y-4">
            <h2 className="font-serif text-sm sm:text-base font-medium tracking-wide text-white">
              Quick Links
            </h2>
            <ul className="space-y-1.5 lg:space-y-2.5">
              {siteConfig.footerQuickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-xs sm:text-sm text-gray-300 hover:text-[#C6A56B] transition-colors inline-block py-0.5"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Collections */}
          <div className="col-span-1 space-y-2.5 lg:space-y-4">
            <h2 className="font-serif text-sm sm:text-base font-medium tracking-wide text-white">
              Collections
            </h2>
            <ul className="space-y-1.5 lg:space-y-2.5">
              {siteConfig.footerCollectionLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-xs sm:text-sm text-gray-300 hover:text-[#C6A56B] transition-colors inline-block py-0.5"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Connect With Us */}
          <div className="col-span-2 lg:col-span-1 space-y-3 lg:space-y-4 pt-2 border-t border-white/10 lg:border-t-0 lg:pt-0">
            <h2 className="font-serif text-sm sm:text-base font-medium tracking-wide text-white">
              Connect With Us
            </h2>
            <ul className="space-y-2 lg:space-y-3 text-xs sm:text-sm">
              <li>
                <a
                  href={getGeneralEnquiryWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-gray-300 hover:text-[#C6A56B] transition-colors break-words"
                >
                  <MessageCircle
                    className="h-4 w-4 text-[#C6A56B] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    WhatsApp Business ({siteConfig.customerWhatsAppDisplay})
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 text-gray-300 hover:text-[#C6A56B] transition-colors break-all"
                >
                  <Mail
                    className="h-4 w-4 text-[#C6A56B] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.email}</span>
                </a>
              </li>

              <li>
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-[#C6A56B] transition-colors inline-block"
                >
                  Instagram — @imarowatches
                </a>
              </li>

              <li className="flex flex-wrap gap-x-4 gap-y-1 lg:block lg:space-y-3">
                <span>
                  {siteConfig.social.facebook ? (
                    <a
                      href={siteConfig.social.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-300 hover:text-[#C6A56B] transition-colors inline-block"
                    >
                      Facebook
                    </a>
                  ) : (
                    <span className="text-gray-400 text-[11px] sm:text-xs uppercase tracking-wider">
                      Facebook • Placeholder (Coming Soon)
                    </span>
                  )}
                </span>

                <span className="lg:block">
                  {siteConfig.social.tiktok ? (
                    <a
                      href={siteConfig.social.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-300 hover:text-[#C6A56B] transition-colors inline-block"
                    >
                      TikTok
                    </a>
                  ) : (
                    <span className="text-gray-400 text-[11px] sm:text-xs uppercase tracking-wider">
                      TikTok • Placeholder (Coming Soon)
                    </span>
                  )}
                </span>
              </li>
            </ul>

            <div className="pt-0.5 lg:pt-1">
              <SocialLinks theme="dark" />
            </div>
          </div>
        </div>
      </Container>

      {/* Absolute Bottom Developer Credit Row — Strictly Centered */}
      <div className="border-t border-white/10 bg-[#0C1219]">
        <Container className="pt-4 pb-16 md:py-5">
          <p className="w-full px-4 md:px-20 text-center text-xs font-sans tracking-[0.03em] text-gray-400 leading-relaxed">
            {siteConfig.developer.creditTextPrefix}{" "}
            <a
              href={developerWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C6A56B] font-medium hover:underline underline-offset-4 transition-colors"
            >
              {siteConfig.developer.name}
            </a>
          </p>
        </Container>
      </div>
    </footer>
  );
}
