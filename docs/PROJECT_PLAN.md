# IMARO WATCHES — Complete Project Blueprint & Architecture Plan

> **Phase**: Stage 1 (Planning & Architecture)  
> **Status**: Pending Approval before Implementation  
> **Brand**: IMARO WATCHES (Pakistan | PKR | WhatsApp Business Ordering)

---

## 1. Workspace Inspection Summary

- **Repository State**: Greenfield empty workspace at `c:\Users\User\OneDrive\Desktop\Imaro-Watches`.
- **Available Runtime & Tooling**:
  - Node.js `v22.15.0`
  - npm `10.9.2`
  - Git `2.48.1.windows.1`
  - (`pnpm` is not installed; `npm` will be used for package installation and scripts.)
- **Target Package Baseline**:
  - `next` (`^16.x`, App Router)
  - `react` & `react-dom` (`^19.x`)
  - `typescript` (`^5.x`)
  - `tailwindcss` (`^4.x` via `@tailwindcss/postcss`)
  - `lucide-react` (crisp UI & navigation icons)
  - `framer-motion` (subtle luxury motion & transitions)

---

## 2. Business & Functional Architecture

### Core Operating Model
IMARO WATCHES operates as a **high-craft luxury watch showcase** connected directly to **WhatsApp Business** for concierge ordering and customer enquiries.

- **Included**:
  - Editorial homepage showcase (15 ordered sections including Announcement Bar and Footer)
  - Full catalog page (`/watches`) with search, collection/category filtering, availability filtering, and price/featured sorting
  - Dedicated collection routes (`/collections/men`, `/collections/women`, `/collections/classic`, `/collections/luxury`, `/collections/sport`)
  - Detailed watch pages (`/watches/[slug]`) with interactive multi-angle gallery, full horological specifications, PKR pricing, availability badge, and dynamic WhatsApp order CTA
  - Brand pages (`/about`, `/contact`) and branded `404` page
- **Explicitly Excluded**:
  - No shopping cart, checkout, payment gateway, customer accounts, order database, admin panel, or simulated order confirmations.

### Number & Link Governance
| Purpose | Value | Where Allowed |
| --- | --- | --- |
| Customer Ordering WhatsApp | `+92 327 5656838` (`923275656838`) | Product cards, product detail pages, header/mobile CTA, homepage WhatsApp CTA, contact page |
| Business Email | `imadalics01@gmail.com` | Contact page, footer contact block, metadata/JSON-LD |
| Instagram | `https://www.instagram.com/imarowatches?dmpr=dDV5NXBibTRydzM1` | Header/footer social links, Instagram showcase CTA, contact page |
| Facebook / TikTok | `null` (configurable placeholder in `site.ts`) | Rendered conditionally only when a valid URL is configured |
| Developer Credit WhatsApp | `923419926269` *(verify vs `03419996269`)* | **ONLY** the `Sadam Hussain` link in the bottom-center footer credit |

---

## 3. Complete Folder & File Architecture

