# GEMINI.md — IMARO WATCHES Permanent Project Rules

This file defines mandatory architectural, business, design, and engineering rules for the **IMARO WATCHES** web application. Every contributor and AI assistant must follow these rules strictly across all implementation stages.

---

## 1. Business Model & Strict Scope Boundaries

- **Business Type**: Luxury watch showcase and **WhatsApp Business ordering** platform for **IMARO WATCHES** (Pakistan, currency: `PKR`).
- **Customer Flow**: Browse watches and collections -> inspect specifications and PKR pricing -> click **Order on WhatsApp** -> complete enquiry/order in WhatsApp Business.
- **DO NOT BUILD** any of the following features:
  - Shopping cart or cart drawer
  - Checkout flow or multi-step order forms
  - Online payment gateway or payment integration
  - Website order database or backend persistence
  - Admin dashboard
  - Customer login or registration
  - Website order management system
  - Fake payment or order confirmation screens

---

## 2. Official Contact & Critical WhatsApp Number Separation

### Customer Ordering & Enquiries (ONLY)
- **Brand Name**: `IMARO WATCHES`
- **Business Email**: `imadalics01@gmail.com`
- **Customer WhatsApp (Display)**: `+92 327 5656838`
- **Customer WhatsApp (International `wa.me` format)**: `923275656838`
- **Usage Rule**: `923275656838` must be used **exclusively** for product orders, collection/catalog enquiries, contact page WhatsApp CTAs, and customer support buttons.

### Developer Credit (ONLY)
- **Developer Name**: `Sadam Hussain`
- **Developer WhatsApp (International `wa.me` format)**: `923419926269` *(Note: confirm `923419926269` vs local `03419996269` with project owner before final production launch)*
- **Usage Rule**: `923419926269` must be used **exclusively** for the developer credit link at the bottom of the footer. Never use this number for customer orders or enquiries, and never interchange the two numbers.

### Footer Developer Credit Specification (Exact)
- Must appear **horizontally centered at the absolute bottom** of `Footer.tsx`.
- Exact visible text:
  `2026 Imaro Watches. Developed by Sadam Hussain`
- Only the words `Sadam Hussain` may be clickable and styled in Champagne Gold (`#C6A56B`), distinct from the surrounding muted footer text.
- Clicking `Sadam Hussain` opens `https://wa.me/923419926269?text=...` with the exact prefilled message:
  `Hello Sadam, I visited the IMARO WATCHES website and would like to discuss your development services.`
- Styling must remain small, subtle, elegant, and balanced.

### Social Media & Address Integrity
- **Instagram**: `https://www.instagram.com/imarowatches?dmpr=dDV5NXBibTRydzM1`
- **Facebook**: Configurable placeholder (`null` or empty until provided). Do not invent a URL.
- **TikTok**: Configurable placeholder (`null` or empty until provided). Do not invent a URL.
- **Physical Address**: Not provided. Never invent a street address, store location, or phone number.

---

## 3. Technical Stack & Architecture Rules

- **Framework**: Next.js (latest stable App Router), React, TypeScript (strict mode).
- **Styling**: Tailwind CSS (latest stable, CSS-first theme tokens in `src/app/globals.css`).
- **Icons & Motion**: `lucide-react` and `framer-motion` (or `motion/react`). Do not add unnecessary third-party UI kits, state libraries, or icon packs.
- **Server-First Rendering**:
  - Use **React Server Components (RSC)** by default for pages, layouts, and static sections.
  - Add `'use client'` **only** on leaf interactive components (mobile menu drawer, product gallery switcher, search/filter/sort controls, subtle motion wrappers).
- **Next.js App Router Conventions**:
  - Use `next/image` for all photography and visual assets.
  - Use `next/font/google` for `Playfair Display` and `Inter`.
  - Dynamic route `params` and `searchParams` must follow Next.js async conventions (`await params`).
  - Provide route-level `metadata` / `generateMetadata`, `src/app/sitemap.ts`, `src/app/robots.ts`, and `src/app/not-found.tsx`.

---

## 4. Single Source of Truth Rules

- **`src/config/site.ts`**: Central store for brand identity, email, WhatsApp numbers (strictly separated keys), social links, navigation items, announcement messages, and currency formatting defaults. No hardcoded phone numbers, emails, or social URLs inside components.
- **`src/data/products.ts`**: Central product catalog. Every watch displayed in Featured, New Arrivals, Showcase, Collections, All Watches, Search, Related Products, Metadata, Sitemap, and WhatsApp links must derive directly from this file.
- **`src/data/collections.ts`**: Central collection definitions (`men`, `women`, `classic`, `luxury`, `sport`).
- **`src/lib/whatsapp.ts`**: Single utility module for constructing `wa.me` URLs (`getWhatsAppUrl`, `getProductWhatsAppUrl`, `getGeneralEnquiryWhatsAppUrl`, `getDeveloperWhatsAppUrl`).

---

## 5. Design System & Visual Standards

### Color Tokens
- Midnight Navy: `#101820` (header, footer, hero, premium dark banners)
- Charcoal: `#1B2630` (secondary dark surfaces, subtle dark accents)
- Champagne Gold: `#C6A56B` (primary accent, buttons, active nav, borders, icons, badges, developer name link)
- Warm Ivory: `#F5F1E8` (editorial sections, brand story, collection backgrounds)
- Pure White: `#FFFFFF` (product cards, clean content backgrounds)
- Light Gray: `#F3F4F6` (dividers, subtle surfaces, form/filter inputs)
- Dark Text: `#171717` (primary copy on light backgrounds)
- Muted Text: `#6B7280` (captions, secondary metadata)

### Typography
- **Headings / Editorial**: `Playfair Display`
- **Body / UI / Navigation / Buttons**: `Inter` (`400` Regular, `500` Medium for buttons/nav, `600` SemiBold for product titles and PKR prices)

### Visual & Responsive Discipline
- Mobile-first implementation verified across `320px`, `375px`, `390px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, and `1920px`.
- Zero horizontal overflow (`overflow-x-hidden` is never a substitute for fixing layout width bugs).
- Generous whitespace, restrained animations (respecting `prefers-reduced-motion`), no generic e-commerce clutter.

---

## 6. Imagery, Content & SEO Integrity

- Download legally usable luxury watch images (Unsplash / Pexels) locally into `public/images/` using replaceable filenames.
- Document every image source, creator, license, and local path in `docs/IMAGE_SOURCES.md`.
- Never include protected third-party watch brand logos or unstable external image URLs.
- **No Fabricated Claims**:
  - Best-selling section must use a configurable display label (e.g., `Signature Selection` / `Popular Picks`) without unverified sales statistics.
  - JSON-LD `Product` structured data may only include real fields from `src/data/products.ts` (never invent `aggregateRating`, fake reviews, or unverified stock counts).
