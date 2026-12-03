import type { Metadata } from "next";
import Image from "next/image";
import { BrandValues } from "@/components/home/BrandValues";
import { CollectionShowcase } from "@/components/home/CollectionShowcase";
import { WhatsAppCTA } from "@/components/home/WhatsAppCTA";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MotionFade } from "@/components/ui/MotionFade";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Discover the design philosophy, vision, and signature collections of ${siteConfig.brandName}. Timeless style crafted as your personal signature.`,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `About Us | ${siteConfig.brandName}`,
    description:
      "Learn about IMARO WATCHES' brand philosophy, vision, and approach to watch design.",
    images: ["/images/branding/brand-story-watch.jpg"],
  },
};

const designApproach = [
  {
    eyebrow: "01 • Proportions",
    title: "Balanced Dial Architecture",
    description:
      "Every watch begins with clarity on the dial—clean hour indices, considered hand lengths, and uncluttered spacing that remain legible at a single glance.",
  },
  {
    eyebrow: "02 • Finishes",
    title: "Restrained Material Contrast",
    description:
      "Brushed stainless steel, midnight sunray tones, warm champagne gold accents, and textured leather straps are paired to complement both formal and everyday wardrobes.",
  },
  {
    eyebrow: "03 • Wearability",
    title: "Comfort From Morning to Evening",
    description:
      "Thoughtful case profiles and adaptable straps ensure each piece sits naturally on the wrist across daily commitments and celebratory occasions alike.",
  },
];

export default function AboutPage() {
  return (
    <main className="flex-1 bg-white">
      {/* Elegant Hero Banner */}
      <section className="relative overflow-hidden bg-[#101820] text-white py-14 sm:py-20 lg:py-24 border-b border-[#C6A56B]/20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-0 h-96 w-96 rounded-full bg-[#C6A56B]/10 blur-3xl"
        />

        <Container>
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "About Us" }]}
          />

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <MotionFade className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.24em] text-[#C6A56B]">
                <span className="h-px w-6 bg-[#C6A56B]" aria-hidden="true" />
                <span>About {siteConfig.brandName}</span>
              </span>

              <h1 className="font-serif text-3xl xs:text-4xl sm:text-5xl lg:text-[3.25rem] font-medium leading-[1.12] tracking-tight text-white">
                TIMELESS STYLE. YOUR PERSONAL SIGNATURE.
              </h1>

              <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-2xl">
                {siteConfig.brandName} brings together understated watch design,
                thoughtful finishing, and personal WhatsApp Business guidance
                for individuals who appreciate quiet confidence on the wrist.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <ButtonLink href="/watches" variant="primary" size="md">
                  Explore All Watches
                </ButtonLink>
                <ButtonLink href="/contact" variant="outlineLight" size="md">
                  Connect With Us
                </ButtonLink>
              </div>
            </MotionFade>

            <MotionFade delay={0.08} className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full max-w-md mx-auto overflow-hidden rounded-[var(--radius-lg)] border border-[#C6A56B]/30 bg-[#1B2630] shadow-2xl">
                <Image
                  src="/images/branding/brand-story-watch.jpg"
                  alt="IMARO WATCHES timepiece worn on a tailored sleeve"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover"
                />
              </div>
            </MotionFade>
          </div>
        </Container>
      </section>

      {/* About IMARO WATCHES & Brand Philosophy */}
      <section className="bg-[#F5F1E8] py-16 sm:py-20 lg:py-24 border-b border-[#C6A56B]/20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <MotionFade className="lg:col-span-6 space-y-5">
              <span className="inline-block text-xs font-medium uppercase tracking-[0.22em] text-[#C6A56B]">
                Brand Philosophy
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#101820] leading-[1.15]">
                Designed to Belong to Every Chapter of Your Day
              </h2>
              <div className="h-[2px] w-12 bg-[#C6A56B]" aria-hidden="true" />
              <p className="text-sm sm:text-base text-[#171717]/85 leading-relaxed">
                A memorable timepiece does not demand attention through excess.
                At {siteConfig.brandName}, we curate watches defined by clean
                geometry, calm tonal harmony, and reliable everyday poise—pieces
                that feel equally natural beside formal tailoring or relaxed
                weekend attire.
              </p>
              <p className="text-sm sm:text-base text-[#6B7280] leading-relaxed">
                Rather than overwhelming shoppers with endless disposable
                variants, every model in our showcase is selected to serve a
                clear aesthetic purpose across our Men&apos;s, Women&apos;s,
                Classic, Luxury, and Sport collections.
              </p>
            </MotionFade>

            <MotionFade delay={0.08} className="lg:col-span-6 space-y-5">
              <div className="rounded-[var(--radius-lg)] border border-[#C6A56B]/30 bg-white p-7 sm:p-9 shadow-[var(--shadow-subtle)] space-y-4">
                <span className="inline-block text-xs font-medium uppercase tracking-[0.22em] text-[#C6A56B]">
                  Our Vision
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#101820]">
                  Modern Refinement With Direct Personal Service
                </h3>
                <p className="text-sm sm:text-base text-[#6B7280] leading-relaxed">
                  Our vision is to make selecting a refined watch feel personal,
                  transparent, and unhurried. By pairing a curated digital
                  showcase with direct one-to-one WhatsApp Business
                  conversations, customers can ask questions, compare styles,
                  and place enquiries with genuine human guidance.
                </p>
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-md)] border border-[#E5E7EB] mt-4">
                  <Image
                    src="/images/hero/hero-watch.jpg"
                    alt="IMARO WATCHES close-up dial and champagne gold bezel"
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover"
                  />
                </div>
              </div>
            </MotionFade>
          </div>
        </Container>
      </section>

      {/* Our Approach to Watch Design */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container>
          <MotionFade>
            <SectionHeading
              eyebrow="Craft & Aesthetic"
              title="Our Approach to Watch Design"
              description="Three guiding principles shape how we curate every dial, case profile, and strap pairing."
            />
          </MotionFade>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {designApproach.map((item, idx) => (
              <MotionFade key={item.title} delay={idx * 0.06}>
                <div className="h-full rounded-[var(--radius-md)] border border-[#E5E7EB] bg-[#F5F1E8]/45 p-6 sm:p-8 space-y-3">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C6A56B]">
                    {item.eyebrow}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#101820]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#6B7280] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </MotionFade>
            ))}
          </div>
        </Container>
      </section>

      {/* Brand Values */}
      <BrandValues />

      {/* Collection Showcase */}
      <CollectionShowcase />

      {/* Direct WhatsApp Concierge CTA */}
      <WhatsAppCTA />
    </main>
  );
}