```text
Imaro-Watches/
├── GEMINI.md                              # Permanent project governance & engineering rules
├── README.md                              # Setup, scripts, and architecture overview
├── package.json                           # Dependencies & npm scripts
├── next.config.ts                         # Next.js configuration (image optimization, strict mode)
├── tsconfig.json                          # TypeScript strict configuration & @/* path alias
├── postcss.config.mjs                     # Tailwind CSS v4 PostCSS plugin
├── docs/
│   ├── PROJECT_PLAN.md                    # Complete blueprint, design system & 13-stage roadmap
│   ├── PRODUCT_MANAGEMENT.md              # Non-technical guide to adding/editing watches & prices
│   └── IMAGE_SOURCES.md                   # Attribution & replaceable filename log for local assets
├── public/
│   ├── favicon.ico                        # Brand favicon (plus app/icon.svg for crisp SVG icon)
│   └── images/
│       ├── logo/                          # Brand wordmark/monogram assets
│       ├── hero/                          # Hero banner photography (desktop & mobile friendly)
│       ├── products/                      # Watch studio & wrist photography (by slug/angle)
│       ├── collections/                   # Cover imagery for Men, Women, Classic, Luxury, Sport
│       └── branding/                      # Brand story, craftsmanship & Instagram grid imagery
└── src/
    ├── app/
    │   ├── layout.tsx                     # Root RSC layout: fonts, metadata, AnnouncementBar, Header, Footer
    │   ├── globals.css                    # Tailwind v4 @import + @theme luxury tokens & base styles
    │   ├── page.tsx                       # Homepage composing the 12 main showcase sections
    │   ├── not-found.tsx                  # Branded 404 page with navigation back to collections
    │   ├── sitemap.ts                     # Dynamic XML sitemap (static routes + collections + products)
    │   ├── robots.ts                      # Search engine crawl directives
    │   ├── watches/
    │   │   ├── page.tsx                   # All watches catalog with URL/client search, filter & sort
    │   │   └── [slug]/
    │   │       └── page.tsx               # Individual watch detail page + JSON-LD Product schema
    │   ├── collections/
    │   │   └── [slug]/
    │   │       └── page.tsx               # Collection landing page (men/women/classic/luxury/sport)
    │   ├── about/
    │   │   └── page.tsx                   # Brand heritage, craftsmanship & philosophy
    │   └── contact/
    │       └── page.tsx                   # Direct WhatsApp concierge, email & social channels
    ├── components/
    │   ├── layout/
    │   │   ├── AnnouncementBar.tsx        # Top promotional/service ribbon (Midnight Navy / Gold)
    │   │   ├── Header.tsx                 # Sticky responsive header coordinating desktop & mobile nav
    │   │   ├── DesktopNavigation.tsx      # Clean horizontal links + collection dropdown/links
    │   │   ├── MobileNavigation.tsx       # Accessible slide-over mobile drawer ('use client')
    │   │   └── Footer.tsx                 # Brand columns, navigation, contact, exact developer credit
    │   ├── home/
    │   │   ├── HeroSection.tsx            # Full-bleed luxury hero with editorial headline & CTAs
    │   │   ├── BrandIntroduction.tsx      # Minimalist positioning statement on Warm Ivory
    │   │   ├── CollectionShowcase.tsx     # 5-collection visual editorial grid
    │   │   ├── FeaturedWatches.tsx        # Curated featured timepieces grid
    │   │   ├── NewArrivals.tsx            # Latest additions (`isNew: true`)
    │   │   ├── BestSellingShowcase.tsx    # Configurable showcase label (no unverified sales claims)
    │   │   ├── BrandValues.tsx            # Core pillars (Precision, Craft, Trust, Concierge)
    │   │   ├── WhyChooseImaro.tsx         # Dedicated "Why Choose IMARO WATCHES" value grid
    │   │   ├── BrandStory.tsx             # Split editorial narrative + lifestyle wrist photography
    │   │   ├── PromotionalBanner.tsx      # Midnight Navy luxury statement banner
    │   │   ├── InstagramShowcase.tsx      # Curated visual feed linking to @imarowatches
    │   │   └── WhatsAppCTA.tsx            # Direct concierge WhatsApp call-to-action band
    │   ├── products/
    │   │   ├── ProductCard.tsx            # Reusable card: image, badge, name, PKR price, quick actions
    │   │   ├── ProductGrid.tsx            # Responsive 1/2/3/4-column watch grid + empty state
    │   │   ├── WatchCatalogClient.tsx     # Client coordinator for search, filters, and sorting
    │   │   ├── ProductGallery.tsx         # Interactive multi-image gallery & thumbnails ('use client')
    │   │   ├── ProductInfo.tsx            # Specs table, availability, SKU, description & WhatsApp CTA
    │   │   ├── ProductPrice.tsx           # Formatted PKR pricing with optional compare-at oldPrice
    │   │   ├── ProductFilters.tsx         # Collection, category & availability filters ('use client')
    │   │   ├── ProductSearch.tsx          # Debounced/instant catalog search input ('use client')
    │   │   ├── ProductSort.tsx            # Featured, Price Low-High, Price High-Low, Newest ('use client')
    │   │   └── RelatedProducts.tsx        # Matching collection/category watches on detail page
    │   └── ui/
    │       ├── Button.tsx                 # Primary Gold, Dark Navy, Outline & Ghost variants
    │       ├── Container.tsx              # Consistent max-width (1280px–1440px) & responsive padding
    │       ├── SectionHeading.tsx         # Playfair heading + eyebrow label + subtle gold divider
    │       ├── Badge.tsx                  # New, Featured, Showcase, In Stock / Limited Stock badges
    │       ├── WhatsAppButton.tsx         # Specialized external `wa.me` button with safe rel/target
    │       ├── SocialLinks.tsx            # Renders Instagram + configured Facebook/TikTok safely
    │       └── MotionFade.tsx             # Subtle Framer Motion reveal respecting reduced motion
    ├── config/
    │   └── site.ts                        # Central business, WhatsApp, social, nav & showcase config
    ├── data/
    │   ├── products.ts                    # Single source of truth for all watch SKUs & specs
    │   └── collections.ts                 # Collection metadata, descriptions & cover image paths
    ├── lib/
    │   ├── whatsapp.ts                    # WhatsApp URL builders with strict number separation
    │   ├── catalog.ts                     # Pure filter/sort/search/lookup helpers over products.ts
    │   └── utils.ts                       # PKR currency formatter, URL builder & className utilities
    └── types/
        └── product.ts                     # TypeScript interfaces for Watch, Collection & Specs
```

