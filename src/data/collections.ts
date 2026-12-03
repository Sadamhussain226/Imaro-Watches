import type { WatchCollection, WatchCollectionSlug } from "@/types/product";

export const collections: WatchCollection[] = [
  {
    slug: "men",
    name: "Men",
    title: "Men's Collection",
    eyebrow: "Masculine Precision",
    description:
      "Architectural dials, balanced proportions, and enduring wrist presence designed for the modern gentleman.",
    image: "/images/collections/men-collection.jpg",
    imageAlt: "IMARO WATCHES Men's Collection luxury timepiece",
  },
  {
    slug: "women",
    name: "Women",
    title: "Women's Collection",
    eyebrow: "Graceful Poise",
    description:
      "Refined silhouettes, champagne gold accents, and understated poise tailored for every occasion.",
    image: "/images/collections/women-collection.jpg",
    imageAlt: "IMARO WATCHES Women's Collection refined wristwatch",
  },
  {
    slug: "classic",
    name: "Classic",
    title: "Classic Collection",
    eyebrow: "Timeless Heritage",
    description:
      "Clean dress dials, slim profiles, and enduring design codes that transcend fleeting trends.",
    image: "/images/collections/classic-collection.jpg",
    imageAlt: "IMARO WATCHES Classic Collection dress watch",
  },
  {
    slug: "luxury",
    name: "Luxury",
    title: "Luxury Collection",
    eyebrow: "Haute Aesthetics",
    description:
      "Statement horology finished with brushed metals, sapphire clarity, and commanding evening elegance.",
    image: "/images/collections/luxury-collection.jpg",
    imageAlt: "IMARO WATCHES Luxury Collection flagship timepiece",
  },
  {
    slug: "sport",
    name: "Sport",
    title: "Sport Collection",
    eyebrow: "Dynamic Endurance",
    description:
      "Chronograph versatility, robust steel construction, and confident performance built for active days.",
    image: "/images/collections/sport-collection.jpg",
    imageAlt: "IMARO WATCHES Sport Collection chronograph watch",
  },
];

export function getCollectionBySlug(
  slug: string
): WatchCollection | undefined {
  return collections.find(
    (collection) => collection.slug === (slug as WatchCollectionSlug)
  );
}
