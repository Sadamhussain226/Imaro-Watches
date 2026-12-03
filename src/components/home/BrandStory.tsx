import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MotionFade } from "@/components/ui/MotionFade";

export function BrandStory() {
  return (
    <section className="bg-[#F5F1E8] py-16 sm:py-20 lg:py-24 border-y border-[#C6A56B]/20">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Lifestyle Watch Photography */}
          <MotionFade className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-lg)] border border-[#C6A56B]/30 bg-[#1B2630] shadow-[var(--shadow-card)]">
                <Image
                  src="/images/branding/brand-story-watch.jpg"
                  alt="Lifestyle photograph of an IMARO gold and midnight leather watch worn on the wrist"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-3 -left-3 -z-10 h-full w-full rounded-[var(--radius-lg)] border border-[#C6A56B]/35"
              />
            </div>
          </MotionFade>

          {/* Editorial Narrative */}
          <MotionFade delay={0.1} className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-[#C6A56B]">
              <span className="h-px w-6 bg-[#C6A56B]" aria-hidden="true" />
              <span>Our Story</span>
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-medium text-[#101820] leading-[1.15]">
              More Than a Watch. A Reflection of You.
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#171717]/80 leading-relaxed">
              <p>
                IMARO WATCHES was envisioned for individuals who value quiet
                sophistication over fleeting ornament. Each timepiece in our
                curated collection is selected to anchor your wardrobe with
                purpose, poise, and character.
              </p>
              <p>
                From slim dress profiles tailored for formal evenings to
                assured chronographs built for everyday momentum, our focus
                remains singular: pairing refined aesthetics with personal
                concierge guidance directly through WhatsApp Business.
              </p>
            </div>

            <div className="pt-2">
              <ButtonLink href="/about" variant="navy" size="md">
                <span>Read Our Story</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </MotionFade>
        </div>
      </Container>
    </section>
  );
}