### Explained Modifications vs. Starter Sketch
1. **Placed `GEMINI.md` and `README.md` at workspace root** instead of inside `docs/`: Antigravity automatically reads `GEMINI.md` from the repository root, and `README.md` belongs at root for standard Git/Next.js tooling. `PROJECT_PLAN.md`, `PRODUCT_MANAGEMENT.md`, and `IMAGE_SOURCES.md` live inside `docs/`.
2. **Added `WhyChooseImaro.tsx` and `BestSellingShowcase.tsx` to `components/home/`**: Ensures every required homepage section in the prompt's 15-section order has a dedicated, clean module.
3. **Added `WatchCatalogClient.tsx` and `lib/catalog.ts`**: Keeps `/watches` and `/collections/[slug]` pages as Server Components while isolating search/filter/sort state into a minimal client shell with pure, testable filtering logic.
4. **Added `app/sitemap.ts` and `app/robots.ts`**: Native Next.js App Router metadata routes instead of manual static XML/TXT files so newly added watches in `products.ts` automatically appear in `sitemap.xml`.
5. **Added `ui/MotionFade.tsx`**: Centralizes Framer Motion viewport transitions and `useReducedMotion()` support so animations stay subtle and consistent without turning entire sections into client components unnecessarily.

---

## 4. Design System Specification

### Color Palette & Semantic Roles
| Token | Hex | Usage |
| --- | --- | --- |
| `--color-navy` | `#101820` | Header, footer, hero backdrop, promotional banner |
| `--color-charcoal` | `#1B2630` | Secondary dark surfaces, dark hover states, subtle dark borders |
| `--color-gold` | `#C6A56B` | Primary CTAs, active nav underline, icons, badges, highlights, developer link |
| `--color-ivory` | `#F5F1E8` | Brand introduction, collection showcase, brand story, editorial bands |
| `--color-white` | `#FFFFFF` | Product cards, watch detail surface, clean alternating sections |
| `--color-gray` | `#F3F4F6` | Neutral borders, filter pills, spec row striping, image loading backdrop |
| `--color-ink` | `#171717` | Primary headings & body copy on light backgrounds |
| `--color-muted` | `#6B7280` | Captions, SKU labels, secondary descriptions |

### Typography Scale
- **Display / Editorial (`Playfair Display`)**:
  - Hero H1: `clamp(2.25rem, 4.5vw, 4.25rem)`, line-height `1.08`, tracking `-0.02em`
  - Section H2: `clamp(1.75rem, 3vw, 2.75rem)`, line-height `1.15`
  - Subheadings H3: `1.25rem` – `1.5rem`
