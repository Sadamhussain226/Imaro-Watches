import { Container } from "@/components/ui/Container";
import { MotionFade } from "@/components/ui/MotionFade";

export function BrandIntroduction() {
  return (
    <section className="bg-[#F5F1E8] py-16 sm:py-20 lg:py-24 border-y border-[#C6A56B]/20">
      <Container size="narrow">
        <MotionFade className="text-center space-y-5">
          <span className="inline-block text-xs font-medium uppercase tracking-[0.24em] text-[#C6A56B]">
            Horological Philosophy
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#101820] leading-[1.15]">
            Time Is Your Signature.
          </h2>
          <div
            aria-hidden="true"
            className="mx-auto h-[2px] w-14 bg-[#C6A56B]"
          />
          <p className="text-base sm:text-lg text-[#171717]/80 leading-relaxed max-w-2xl mx-auto">
            At IMARO WATCHES, we believe a watch is more than a way to measure
            time. It is an expression of personality, confidence and timeless
            style.
          </p>
        </MotionFade>
      </Container>
    </section>
  );
}
