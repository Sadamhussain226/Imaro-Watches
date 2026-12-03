# IMARO WATCHES — Product Management Guide

You do **not** need an admin dashboard, database, or backend to update watches on IMARO WATCHES.  
All watches across the entire website are controlled from **one single file**:

`src/data/products.ts`

Whenever you save a change in `src/data/products.ts`, it updates automatically across:
- **Homepage** (`Featured Watches` and `New Arrivals`)
- **All Watches** (`/watches` — search, filters, sorting, and watch count)
- **Collection Pages** (`/collections/men`, `/collections/women`, `/collections/classic`, `/collections/luxury`, `/collections/sport`)
- **Individual Watch Pages** (`/watches/[slug]`)
- **Related Products**
- **Prefilled WhatsApp Order Messages**

---

## Where Watch Images Live

Save all product photos inside:

`public/images/products/`

For example:
- `public/images/products/classic-black-1.jpg`
- `public/images/products/classic-black-2.jpg`
- `public/images/products/silver-edition-1.jpg`
- `public/images/products/gold-edition-1.jpg`

> **Tip:** Square images (`1:1` ratio, e.g., `1000x1000px` `.jpg` or `.webp`) look sharpest across cards and galleries. If an image is missing or empty, the site automatically shows a clean fallback placeholder without crashing.

---

## 1. How to Add a New Watch

Open `src/data/products.ts` and paste a new object inside the `products` array `[ ... ]`:

```ts
{
  id: "watch-013",
  slug: "classic-black",
  name: "Classic Black",
  price: 12500,
  oldPrice: null,
  category: "Dress Watch",
  collection: "classic",
  shortDescription: "An elegant everyday watch with a clean monochrome dial.",
  description: "Full description of the watch design, strap, and comfort.",
  images: [
    "/images/products/classic-black-1.jpg",
    "/images/products/classic-black-2.jpg",
  ],
  featured: true,
  isNew: false,
  availability: "available",
  sku: "IMR-013",
  specifications: {
    movement: "Japanese Quartz",
    caseMaterial: "316L Stainless Steel",
    strapMaterial: "Genuine Leather",
    dialColor: "Matte Black",
    caseSize: "40 mm",
    waterResistance: "3 ATM (30m)",
  },
}
```

- Keep `id` and `slug` unique for every watch (`slug` becomes the page URL: `/watches/classic-black`).
- Use `"men"`, `"women"`, `"classic"`, `"luxury"`, or `"sport"` for `collection`.

---

## 2. How to Replace or Add Images

1. Put the new `.jpg` file in `public/images/products/`.
2. Update the `images` list on that watch in `src/data/products.ts`:

```ts
images: [
  "/images/products/silver-edition-1.jpg",
  "/images/products/silver-edition-2.jpg",
],
```

- You can list 1 image or multiple images (`Front`, `Side`, `Wrist`).
- The first image in the list is used as the main card thumbnail.

---

## 3. How to Change the Price (and Old Price)

Find the watch in `src/data/products.ts` and change `price` (in PKR, numbers only without commas):

```ts
price: 29500,
oldPrice: 34000, // Optional: crossed-out previous price (set to null to hide)
```

PKR formatting (`PKR 29,500`) updates automatically on cards, detail pages, and WhatsApp order messages.

---

## 4. How to Change the Name

Update the `name` field:

```ts
name: "IMARO Classic Black Edition",
```

If you want to keep existing links working, leave `slug` as is. If you change `slug`, the watch's URL changes to `/watches/new-slug`.

---

## 5. How to Update the Description

Update either `shortDescription` (shown at the top of the product detail page) or `description` (shown in the overview section):

```ts
shortDescription: "Slim matte black dress watch crafted for everyday tailoring.",
description: "Detailed overview of dial finishing, strap comfort, and styling.",
```

---

## 6. How to Add or Edit Product Specifications

Edit the `specifications` block inside the watch object. Any field left blank (`""`) or omitted is automatically hidden on the website—no empty rows will appear.

```ts
specifications: {
  movement: "Precision Japanese Quartz",
  caseMaterial: "Brushed 316L Stainless Steel",
  strapMaterial: "Full-Grain Calfskin Leather",
  dialColor: "Midnight Navy",
  caseSize: "40 mm",
  displayType: "Analog",
  waterResistance: "5 ATM (50m)",
  crystal: "Sapphire-Coated Mineral",
  warranty: "1-Year Movement Warranty",
  other: [
    { label: "Clasp Type", value: "Pin Buckle" },
  ],
},
```

---

## 7. How to Change Categories & Collections

- Change `category` to any descriptive label (for example `"Dress Watch"`, `"Chronograph"`, `"Minimalist"`, `"men"`).
- Change `collection` to one of the five main collections (`"men"`, `"women"`, `"classic"`, `"luxury"`, `"sport"`).
- Optional: add `secondaryCollections: ["men", "luxury"]` if the watch should appear in more than one collection page.
- Set `featured: true` to display in **Featured Watches** or `isNew: true` to display in **New Arrivals**.

---

## 8. How to Mark a Watch Unavailable or Remove a Product

### Option A: Keep the page visible but mark it Unavailable
Change `availability` to `"unavailable"` (or `"out-of-stock"`):

```ts
availability: "unavailable",
```

Supported values: `"available"`, `"in-stock"`, `"limited-stock"`, `"unavailable"`, `"out-of-stock"`.

### Option B: Completely Remove a Watch
Delete that watch's `{ ... },` object block from the `products` array in `src/data/products.ts` and save the file. It will immediately disappear from the homepage, `/watches`, collection pages, and related products.