- **UI & Body (`Inter`)**:
  - Body text: `1rem` (`16px`), line-height `1.65`
  - Nav & Buttons: `Inter Medium (500)`, subtle letter-spacing (`0.04em` for uppercase eyebrows/buttons)
  - Product Names & PKR Prices: `Inter SemiBold (600)` with `tabular-nums` on prices

### Responsive Breakpoints & Grid Rules
- **320px – 430px (Mobile)**: Single-column cards or compact 2-column grid where spacing allows (single column on `320px` for generous breathing room, 2-column from `sm`/`430px`+ or clean 1-col -> 2-col `sm` -> 3-col `lg` -> 4-col `xl`), slide-over navigation drawer, sticky bottom or prominent full-width WhatsApp CTA on product detail pages.
- **768px (Tablet)**: 2-column editorial splits, 2–3 column product grids.
- **1024px – 1920px (Laptop & Large Desktop)**: Centered `Container` (`max-w-7xl` / `1320px`) with generous outer margins so ultra-wide `1920px` screens feel museum-grade rather than stretched.

---

## 5. Product Data Flow & TypeScript Schema

```ts
// src/types/product.ts (Planned Blueprint)
export type WatchCollectionSlug = 'men' | 'women' | 'classic' | 'luxury' | 'sport';
export type WatchAvailability = 'in-stock' | 'limited-stock' | 'out-of-stock';

export interface WatchSpecifications {
  movement: string;
  caseMaterial: string;
  caseDiameter: string;
  strapMaterial: string;
  waterResistance: string;
  crystal: string;
  dialColor: string;
  warranty?: string;
}

export interface WatchProduct {
  id: string;
  slug: string;
  name: string;
  price: number; // Stored as numeric PKR value, e.g., 28500
  oldPrice?: number;
  category: string; // e.g., "Chronograph", "Dress Watch", "Automatic"
  collection: WatchCollectionSlug;
  secondaryCollections?: WatchCollectionSlug[];
  shortDescription: string;
  description: string;
  images: { src: string; alt: string }[];
  featured: boolean;
  isNew: boolean;
  showcaseBadge?: string; // Configurable label for Best-Selling Showcase (e.g. "Signature Pick")
  availability: WatchAvailability;
  sku: string;
  specifications: WatchSpecifications;
}
```

### Automatic Propagation Flow
1. Edit or add a watch object in `src/data/products.ts`.
2. **Homepage**: `FeaturedWatches`, `NewArrivals`, and `BestSellingShowcase` automatically pull filtered slices.
3. **Catalog (`/watches`) & Collections (`/collections/[slug]`)**: Automatically render updated cards, filters, counts, and PKR formatting (`Rs. 28,500` / `PKR 28,500`).
4. **Product Detail (`/watches/[slug]`)**: `generateStaticParams` pre-renders every slug; `generateMetadata` & JSON-LD `Product` schema update automatically.
5. **WhatsApp Messages & Sitemap**: `getProductWhatsAppUrl(product)` and `src/app/sitemap.ts` update automatically with zero manual duplication.

---

## 6. WhatsApp Integration Architecture (`src/lib/whatsapp.ts`)

### Customer Functions (`923275656838`)
1. `getWhatsAppUrl(message: string)`:
   - Encodes `message` with `encodeURIComponent` and returns `https://wa.me/923275656838?text=...`.
2. `getProductWhatsAppUrl(product: WatchProduct)`:
   - Constructs a clean multiline enquiry message containing:
     - Brand: `IMARO WATCHES`
     - Product Name: `product.name`
     - SKU: `product.sku` (included whenever present)
     - Price: Formatted PKR price (e.g., `PKR 28,500`)
     - Product URL: `${siteConfig.url}/watches/${product.slug}`
3. `getGeneralEnquiryWhatsAppUrl(context?: string)`:
   - Prefills a polite general enquiry message for `IMARO WATCHES` (used on Header/Homepage CTA/Contact page).

### Developer Credit Function (`923419926269`)
4. `getDeveloperWhatsAppUrl()`:
   - Isolated helper reading **only** `siteConfig.developer.whatsappNumber` (`923419926269`).
   - Prefilled message:
     `Hello Sadam, I visited the IMARO WATCHES website and would like to discuss your development services.`
   - Consumed **only** in `Footer.tsx` on the `Sadam Hussain` anchor element.

