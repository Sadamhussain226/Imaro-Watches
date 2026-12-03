import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { getGeneralEnquiryWhatsAppUrl } from "@/lib/whatsapp";

export default function NotFound() {
  return (
    <main className="flex-1 bg-[#F5F1E8] flex items-center py-20 sm:py-28">
      <Container size="narrow" className="text-center space-y-6">
        <span className="inline-block text-xs font-medium uppercase tracking-[0.25em] text-[#C6A56B]">
          Error 404
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-medium text-[#101820]">
          Timepiece Not Found
        </h1>
        <div
          aria-hidden="true"
          className="mx-auto h-[2px] w-14 bg-[#C6A56B]"
        />
        <p className="text-sm sm:text-base text-[#6B7280] max-w-md mx-auto leading-relaxed">
          The page or watch model you are looking for may have been moved or is
          no longer listed. Explore our current collections or reach out to our
          WhatsApp concierge for assistance.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <ButtonLink href="/watches" variant="navy">
            Explore All Watches
          </ButtonLink>
          <ButtonLink href="/" variant="outline">
            Return Home
          </ButtonLink>
          <WhatsAppButton
            href={getGeneralEnquiryWhatsAppUrl("finding a watch")}
            label="Ask on WhatsApp"
            variant="primary"
          />
        </div>
      </Container>
    </main>
  );
}
