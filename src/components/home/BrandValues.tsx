import { Compass, Gem, Sparkles, Watch } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MotionFade } from "@/components/ui/MotionFade";
import { SectionHeading } from "@/components/ui/SectionHeading";

const brandPillars = [
  {
    icon: Compass,
    title: "Timeless Design",
    description:
      "Clean dial proportions and enduring silhouettes conceived to look poised today and years from now.",
  },
  {
    icon: Sparkles,
    title: "Everyday Elegance",
    description:
      "Balanced finishes that transition seamlessly from daytime business attire to formal evening gatherings.",
  },
  {
    icon: Watch,
    title: "Attention to Detail",
    description:
      "Thoughtful case contours, legible indices, and curated strap pairings examined across every detail.",
  },
  {
    icon: Gem,
    title: "Personal Style",
    description:
      "Distinctive collections designed to express quiet confidence and individual taste on every wrist.",
  },
];

export function BrandValues() {
  return (
    <section className="bg-[#101820] text-white py-16 sm:py-20 lg:py-24">
      <Container>
        <MotionFade>
          <SectionHeading
            theme="dark"
            eyebrow="The IMARO Standard"
            title="Crafted Around Four Pillars"
            description="Every timepiece in our showcase reflects deliberate design choices focused on poise, balance, and enduring wearability."
          />
        </MotionFade>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {brandPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <MotionFade key={pillar.title} delay={idx * 0.06}>
                <div className="h-full rounded-[var(--radius-md)] border border-[#C6A56B]/20 bg-[#1B2630]/75 p-6 sm:p-7 transition-colors duration-300 hover:border-[#C6A56B]/60">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C6A56B]/40 bg-[#101820] text-[#C6A56B]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-medium text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-gray-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </MotionFade>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
