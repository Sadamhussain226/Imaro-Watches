export interface NavigationItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  brandName: string;
  tagline: string;
  brandPositioning: string;
  description: string;
  url: string;
  country: string;
  address: string | null;
  currency: "PKR";
  currencySymbol: string;
  email: string;
  /** Customer ordering & enquiries ONLY — never mix with developerWhatsApp */
  customerWhatsApp: string;
  customerWhatsAppDisplay: string;
  logoPath: string;
  social: {
    instagram: string;
    facebook: string | null;
    tiktok: string | null;
  };
  developer: {
    name: string;
    /** Developer credit WhatsApp ONLY — never use for customer orders */
    developerWhatsApp: string;
    creditYear: string;
    creditTextPrefix: string;
    prefilledMessage: string;
  };
  announcementBar: {
    enabled: boolean;
    message: string;
    ctaLabel: string;
    ctaHref: string;
  };
  showcase: {
    bestSellingHeading: string;
    bestSellingSubheading: string;
    bestSellingBadgeLabel: string;
  };
  navigation: NavigationItem[];
  collectionLinks: NavigationItem[];
  footerQuickLinks: NavigationItem[];
  footerCollectionLinks: NavigationItem[];
}

export const siteConfig: SiteConfig = {
  brandName: "IMARO WATCHES",
  tagline: "Timeless Horology. Crafted for Distinction.",
  brandPositioning:
    "Curated luxury timepieces for discerning collectors across Pakistan, paired with personal WhatsApp Business concierge ordering.",
  description:
    "Discover IMARO WATCHES — a curated Pakistani luxury timepiece showcase featuring men's, women's, classic, luxury, and sport watches with direct WhatsApp Business ordering.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://imarowatches.store",
  country: "Pakistan",
  address: null, // Only rendered on /contact when an actual business address is provided
  currency: "PKR",
  currencySymbol: "PKR",
  email: "imadalics01@gmail.com",
  customerWhatsApp: "923275656838",
  customerWhatsAppDisplay: "+92 327 5656838",
  logoPath: "/images/logo/imaro-logo.svg",
  social: {
    instagram: "https://www.instagram.com/imarowatches?dmpr=dDV5NXBibTRydzM1",
    facebook: null, // Configurable placeholder until official Facebook URL is provided
    tiktok: null, // Configurable placeholder until official TikTok URL is provided
  },
  developer: {
    name: "Sadam Hussain",
    developerWhatsApp: "923419996269",
    creditYear: "2026",
    creditTextPrefix: "2026 Imaro Watches. Developed by",
    prefilledMessage:
      "Hello Sadam, I visited the IMARO WATCHES website and would like to discuss your development services.",
  },
  announcementBar: {
    enabled: true,
    message: "Discover Timeless Elegance with IMARO WATCHES",
    ctaLabel: "Explore Watches",
    ctaHref: "/watches",
  },
  showcase: {
    bestSellingHeading: "Signature Selection",
    bestSellingSubheading:
      "Curated flagship silhouettes chosen for everyday elegance and enduring craftsmanship.",
    bestSellingBadgeLabel: "Signature Pick",
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "All Watches", href: "/watches" },
    { label: "Men's Collection", href: "/collections/men" },
    { label: "Women's Collection", href: "/collections/women" },
    { label: "Classic Collection", href: "/collections/classic" },
    { label: "Luxury Collection", href: "/collections/luxury" },
    { label: "Sport Collection", href: "/collections/sport" },
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
  ],
  collectionLinks: [
    { label: "Men's Collection", href: "/collections/men" },
    { label: "Women's Collection", href: "/collections/women" },
    { label: "Classic Collection", href: "/collections/classic" },
    { label: "Luxury Collection", href: "/collections/luxury" },
    { label: "Sport Collection", href: "/collections/sport" },
  ],
  footerQuickLinks: [
    { label: "Home", href: "/" },
    { label: "All Watches", href: "/watches" },
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
  ],
  footerCollectionLinks: [
    { label: "Men", href: "/collections/men" },
    { label: "Women", href: "/collections/women" },
    { label: "Classic", href: "/collections/classic" },
    { label: "Luxury", href: "/collections/luxury" },
    { label: "Sport", href: "/collections/sport" },
  ],
};
