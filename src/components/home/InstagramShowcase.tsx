import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MotionFade } from "@/components/ui/MotionFade";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";

const lookbookGallery = [
  {
    src: "/images/branding/gallery-1.jpg",
    alt: "Gold chronograph wristwatch with stitched leather strap — IMARO lookbook visual",
  },
  {
    src: "/images/branding/gallery-2.jpg",
    alt: "Stainless steel classic wristwatch close-up — IMARO lookbook visual",
  },
  {
    src: "/images/branding/gallery-3.jpg",
    alt: "Classic leather strap watch flat-lay styling — IMARO lookbook visual",
  },
  {
    src: "/images/branding/gallery-4.jpg",
    alt: "Silver and black dial chronograph detail — IMARO lookbook visual",
  },
];

export function InstagramShowcase() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <MotionFade>
          <SectionHeading
            eyebrow="@imarowatches • Visual Lookbook"
            title="Follow the World of IMARO."
            description="Curated horological styling previews from our lookbook. Visit our official Instagram profile for brand updates and upcoming releases."
          />
        </MotionFade>

        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {lookbookGallery.map((item, idx) => (
            <MotionFade key={item.src} delay={idx * 0.05}>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit IMARO WATCHES on Instagram"
                className="group relative block aspect-square overflow-hidden rounded-[var(--radius-md)] border border-[#E5E7EB] bg-[#F3F4F6]"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#101820]/0 transition-colors duration-300 group-hover:bg-[#101820]/25"
                />
              </a>
            </MotionFade>
          ))}
        </div>

        <div className="mt-10 text-center">
          <ButtonLink
            href={siteConfig.social.instagram}
            external
            variant="outline"
            size="md"
          >
            <span>Follow on Instagram</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
