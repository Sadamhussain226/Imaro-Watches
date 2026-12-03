import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MotionFade } from "@/components/ui/MotionFade";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#101820] text-white">
      {/* Subtle Ambient Gold Radial Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[#C6A56B]/10 blur-3xl"
      />

      <Container className="py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Copy */}
          <MotionFade className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.26em] text-[#C6A56B]">
              <span className="h-px w-6 bg-[#C6A56B]" aria-hidden="true" />
              <span>IMARO WATCHES</span>
            </span>

            <h1 className="font-serif text-4xl xs:text-[2.65rem] sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] font-medium leading-[1.08] tracking-tight text-white">
              Every Second.{" "}
              <span className="text-[#C6A56B] italic font-normal">
                A Statement.
              </span>
            </h1>

            <p className="mx-auto lg:mx-0 max-w-xl text-base sm:text-lg text-gray-300 leading-relaxed">
              Discover timeless elegance with watches designed to complement your
              personality and style.
            </p>

            <div className="flex flex-col xs:flex-row flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <ButtonLink
                href="#collections"
                variant="primary"
                size="lg"
                className="w-full xs:w-auto"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href="/watches"
                variant="outlineLight"
                size="lg"
                className="w-full xs:w-auto"
              >
                Discover Our Watches
              </ButtonLink>
            </div>
          </MotionFade>

          {/* Hero Watch Photography */}
          <MotionFade delay={0.1} className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              <div className="relative aspect-[16/11] sm:aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-lg)] border border-[#C6A56B]/25 bg-[#1B2630] shadow-2xl">
                <Image
                  src="/images/hero/hero-watch.jpg"
                  alt="IMARO WATCHES flagship midnight navy and champagne gold timepiece"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-[#101820]/50 via-transparent to-[#C6A56B]/10"
                />
              </div>

              {/* Subtle Architectural Accent Frame */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-[var(--radius-lg)] border border-[#C6A56B]/30"
              />
            </div>
          </MotionFade>
        </div>
      </Container>
    </section>
  );
}
