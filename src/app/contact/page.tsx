import type { Metadata } from "next";
import { ExternalLink, Mail, MapPin, MessageCircle } from "lucide-react";
import { WhatsAppCTA } from "@/components/home/WhatsAppCTA";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MotionFade } from "@/components/ui/MotionFade";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { getGeneralEnquiryWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Reach ${siteConfig.brandName} directly via WhatsApp Business (${siteConfig.customerWhatsAppDisplay}), email (${siteConfig.email}), or Instagram for timepiece enquiries and orders.`,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `Contact Us | ${siteConfig.brandName}`,
    description: `Connect with ${siteConfig.brandName} on WhatsApp Business, email, or Instagram.`,
  },
};

export default function ContactPage() {
  const customerWhatsAppUrl = getGeneralEnquiryWhatsAppUrl();

  return (
    <main className="flex-1 bg-white">
      {/* Premium Contact Hero */}
      <section className="bg-[#101820] text-white py-14 sm:py-20 border-b border-[#C6A56B]/20">
        <Container>
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
          />

          <MotionFade className="mt-6 max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-[#C6A56B]">
              <span className="h-px w-6 bg-[#C6A56B]" aria-hidden="true" />
              <span>Customer Concierge</span>
            </span>
            <h1 className="font-serif text-3xl xs:text-4xl sm:text-5xl font-medium text-white leading-[1.12]">
              Connect With {siteConfig.brandName}
            </h1>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-2xl">
              Whether you are ready to order a watch, comparing dial sizes, or
              seeking guidance on a gift, our team responds directly through
              WhatsApp Business and email.
            </p>
          </MotionFade>
        </Container>
      </section>

      {/* Primary Contact Channels */}
      <section className="bg-[#F5F1E8]/60 py-14 sm:py-20">
        <Container>
          <MotionFade>
            <SectionHeading
              eyebrow="Official Channels"
              title="Direct Ways to Reach Us"
              description="All enquiries and orders are handled personally through our verified communication channels below."
            />
          </MotionFade>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* WhatsApp Business Contact Card */}
            <MotionFade delay={0.04}>
              <div className="flex h-full flex-col justify-between rounded-[var(--radius-md)] border border-[#C6A56B]/35 bg-white p-6 sm:p-8 shadow-[var(--shadow-subtle)] space-y-6">
                <div className="space-y-3">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#101820] text-[#C6A56B]">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="font-serif text-2xl font-medium text-[#101820]">
                    WhatsApp Business
                  </h2>
                  <p className="text-sm text-[#6B7280] leading-relaxed">
                    Fastest way to enquire about watch availability, pricing in{" "}
                    {siteConfig.currency}, and ordering details.
                  </p>
                  <p className="text-base font-semibold text-[#101820] pt-1">
                    {siteConfig.customerWhatsAppDisplay}
                  </p>
                </div>

                <ButtonLink
                  href={customerWhatsAppUrl}
                  external
                  variant="primary"
                  size="md"
                  className="w-full"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chat With Us</span>
                </ButtonLink>
              </div>
            </MotionFade>

            {/* Email Contact Card */}
            <MotionFade delay={0.08}>
              <div className="flex h-full flex-col justify-between rounded-[var(--radius-md)] border border-[#E5E7EB] bg-white p-6 sm:p-8 shadow-[var(--shadow-subtle)] space-y-6">
                <div className="space-y-3">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#101820] text-[#C6A56B]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="font-serif text-2xl font-medium text-[#101820]">
                    Business Email
                  </h2>
                  <p className="text-sm text-[#6B7280] leading-relaxed">
                    Write to us directly for general product questions,
                    corporate gifting enquiries, or assistance.
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-[#101820] break-all pt-1">
                    {siteConfig.email}
                  </p>
                </div>

                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-[#101820] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#1B2630] transition-colors"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send Us an Email</span>
                </a>
              </div>
            </MotionFade>

            {/* Instagram Contact Card */}
            <MotionFade delay={0.12}>
              <div className="flex h-full flex-col justify-between rounded-[var(--radius-md)] border border-[#E5E7EB] bg-white p-6 sm:p-8 shadow-[var(--shadow-subtle)] space-y-6">
                <div className="space-y-3">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#101820] text-[#C6A56B]">
                    <ExternalLink className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="font-serif text-2xl font-medium text-[#101820]">
                    Instagram Profile
                  </h2>
                  <p className="text-sm text-[#6B7280] leading-relaxed">
                    Follow our official Instagram profile for lookbook styling
                    and collection updates from {siteConfig.brandName}.
                  </p>
                  <p className="text-base font-semibold text-[#101820] pt-1">
                    @imarowatches
                  </p>
                </div>

                <ButtonLink
                  href={siteConfig.social.instagram}
                  external
                  variant="outline"
                  size="md"
                  className="w-full"
                >
                  <span>Follow on Instagram</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </MotionFade>
          </div>

          {/* Configurable Social Placeholders (Facebook & TikTok) */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="rounded-[var(--radius-md)] border border-[#E5E7EB] bg-white p-5 sm:p-6 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-serif text-lg font-medium text-[#101820]">
                  Facebook
                </h3>
                <p className="text-xs sm:text-sm text-[#6B7280]">
                  {siteConfig.social.facebook
                    ? "Visit our official Facebook page."
                    : "Official Facebook page link placeholder — coming soon."}
                </p>
              </div>
              {siteConfig.social.facebook ? (
                <ButtonLink
                  href={siteConfig.social.facebook}
                  external
                  variant="outline"
                  size="sm"
                >
                  Visit Page
                </ButtonLink>
              ) : (
                <span className="shrink-0 rounded-[var(--radius-sm)] bg-[#F3F4F6] px-3 py-1.5 text-xs font-medium text-[#6B7280]">
                  Placeholder
                </span>
              )}
            </div>

            <div className="rounded-[var(--radius-md)] border border-[#E5E7EB] bg-white p-5 sm:p-6 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-serif text-lg font-medium text-[#101820]">
                  TikTok
                </h3>
                <p className="text-xs sm:text-sm text-[#6B7280]">
                  {siteConfig.social.tiktok
                    ? "Watch timepiece showcases on TikTok."
                    : "Official TikTok profile link placeholder — coming soon."}
                </p>
              </div>
              {siteConfig.social.tiktok ? (
                <ButtonLink
                  href={siteConfig.social.tiktok}
                  external
                  variant="outline"
                  size="sm"
                >
                  Visit Profile
                </ButtonLink>
              ) : (
                <span className="shrink-0 rounded-[var(--radius-sm)] bg-[#F3F4F6] px-3 py-1.5 text-xs font-medium text-[#6B7280]">
                  Placeholder
                </span>
              )}
            </div>
          </div>

          {/* Conditional Business Address Section (Only rendered if actual address is configured) */}
          {siteConfig.address && (
            <div className="mt-8 rounded-[var(--radius-md)] border border-[#C6A56B]/30 bg-white p-6 sm:p-8 flex items-start gap-4">
              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#101820] text-[#C6A56B]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-medium text-[#101820]">
                  Business Address
                </h2>
                <p className="mt-1 text-sm text-[#6B7280]">
                  {siteConfig.address}
                </p>
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* Final WhatsApp CTA */}
      <WhatsAppCTA />
    </main>
  );
}
