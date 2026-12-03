import { Container } from "@/components/ui/Container";
import { MotionFade } from "@/components/ui/MotionFade";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { siteConfig } from "@/config/site";
import { getGeneralEnquiryWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppCTA() {
  return (
    <section className="bg-[#F5F1E8] py-16 sm:py-20 border-t border-[#C6A56B]/25">
      <Container size="narrow">
        <MotionFade className="rounded-[var(--radius-lg)] border border-[#C6A56B]/35 bg-white px-6 py-10 sm:px-12 sm:py-14 text-center shadow-[var(--shadow-card)] space-y-5">
          <span className="inline-block text-xs font-medium uppercase tracking-[0.22em] text-[#C6A56B]">
            Direct Concierge
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#101820]">
            Found Your Perfect Watch?
          </h2>
          <p className="mx-auto max-w-lg text-sm sm:text-base text-[#6B7280] leading-relaxed">
            Connect with IMARO WATCHES directly on WhatsApp Business and enquire
            about your favourite timepiece.
          </p>
          <div className="pt-2 flex flex-col items-center gap-3">
            <WhatsAppButton
              href={getGeneralEnquiryWhatsAppUrl()}
              label="Chat on WhatsApp"
              variant="primary"
              size="lg"
            />
            <span className="text-xs text-[#6B7280]">
              Official Customer WhatsApp: {siteConfig.customerWhatsAppDisplay}
            </span>
          </div>
        </MotionFade>
      </Container>
    </section>
  );
}
