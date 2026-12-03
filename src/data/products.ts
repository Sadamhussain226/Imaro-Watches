import type { WatchProduct } from "@/types/product";

/**
 * Central IMARO WATCHES product catalog.
 * Every showcase section, collection page, catalog filter, product detail page,
 * sitemap entry, and WhatsApp order message reads directly from this array.
 */
export const products: WatchProduct[] = [
  {
    id: "imaro-001",
    slug: "imaro-sovereign-midnight-gold",
    name: "IMARO Sovereign Midnight Gold",
    price: 34500,
    oldPrice: 39000,
    category: "Dress Watch",
    collection: "luxury",
    secondaryCollections: ["men", "classic"],
    shortDescription:
      "Midnight sunray dial framed by a brushed champagne gold case and supple leather strap.",
    description:
      "The Sovereign Midnight Gold embodies IMARO WATCHES' signature aesthetic—pairing a deep navy dial with warm champagne gold indices, sapphire-coated crystal, and a finely stitched genuine leather strap for effortless evening and formal wear.",
    images: [
      {
        src: "/images/products/sovereign-midnight-gold-1.jpg",
        alt: "IMARO Sovereign Midnight Gold front studio view",
        label: "Front View",
      },
      {
        src: "/images/hero/hero-watch.jpg",
        alt: "IMARO Sovereign Midnight Gold angled dark stone view",
        label: "Angled View",
      },
      {
        src: "/images/branding/brand-story-watch.jpg",
        alt: "IMARO Sovereign Midnight Gold wrist lifestyle view",
        label: "Wrist View",
      },
    ],
    featured: true,
    isNew: true,
    isSignature: true,
    availability: "in-stock",
    sku: "IMR-LUX-001",
    specifications: {
      movement: "Precision Japanese Quartz",
      caseMaterial: "316L Stainless Steel (Gold PVD)",
      caseDiameter: "40 mm",
      strapMaterial: "Full-Grain Calfskin Leather",
      displayType: "Analog (Three-Hand)",
      waterResistance: "5 ATM (50m)",
      crystal: "Scratch-Resistant Sapphire Coated",
      dialColor: "Midnight Navy Sunray",
      warranty: "1-Year Movement Warranty",
      other: [
        { label: "Clasp Type", value: "Classic Pin Buckle" },
      ],
    },
  },
  {
    id: "imaro-002",
    slug: "imaro-aurelia-champagne-petite",
    name: "IMARO Aurelia Champagne Petite",
    price: 27500,
    category: "Dress Watch",
    collection: "women",
    secondaryCollections: ["luxury", "classic"],
    shortDescription:
      "Slender 32mm champagne bezel timepiece crafted for refined feminine elegance.",
    description:
      "Designed to sit gracefully on the wrist, the Aurelia Champagne Petite balances a luminous warm ivory dial with a finely brushed gold-tone bracelet and minimalist baton markers.",
    images: [
      {
        src: "/images/products/aurelia-champagne-petite-1.jpg",
        alt: "IMARO Aurelia Champagne Petite women's watch",
      },
      {
        src: "/images/collections/women-collection.jpg",
        alt: "IMARO Aurelia Champagne Petite editorial angle",
      },
    ],
    featured: true,
    isNew: true,
    isSignature: true,
    availability: "in-stock",
    sku: "IMR-WMN-002",
    specifications: {
      movement: "Precision Quartz",
      caseMaterial: "316L Stainless Steel (Champagne Gold)",
      caseDiameter: "32 mm",
      strapMaterial: "Brushed Stainless Steel Link",
      waterResistance: "3 ATM (30m)",
      crystal: "Hardened Mineral Crystal",
      dialColor: "Warm Ivory",
      warranty: "1-Year Movement Warranty",
    },
  },
  {
    id: "imaro-003",
    slug: "imaro-heritage-silver-roman",
    name: "IMARO Heritage Silver Roman",
    price: 24900,
    category: "Classic Dress",
    collection: "classic",
    secondaryCollections: ["men"],
    shortDescription:
      "Crisp silver dial with classic Roman numerals and ultra-slim profile.",
    description:
      "A tribute to traditional watchmaking proportions, the Heritage Silver Roman pairs an understated sunray silver face with polished steel hands and an all-day comfortable black leather strap.",
    images: [
      {
        src: "/images/products/heritage-silver-roman-1.jpg",
        alt: "IMARO Heritage Silver Roman classic watch",
      },
      {
        src: "/images/collections/classic-collection.jpg",
        alt: "IMARO Heritage Silver Roman on honed limestone",
      },
    ],
    featured: true,
    isNew: false,
    isSignature: true,
    availability: "in-stock",
    sku: "IMR-CLS-003",
    specifications: {
      movement: "Japanese Quartz",
      caseMaterial: "Brushed 316L Stainless Steel",
      caseDiameter: "39 mm",
      strapMaterial: "Genuine Black Leather",
      waterResistance: "3 ATM (30m)",
      crystal: "Sapphire-Coated Mineral",
      dialColor: "Silver Sunburst",
      warranty: "1-Year Movement Warranty",
    },
  },
  {
    id: "imaro-004",
    slug: "imaro-valour-obsidian-chrono",
    name: "IMARO Valour Obsidian Chrono",
    price: 38500,
    oldPrice: 42000,
    category: "Chronograph",
    collection: "sport",
    secondaryCollections: ["men"],
    shortDescription:
      "Matte obsidian chronograph with luminous markers and tachymeter bezel.",
    description:
      "Engineered for bold daily versatility, the Valour Obsidian Chrono delivers multi-register stopwatch precision inside a solid dark-brushed steel case.",
    images: [
      {
        src: "/images/products/valour-obsidian-chrono-1.jpg",
        alt: "IMARO Valour Obsidian Chrono sport watch front view",
        label: "Front View",
      },
      {
        src: "/images/collections/sport-collection.jpg",
        alt: "IMARO Valour Obsidian Chrono dial close-up",
        label: "Dial Detail",
      },
      {
        src: "/images/collections/men-collection.jpg",
        alt: "IMARO Valour Obsidian Chrono wrist styling view",
        label: "Wrist View",
      },
    ],
    featured: true,
    isNew: true,
    isSignature: false,
    availability: "limited-stock",
    sku: "IMR-SPT-004",
    specifications: {
      movement: "Multi-Function Quartz Chronograph",
      caseMaterial: "316L Stainless Steel (Gunmetal)",
      caseDiameter: "42 mm",
      strapMaterial: "Solid Link Stainless Steel",
      displayType: "Analog Chronograph",
      waterResistance: "10 ATM (100m)",
      crystal: "Anti-Reflective Sapphire Coated",
      dialColor: "Obsidian Matte Black",
      warranty: "1-Year Movement Warranty",
    },
  },
  {
    id: "imaro-005",
    slug: "imaro-monarch-gold-reserve",
    name: "IMARO Monarch Gold Reserve",
    price: 44500,
    category: "Luxury Automatic",
    collection: "luxury",
    secondaryCollections: ["men"],
    shortDescription:
      "Faceted sapphire clarity and deep midnight dial set in warm champagne gold.",
    description:
      "Designed as an unmistakable evening statement, the Monarch Gold Reserve frames a rich midnight sunray face inside a high-polish champagne gold bezel with fine baton indices.",
    images: [
      {
        src: "/images/products/monarch-gold-reserve-1.jpg",
        alt: "IMARO Monarch Gold Reserve luxury timepiece",
      },
      {
        src: "/images/collections/luxury-collection.jpg",
        alt: "IMARO Monarch Gold Reserve on veined marble",
      },
    ],
    featured: true,
    isNew: false,
    isSignature: true,
    availability: "in-stock",
    sku: "IMR-LUX-005",
    specifications: {
      movement: "Automatic Mechanical",
      caseMaterial: "316L Stainless Steel (18K Gold PVD)",
      caseDiameter: "41 mm",
      strapMaterial: "Saddle-Stitched Dark Leather",
      waterResistance: "5 ATM (50m)",
      crystal: "Domed Sapphire Crystal",
      dialColor: "Deep Midnight Sunray",
      warranty: "2-Year Movement Warranty",
    },
  },
  {
    id: "imaro-006",
    slug: "imaro-celesta-ivory-mesh",
    name: "IMARO Celesta Ivory Mesh",
    price: 23500,
    oldPrice: 26000,
    category: "Minimalist Dress",
    collection: "women",
    secondaryCollections: ["classic"],
    shortDescription:
      "Featherlight Milanese mesh bracelet paired with a warm ivory dial.",
    description:
      "Effortlessly fluid on the wrist, the Celesta Ivory Mesh pairs a supple champagne gold Milanese strap with a clean pearl-toned face for daytime elegance.",
    images: [
      {
        src: "/images/products/celesta-ivory-mesh-1.jpg",
        alt: "IMARO Celesta Ivory Mesh women's wristwatch",
      },
    ],
    featured: false,
    isNew: true,
    isSignature: false,
    availability: "in-stock",
    sku: "IMR-WMN-006",
    specifications: {
      movement: "Slim Japanese Quartz",
      caseMaterial: "316L Stainless Steel (Champagne Tone)",
      caseDiameter: "30 mm",
      strapMaterial: "Fine Milanese Steel Mesh",
      waterResistance: "3 ATM (30m)",
      crystal: "Hardened Mineral Crystal",
      dialColor: "Soft Ivory Pearl",
      warranty: "1-Year Movement Warranty",
    },
  },
  {
    id: "imaro-007",
    slug: "imaro-windsor-cobalt-steel",
    name: "IMARO Windsor Cobalt Steel",
    price: 29900,
    category: "Everyday Steel",
    collection: "men",
    secondaryCollections: ["sport", "classic"],
    shortDescription:
      "Deep cobalt blue dial contrasted against crisp brushed stainless steel.",
    description:
      "Built for sharp office tailoring and weekend versatility alike, the Windsor Cobalt Steel balances a sunray blue dial with an integrated three-link steel bracelet.",
    images: [
      {
        src: "/images/products/windsor-cobalt-steel-1.jpg",
        alt: "IMARO Windsor Cobalt Steel men's watch",
      },
    ],
    featured: true,
    isNew: false,
    isSignature: false,
    availability: "in-stock",
    sku: "IMR-MEN-007",
    specifications: {
      movement: "Precision Japanese Quartz",
      caseMaterial: "Brushed 316L Stainless Steel",
      caseDiameter: "40 mm",
      strapMaterial: "Brushed Stainless Steel Bracelet",
      waterResistance: "5 ATM (50m)",
      crystal: "Sapphire-Coated Mineral",
      dialColor: "Cobalt Blue Sunburst",
      warranty: "1-Year Movement Warranty",
    },
  },
  {
    id: "imaro-008",
    slug: "imaro-noir-minimalist-leather",
    name: "IMARO Noir Minimalist Leather",
    price: 21500,
    category: "Minimalist Dress",
    collection: "classic",
    secondaryCollections: ["men", "women"],
    shortDescription:
      "Monochrome matte black dial with slim silhouette and tonal leather strap.",
    description:
      "Pure restraint in matte obsidian and brushed silver, the Noir Minimalist Leather delivers modern architectural clarity suited to any minimalist wardrobe.",
    images: [
      {
        src: "/images/products/noir-minimalist-leather-1.jpg",
        alt: "IMARO Noir Minimalist Leather watch",
      },
    ],
    featured: false,
    isNew: false,
    isSignature: false,
    availability: "in-stock",
    sku: "IMR-CLS-008",
    specifications: {
      movement: "Japanese Quartz",
      caseMaterial: "316L Stainless Steel",
      caseDiameter: "38 mm",
      strapMaterial: "Matte Black Calfskin Leather",
      waterResistance: "3 ATM (30m)",
      crystal: "Hardened Mineral Crystal",
      dialColor: "Matte Black",
      warranty: "1-Year Movement Warranty",
    },
  },
  {
    id: "imaro-009",
    slug: "imaro-meridian-silver-leather",
    name: "IMARO Meridian Silver Leather",
    price: 22900,
    category: "Classic Dress",
    collection: "classic",
    secondaryCollections: ["men"],
    shortDescription:
      "Polished silver bezel with clean baton indices and dark espresso leather.",
    description:
      "Inspired by mid-century dress chronometers, the Meridian Silver Leather brings warm leather texture together with crisp metallic dial legibility.",
    images: [
      {
        src: "/images/products/meridian-silver-leather-1.jpg",
        alt: "IMARO Meridian Silver Leather classic dress watch",
      },
    ],
    featured: false,
    isNew: false,
    isSignature: false,
    availability: "in-stock",
    sku: "IMR-CLS-009",
    specifications: {
      movement: "Precision Quartz",
      caseMaterial: "Polished 316L Stainless Steel",
      caseDiameter: "39 mm",
      strapMaterial: "Genuine Espresso Leather",
      waterResistance: "3 ATM (30m)",
      crystal: "Sapphire-Coated Mineral",
      dialColor: "Warm Silver",
      warranty: "1-Year Movement Warranty",
    },
  },
  {
    id: "imaro-010",
    slug: "imaro-veloce-steel-chrono",
    name: "IMARO Veloce Steel Chrono",
    price: 36000,
    category: "Chronograph",
    collection: "sport",
    secondaryCollections: ["men"],
    shortDescription:
      "Brushed stainless steel sport chronograph with high-contrast subdials.",
    description:
      "Designed for precision timing and rugged poise, the Veloce Steel Chrono pairs bold pushers and crisp minute tracks with comfortable all-steel construction.",
    images: [
      {
        src: "/images/products/veloce-steel-chrono-1.jpg",
        alt: "IMARO Veloce Steel Chrono sport watch",
      },
    ],
    featured: false,
    isNew: false,
    isSignature: false,
    availability: "in-stock",
    sku: "IMR-SPT-010",
    specifications: {
      movement: "Quartz Chronograph",
      caseMaterial: "316L Stainless Steel",
      caseDiameter: "42 mm",
      strapMaterial: "Solid Stainless Steel Link",
      waterResistance: "10 ATM (100m)",
      crystal: "Anti-Reflective Mineral",
      dialColor: "Slate & Steel Contrast",
      warranty: "1-Year Movement Warranty",
    },
  },
  {
    id: "imaro-011",
    slug: "imaro-imperial-brown-chrono",
    name: "IMARO Imperial Brown Chronograph",
    price: 39500,
    oldPrice: 43500,
    category: "Luxury Chronograph",
    collection: "men",
    secondaryCollections: ["luxury", "sport"],
    shortDescription:
      "Warm gold-toned chronograph paired with rich chestnut leather strap.",
    description:
      "Bridging executive refinement with chronograph complication, the Imperial Brown Chronograph highlights warm champagne accents over a classic heritage leather strap.",
    images: [
      {
        src: "/images/products/imperial-brown-chrono-1.jpg",
        alt: "IMARO Imperial Brown Chronograph men's luxury watch",
      },
    ],
    featured: true,
    isNew: false,
    isSignature: true,
    availability: "in-stock",
    sku: "IMR-MEN-011",
    specifications: {
      movement: "Multi-Register Quartz Chronograph",
      caseMaterial: "316L Stainless Steel (Gold Tone)",
      caseDiameter: "41 mm",
      strapMaterial: "Chestnut Stitched Leather",
      waterResistance: "5 ATM (50m)",
      crystal: "Sapphire-Coated Crystal",
      dialColor: "Champagne & Charcoal",
      warranty: "1-Year Movement Warranty",
    },
  },
  {
    id: "imaro-012",
    slug: "imaro-serene-pearl-edition",
    name: "IMARO Serene Pearl Edition",
    price: 31500,
    category: "Women's Luxury",
    collection: "women",
    secondaryCollections: ["luxury"],
    shortDescription:
      "Refined feminine dress watch with luminous dial and subtle golden warmth.",
    description:
      "Crafted for celebratory evenings and graceful everyday wear, the Serene Pearl Edition reflects IMARO WATCHES' dedication to balanced feminine proportions.",
    images: [
      {
        src: "/images/products/serene-pearl-edition-1.jpg",
        alt: "IMARO Serene Pearl Edition women's luxury watch",
      },
    ],
    featured: true,
    isNew: false,
    isSignature: false,
    availability: "limited-stock",
    sku: "IMR-WMN-012",
    specifications: {
      movement: "Precision Japanese Quartz",
      caseMaterial: "316L Stainless Steel (Gold PVD)",
      caseDiameter: "34 mm",
      strapMaterial: "Fine Link Bracelet",
      waterResistance: "3 ATM (30m)",
      crystal: "Sapphire-Coated Mineral",
      dialColor: "Warm Mother-of-Pearl",
      warranty: "1-Year Movement Warranty",
    },
  },
];

export function getProductBySlug(slug: string): WatchProduct | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCollection(
  collectionSlug: string
): WatchProduct[] {
  return products.filter(
    (product) =>
      product.collection === collectionSlug ||
      product.secondaryCollections?.includes(
        collectionSlug as WatchProduct["collection"]
      )
  );
}