---

## 7. Exact Developer Credit Implementation Plan (`Footer.tsx`)

At the absolute bottom of `Footer.tsx`, below the main footer grid and a subtle `border-t border-white/10` divider:
- Full-width centered container (`text-center text-xs tracking-wide text-gray-400`).
- Exact rendered sentence:
  `2026 Imaro Watches. Developed by ` followed immediately by `<a href={getDeveloperWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="text-[#C6A56B] hover:underline transition-colors">Sadam Hussain</a>`.
- Exact visible text reads: `2026 Imaro Watches. Developed by Sadam Hussain`.
- Only `Sadam Hussain` carries `#C6A56B` and the WhatsApp link.

---

## 8. 13-Stage Implementation Roadmap

1. **Stage 1: Architecture & Design System** *(Current Stage)* — Finalize `GEMINI.md`, `docs/PROJECT_PLAN.md`, design tokens, folder architecture, and user approval.
2. **Stage 2: Next.js Project Setup** — Initialize Next.js App Router + TypeScript + Tailwind v4, install `lucide-react` and `framer-motion`, configure `next.config.ts`, `globals.css` theme tokens, `Playfair Display` & `Inter` fonts, and `src/types/product.ts`.
3. **Stage 3: Global Layout, Header & Footer** — Implement `src/config/site.ts`, `src/lib/whatsapp.ts`, `src/lib/utils.ts`, UI primitives (`Button`, `Container`, `SectionHeading`, `Badge`, `WhatsAppButton`, `SocialLinks`), `AnnouncementBar`, `Header`, `DesktopNavigation`, `MobileNavigation`, `Footer` (with exact developer credit), and `not-found.tsx`.
4. **Stage 4: Complete Homepage** — Build all ordered homepage sections (`HeroSection` through `WhatsAppCTA`) using real curated photography downloaded into `public/images/` and documented in `docs/IMAGE_SOURCES.md`.
5. **Stage 5: Product Data & Product Cards** — Populate `src/data/collections.ts` and `src/data/products.ts` (12–15 diverse watches across all 5 collections) and build `ProductCard`, `ProductPrice`, `ProductGrid`, and `docs/PRODUCT_MANAGEMENT.md`.
6. **Stage 6: Catalog, Collections, Filters & Search** — Implement `src/lib/catalog.ts`, `ProductFilters`, `ProductSearch`, `ProductSort`, `WatchCatalogClient`, `/watches`, and `/collections/[slug]`.
7. **Stage 7: Individual Product Pages** — Build `/watches/[slug]` with `ProductGallery`, `ProductInfo`, `RelatedProducts`, `generateStaticParams`, dynamic metadata, and accurate JSON-LD `Product` structured data.
8. **Stage 8: WhatsApp Business Integration** — Audit every product card, detail page, and CTA for exact customer message formatting (`IMARO WATCHES`, name, SKU, PKR price, URL) and strict separation from the developer credit link.
9. **Stage 9: Social Media & Contact Integration** — Wire official Instagram URL, configurable Facebook/TikTok placeholders (hidden or marked gracefully when unset), and `imadalics01@gmail.com` mailto integration.
10. **Stage 10: About & Contact Pages** — Craft `/about` (editorial story, horological standards, PKR/Pakistan positioning) and `/contact` (WhatsApp concierge card, email, Instagram, service hours placeholder note).
11. **Stage 11: Responsive Optimization** — Test and refine layout across `320px`, `375px`, `390px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, and `1920px` viewports; verify zero horizontal overflow and touch accessibility.
12. **Stage 12: SEO & Performance** — Configure `src/app/sitemap.ts`, `src/app/robots.ts`, Open Graph images/metadata, favicon/icon, `next/image` sizing & lazy loading, semantic landmarks, and keyboard/screen-reader accessibility.
13. **Stage 13: Complete Testing & Final QA** — Run TypeScript typecheck, ESLint, production `npm run build`, route verification across all pages and invalid slugs (`404`), interactive browser verification, and `README.md` completion.
