import { BrandIntroduction } from "@/components/home/BrandIntroduction";
import { BrandStory } from "@/components/home/BrandStory";
import { BrandValues } from "@/components/home/BrandValues";
import { CollectionShowcase } from "@/components/home/CollectionShowcase";
import { FeaturedWatches } from "@/components/home/FeaturedWatches";
import { HeroSection } from "@/components/home/HeroSection";
import { InstagramShowcase } from "@/components/home/InstagramShowcase";
import { NewArrivals } from "@/components/home/NewArrivals";
import { PromotionalBanner } from "@/components/home/PromotionalBanner";
import { WhatsAppCTA } from "@/components/home/WhatsAppCTA";

export default function HomePage() {
  return (
    <main className="flex-1">
      <HeroSection />
      <BrandIntroduction />
      <CollectionShowcase />
      <FeaturedWatches />
      <NewArrivals />
      <BrandValues />
      <BrandStory />
      <PromotionalBanner />
      <InstagramShowcase />
      <WhatsAppCTA />
    </main>
  );
}
