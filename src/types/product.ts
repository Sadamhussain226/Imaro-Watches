export type WatchCollectionSlug =
  | "men"
  | "women"
  | "classic"
  | "luxury"
  | "sport";

export type WatchAvailability =
  | "available"
  | "in-stock"
  | "limited-stock"
  | "unavailable"
  | "out-of-stock";

export interface WatchImage {
  src: string;
  alt: string;
  label?: string;
}

export type WatchImageInput = string | WatchImage;

export interface WatchCustomSpecification {
  label: string;
  value: string;
}

export interface WatchSpecifications {
  movement?: string;
  caseMaterial?: string;
  strapMaterial?: string;
  dialColor?: string;
  caseDiameter?: string;
  caseSize?: string;
  displayType?: string;
  waterResistance?: string;
  crystal?: string;
  warranty?: string;
  other?: WatchCustomSpecification[];
}

export interface WatchProduct {
  id: string;
  slug: string;
  name: string;
  price: number;
  oldPrice?: number | null;
  category: string;
  collection: WatchCollectionSlug;
  secondaryCollections?: WatchCollectionSlug[];
  shortDescription?: string;
  description?: string;
  images: WatchImageInput[];
  featured: boolean;
  isNew: boolean;
  isSignature?: boolean;
  availability: WatchAvailability;
  sku?: string;
  specifications?: WatchSpecifications;
}

export interface WatchCollection {
  slug: WatchCollectionSlug;
  name: string;
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  imageAlt: string;
}
