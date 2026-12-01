# Project Plan: Dar Qaf Roastery & Café (دار قاف)

## 1. Goal and Client Persona

- **Goal:** Build a bilingual (Arabic default, English), static-exportable editorial website for **دار قاف | Dar Qaf**, a fictional specialty café and micro-roastery tucked into a restored 1950s limestone house in **Jabal Amman** (off First Circle / Al-Baouniyah Street). The site showcases the café's seasonal drinks, architectural space, and roasting craft, and lets guests build a drink/pastry order in a persistent client-side cart and send it as a structured, pre-filled **WhatsApp** message.
- **Target Audience & Client Persona:**
  - **Primary guests:** Amman coffee enthusiasts, creatives, and remote workers in Jabal Amman, Abdoun, and Rainbow Street browsing daily pours, single-origin bags, and dietary-friendly pastries on mobile in Arabic or English.
  - **Secondary guests:** Tourists and visitors around First Circle looking for a quiet courtyard café with clear location details, hours, and instant WhatsApp pickup ordering.
  - **Portfolio reviewer / client:** Local hospitality owners in Jordan evaluating production craftsmanship, clean RTL/LTR parity, authentic JOD pricing, zero-cost static hosting, and bespoke editorial design.

---

## 2. Pages and User Flows

All routes live under `/[locale]` (`ar` default, `en` secondary), with `/` redirecting cleanly to `/ar` for static hosting.

1. **Home (`/[locale]`)**
   - Editorial hero featuring Jabal Amman courtyard photography, bilingual display typography, café hours/location anchor, and primary CTAs to browse the menu or open the story.
   - Curated seasonal highlights strip (3–4 signature pours with quick-add to cart).
   - Brief architectural & roasting vignette linking to Story and Gallery.
   - Direct WhatsApp pickup callout.
2. **Menu (`/[locale]/menu`)**
   - Sticky/accessible filter bar with:
     - **Category tabs** (`all`, `espresso`, `manual-brew`, `cold-signature`, `pastries`, `beans`).
     - **Instant search** matching Arabic and English names, tasting notes, and ingredients.
     - **Dietary & preference filter chips** (`vegan`, `dairy-free`, `gluten-free`, `decaf`, `caffeine-free`) with live result count and clear empty-state reset.
   - Editorial menu list/cards showing tasting notes, size/milk options (when applicable), dietary badges, JOD price formatted with `Intl.NumberFormat` (3 decimals), and "Add to order" control.
   - Slide-over **Cart Drawer** (accessible from header and floating mobile bar) persisting items in `localStorage`, allowing quantity adjustments, item notes, and a direct transition to the **Contact & WhatsApp Order** page (or instant WhatsApp preview).
3. **Our Story (`/[locale]/story`)**
   - Long-form editorial narrative: the restored 1954 Jabal Amman limestone townhouse, micro-roasting philosophy, direct farm relationships (Ethiopia, Colombia, Yemen), and house-made Levantine pairings (cardamom, orange blossom, fig).
   - Timeline/sequence of the space and roast process, plus team & sourcing values.
4. **Gallery (`/[locale]/gallery`)**
   - Curated asymmetrical photo grid across categories (`space`, `craft`, `pours`).
   - Category filter pills and an accessible keyboard-navigable **Lightbox** modal with descriptive captions in AR/EN and arrow navigation mirrored for RTL.
5. **Contact & WhatsApp Ordering (`/[locale]/contact`)**
   - Interactive **WhatsApp Order Builder** synced with the client-side cart:
     - Fulfillment choice: **Pickup from Jabal Amman** (0.000 JOD) or **Amman Neighborhood Delivery (Demo)** (flat 1.500 JOD mock delivery estimate for nearby neighborhoods).
     - Customer name, `+962 7X` phone input (validated), preferred pickup window / neighborhood, and order notes.
     - **Live pre-filled WhatsApp message preview** rendered in the active language (`ar` or `en`) showing itemized quantities, JOD line totals, subtotal/delivery/total, and customer details.
     - Primary **"Send Order via WhatsApp"** button opening `https://wa.me/962700000000?text=...`, plus a **"Copy order text"** fallback and clear **Demo mode** notice.
   - Café contact card: Jabal Amman street address, opening hours, click-to-call `+962 7 0000 0000`, embedded static/interactive location card with Google Maps directions link.

---

## 3. Features

### Must-Have

- Bilingual routing (`/ar`, `/en`) with Arabic (`dir="rtl"`) as default and a persistent language switcher that preserves the current route.
- Full `messages/ar.json` and `messages/en.json` parity with zero hardcoded UI strings.
- Five dedicated pages: Home, Menu, Story, Gallery, Contact / WhatsApp Order.
- Menu search, category filtering, multi-select dietary filters, and responsive empty/reset states.
- Persistent client-side cart (`localStorage`) behind a clean typed data-access layer (`src/lib/cart-storage.ts` & `src/data/menu.ts`).
- WhatsApp order generator that composes an accurate, URL-encoded bilingual order summary from the cart + form inputs.
- Visible, non-intrusive **Demo mode** notice in header/banner and checkout/order area.
- Local generated/licensed high-resolution imagery stored under `public/images/` (no hotlinking).
- Tasteful motion using Motion (`framer-motion` / CSS transitions) respecting `prefers-reduced-motion`.
- Static export (`output: 'export'`) verified via `out/` directory, plus Playwright smoke test covering language switching, menu filtering, cart addition, and WhatsApp link generation.

### Nice-to-Have

- Item variant selector (e.g., hot/iced or single/double, oat milk option) reflected in cart line items and WhatsApp message.
- Keyboard-accessible Gallery lightbox with swipe/arrow support and RTL-aware next/previous controls.
- `Copy WhatsApp message` one-click button with accessible toast/inline confirmation.
- Structured JSON-LD (`CafeOrCoffeeShop`) metadata and localized `hreflang` alternates for SEO.

---

## 4. Design Direction

- **Mood & Identity ("Jabal Amman Limestone & Courtyard Olive"):** Inspired by Jabal Amman's mid-century carved limestone townhouses, shaded fig courtyards, and quiet literary salons. Deliberately avoids generic café templates (no warm-cream `#F4F1EA` + terracotta `#D97757`, no dark-mode neon, no uniform SaaS card grids, no tracked all-caps eyebrow labels).
- **Color Palette (5 named tokens):**
  - `--stone-canvas`: `#F4F6F2` (pale Amman limestone paper: primary page background)
  - `--stone-surface`: `#E8ECE4` (courtyard stone tint: subtle alternating sections & filter surfaces)
  - `--ink-roast`: `#171F1B` (deep botanical charcoal-ink: primary typography & dark editorial contrast band)
  - `--olive-press`: `#34543D` (courtyard olive/fig green: primary interactive actions, active filters, cart highlights)
  - `--brass-kettle`: `#966824` (burnished brass accent: subtle dietary markers, demo-mode indicator, focus rings)
  - Hairline rules: `#D3DBD0` (`1px solid`, low-radius `2px`–`4px` architectural framing).
- **Typography:**
  - **Arabic:** `Amiri` (display headlines & editorial pull quotes) + `IBM Plex Sans Arabic` (body copy, menu details, UI controls) with elevated Arabic line-height (`1.8` body, `1.35` display) and zero letter-spacing/uppercase transforms.
  - **English:** `Fraunces` (optical-size editorial serif for display headings) + `IBM Plex Sans` (crisp UI & specs, sharing geometric harmony with `IBM Plex Sans Arabic`).
  - Numbers/Currency: `Intl.NumberFormat` with `numberingSystem: 'latn'` and `currency: 'JOD'` (3 decimals, e.g. `3.750 JOD` / `3.750 د.أ`).
- **Layout & Motion:**
  - Editorial magazine cadence: asymmetric split hero, wide horizontal menu rows with hairline separators on desktop (clean stacked cards on mobile), staggered gallery proportions.
  - **Motion principles:** One orchestrated page-load reveal on the Home hero; subtle shared-element tab indicator (`layoutId`) on Menu categories; smooth RTL-aware slide-over Cart drawer (`inline-end`); gentle image scale/lightbox reveal in Gallery. Every animation wraps or checks `prefers-reduced-motion: reduce`.

---

## 5. Tech Stack

- **Next.js (App Router, static export):** Meets portfolio default with `output: 'export'` and `images: { unoptimized: true }` for zero-cost static hosting in `out/`.
- **TypeScript (strict mode):** Enforces type safety across bilingual data schemas, cart state, and component props with zero `any`.
- **Tailwind CSS v4:** Enables logical directional utilities (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`) and clean CSS custom properties for our limestone/olive palette.
- **shadcn/ui (Radix primitives):** Accessible Sheet (cart drawer), Dialog (gallery lightbox), Input, and Button foundations styled to match our architectural editorial tokens.
- **next-intl:** Industry-standard `[locale]` routing and compile-time static translation loading for `ar` (default) and `en`.
- **motion (`framer-motion` / `motion/react`):** Declarative layout transitions (`layoutId`), drawer/lightbox entrances, and reduced-motion support.
- **lucide-react:** Crisp 1.5px stroke icons with explicit RTL mirroring for directional arrows/chevrons.
- **Playwright + ESLint + Prettier:** End-to-end smoke testing of critical RTL/LTR + cart/WhatsApp flows and strict formatting/linting checks.

---

## 6. Hosting and Data Plan

- **Static-Exportable ($0 Hosting):** Built purely as a static site (`output: 'export'` -> `out/`), deployable on **Cloudflare Pages** or **Netlify** free plans with zero server functions, middleware, or runtime APIs.
- **Mock Data & Client Storage:** Menu catalog, story chapters, gallery entries, and café metadata reside in typed local TypeScript/JSON modules (`src/data/`). Shopping cart state and preferred fulfillment inputs persist in `localStorage` via a dedicated repository helper (`src/lib/cart-storage.ts`) so a real POS/backend API could replace it later without touching UI components.
- **Imagery:** Original editorial photographs generated locally via `image-generator` and stored under `public/images/` (credited in `README.md`), with explicit width/height attributes to prevent CLS.
- **Demo Mode Notice:** Persistent subtle ribbon/badge in the header and an explicit card notice in the WhatsApp order summary clarifying that prices, delivery estimates, and ordering operate in demonstration mode.

---

## 7. Data Model

```ts
export type Locale = 'ar' | 'en';

export type LocalizedText = Record<Locale, string>;

export type MenuCategory =
  'espresso' | 'manual-brew' | 'cold-signature' | 'pastries' | 'beans';

export type DietaryTag =
  'vegan' | 'dairy-free' | 'gluten-free' | 'decaf' | 'caffeine-free';

export interface MenuVariant {
  id: string;
  label: LocalizedText;
  priceDeltaJod: number;
}

export interface MenuItem {
  id: string;
  slug: string;
  category: MenuCategory;
  name: LocalizedText;
  description: LocalizedText;
  tastingNotes: LocalizedText;
  priceJod: number; // e.g., 3.500
  dietary: DietaryTag[];
  variants?: MenuVariant[];
  featured?: boolean;
  available: boolean;
  image: string;
  imageAlt: LocalizedText;
}

export interface CartItem {
  key: string; // `${itemId}::${variantId ?? 'default'}`
  itemId: string;
  variantId?: string;
  quantity: number;
  note?: string;
}

export type FulfillmentMethod = 'pickup' | 'delivery';

export interface OrderCustomerDetails {
  name: string;
  phone: string; // +962 7X XXX XXXX
  fulfillment: FulfillmentMethod;
  neighborhood?: string;
  pickupWindow?: string;
  notes?: string;
}

export interface GalleryPhoto {
  id: string;
  category: 'space' | 'craft' | 'pours';
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
  aspect: 'portrait' | 'landscape' | 'square';
}
```

---

## 8. Folder Structure

```text
Project1/
├── docs/
│   └── PLAN.md
├── public/
│   ├── images/
│   │   ├── hero-courtyard.png
│   │   ├── menu-*.png
│   │   ├── story-*.png
│   │   └── gallery-*.png
│   └── robots.txt
├── messages/
│   ├── ar.json
│   └── en.json
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root font/metadata shell
│   │   ├── page.tsx                # Static redirect to /ar
│   │   ├── not-found.tsx
│   │   └── [locale]/
│   │       ├── layout.tsx          # Locale validation, HTML lang/dir, NextIntlClientProvider, CartProvider
│   │       ├── page.tsx            # Home
│   │       ├── menu/page.tsx       # Menu (categories, search, dietary filters)
│   │       ├── story/page.tsx      # Café Story & Sourcing
│   │       ├── gallery/page.tsx    # Gallery + Lightbox
│   │       └── contact/page.tsx    # Contact + WhatsApp Order Builder
│   ├── components/
│   │   ├── layout/                 # Header, Footer, LanguageSwitcher, DemoBanner, MobileNav
│   │   ├── motion/                 # Reduced-motion-safe Reveal, TabIndicator
│   │   ├── cart/                   # CartProvider, CartDrawer, CartTrigger
│   │   ├── menu/                   # MenuExplorer, MenuFilters, MenuCard
│   │   ├── gallery/                # GalleryGrid, GalleryLightbox
│   │   ├── contact/                # WhatsAppOrderBuilder, LocationCard
│   │   └── ui/                     # shadcn/ui primitives
│   ├── data/
│   │   ├── cafe.ts                 # Café hours, Jabal Amman address, +962 WhatsApp number
│   │   ├── menu.ts                 # Typed menu items in AR & EN with JOD prices
│   │   ├── story.ts                # Story chapters & sourcing origins
│   │   └── gallery.ts              # Gallery items & captions
│   ├── i18n/
│   │   ├── routing.ts
│   │   └── request.ts
│   └── lib/
│       ├── cart-storage.ts         # Typed localStorage adapter
│       ├── format.ts               # Intl.NumberFormat (JOD, 3 decimals) & phone helpers
│       ├── whatsapp.ts             # Pre-filled WhatsApp message builder & wa.me URL generator
│       └── utils.ts
├── tests/
│   └── smoke.spec.ts               # Playwright smoke test
├── .env.example
├── next.config.ts                  # output: 'export', images: { unoptimized: true }
├── eslint.config.mjs
├── tsconfig.json
└── README.md
```

---

## 9. Localization Plan (Arabic & English, RTL)

- **Default & Routing:** Arabic (`ar`, `dir="rtl"`) is the default locale; English (`en`, `dir="ltr"`) is the secondary locale. Root `/` statically redirects to `/ar`. `generateStaticParams` generates both `/ar/*` and `/en/*` at build time.
- **Language Switcher:** Placed prominently in the site header and mobile menu; switches `/ar/...` <-> `/en/...` while keeping the user on the same subpage and preserving cart state in `localStorage`.
- **Strict String Isolation:** Every UI label, button, validation error, aria-label, metadata title/description, and WhatsApp message template lives in `messages/ar.json` and `messages/en.json` with identical keys.
- **RTL CSS Discipline:** Use Tailwind logical properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `text-end`) exclusively. Directional icons (`ArrowRight`, `ChevronLeft/Right`) flip via `rtl:rotate-180` or logical icon mapping. Phone numbers (`+962 7 0000 0000`), URLs, and emails are wrapped in `<bdi dir="ltr">` inside Arabic prose.
- **Jordan Conventions:** Prices formatted via `Intl.NumberFormat` in `JOD` (3 decimals, Latin digits `numberingSystem: 'latn'`). Realistic Amman neighborhoods (Jabal Amman, Rainbow Street, Abdoun, Weibdeh, Shmeisani) and `+962` mobile formatting. Arabic copy written in natural Modern Standard Arabic suited to hospitality/editorial UI and flagged in `README.md` as "needs native review".
- **SEO Alternates:** Each page emits localized `<title>`, `<meta name="description">`, `canonical`, and `hreflang` alternates (`ar`, `en`, `x-default`).

---

## 10. Milestones

### [x] Milestone 1: Foundation, Tooling, Localization & Design Tokens

- **Scope:** Install `pnpm` if absent, scaffold Next.js (App Router, TypeScript strict, Tailwind v4, ESLint, Prettier, shadcn/ui, `next-intl`, `motion`, `lucide-react`), configure `output: 'export'` and `images: { unoptimized: true }`, set up `fonts` (`Amiri`, `IBM Plex Sans Arabic`, `Fraunces`, `IBM Plex Sans`), define CSS design tokens, create `messages/ar.json` and `messages/en.json` base structure, and build the shared `[locale]` layout, static root redirect, Demo Mode notice, Header, Language Switcher, and Footer.
- **Acceptance Criteria:**
  - `/ar` renders with `<html lang="ar" dir="rtl">` and `/en` renders with `<html lang="en" dir="ltr">`.
  - Language switcher navigates seamlessly between `/ar` and `/en`.
  - `Demo mode` notice is visible and localized in both languages.
  - Zero TypeScript errors, zero ESLint/Prettier issues, static `out/` exports cleanly.
- **Verification:** `pnpm lint && pnpm typecheck && pnpm build`

### [x] Milestone 2: Bespoke Visual Assets, Data Layer & Home + Story Pages

- **Scope:** Generate bespoke local photography (`public/images/`) for Jabal Amman limestone courtyard, espresso bar, pour-over, pastries, and roastery details; create typed mock data (`src/data/cafe.ts`, `src/data/menu.ts`, `src/data/story.ts`, `src/data/gallery.ts`); build the **Home** page (orchestrated editorial hero, featured pours, vignette, WhatsApp CTA) and **Story** page (architectural narrative, sourcing origins, process).
- **Acceptance Criteria:**
  - All images are local files in `public/images/`, with localized `alt` text and explicit dimensions.
  - Home and Story pages render cleanly in both RTL (`ar`) and LTR (`en`) at mobile (375px) and desktop (1280px) viewports with zero horizontal overflow.
  - `prefers-reduced-motion` disables non-essential entrance animations.
- **Verification:** `pnpm lint && pnpm typecheck && pnpm build`

### [x] Milestone 3: Menu Explorer (Search, Categories, Dietary Filters) & Persistent Cart Drawer

- **Scope:** Implement `CartProvider` + `src/lib/cart-storage.ts` (`localStorage` persistence), slide-over `CartDrawer` (RTL-mirrored slide from `inline-end`), `MenuExplorer` on `/[locale]/menu` with animated category tabs, real-time bilingual search, multi-tag dietary filters, optional drink variant selector (e.g. hot/iced, oat milk), JOD formatting (`Intl.NumberFormat`), and quick-add from Home featured items.
- **Acceptance Criteria:**
  - Filtering by category, dietary tags, and search query updates results accurately in both Arabic and English, with a clear empty state + reset action.
  - Adding/removing/updating items updates badge count, JOD totals (3 decimals), and persists across page reloads and locale switches.
  - Cart drawer is keyboard-accessible (`Esc` to close, focus trapped, accessible button labels).
- **Verification:** `pnpm lint && pnpm typecheck && pnpm build`

### [x] Milestone 4: Gallery Lightbox & Contact / WhatsApp Order Builder

- **Scope:** Build `/[locale]/gallery` with asymmetric architectural grid, category filter, and keyboard/RTL-aware lightbox modal. Build `/[locale]/contact` with Jabal Amman address/hours/directions, interactive **WhatsApp Order Builder** synced with the cart, fulfillment toggle (pickup vs. mock neighborhood delivery), `+962` phone validation, live preview of the formatted Arabic/English WhatsApp message, `Copy order text` action, and `https://wa.me/962700000000?text=...` launcher.
- **Acceptance Criteria:**
  - Gallery lightbox opens, displays localized captions, navigates forward/back (mirrored in RTL), and closes cleanly via keyboard and button.
  - WhatsApp Order Builder reflects live cart items, calculates subtotal + optional delivery in JOD, previews the exact encoded message in the active locale, and generates a valid `wa.me` link.
  - Clear Demo Mode notice explains no real payment or live order dispatch occurs.
- **Verification:** `pnpm lint && pnpm typecheck && pnpm build`

### [x] Milestone 5: Playwright Smoke Test, Quality Audit, Static Export Verification & README

- **Scope:** Add Playwright smoke test (`tests/smoke.spec.ts`) covering: root redirect to `/ar` (`dir="rtl"`), switching to `/en` (`dir="ltr"`), filtering menu items, adding to cart, opening Contact, and verifying the generated `wa.me` URL contains the cart items. Run accessibility, SEO (`robots.txt`, `sitemap.xml` / static alternates, JSON-LD, contrast, headings, landmarks), and performance/CWV checks. Serve `out/` locally to verify all static routes and assets. Write complete `README.md` with image credits, native-review note for Arabic copy, screenshots, and run/deploy instructions.
- **Acceptance Criteria:**
  - Playwright smoke test passes against the built static output.
  - `pnpm lint && pnpm typecheck && pnpm build` passes with zero warnings/errors.
  - `out/` serves cleanly over HTTP with all 5 pages working in both `ar` and `en`.
  - High-severity audit findings resolved; README complete.
- **Verification:** `pnpm lint && pnpm typecheck && pnpm build && pnpm test:e2e`

---

## 11. Risks and Out-of-Scope Items

### Risks & Mitigations

- **`next-intl` with `output: 'export'`:** `next-intl` middleware cannot run on static hosts. _Mitigation:_ Use `generateStaticParams` + `setRequestLocale(locale)` in all pages/layouts and a static root redirect page at `src/app/page.tsx` so zero server runtime is needed.
- **Tooling prerequisite (`pnpm`):** `pnpm` is not currently installed in the shell `PATH` (Node `v26.14.0` and `npm 11.21.3` are present). _Mitigation:_ Install `pnpm` globally (`npm install -g pnpm`) at the start of Milestone 1.
- **Arabic editorial quality:** Machine-like phrasing hurts credibility. _Mitigation:_ Craft natural Levantine/MSA hospitality copy and explicitly mark it as "needs native review" in `README.md`.
- **Static image sizing:** Large unoptimized PNGs hurt LCP. _Mitigation:_ Keep generated assets appropriately sized/compressed under `public/images/` and supply explicit dimensions.

### Out of Scope

- Real payment processing, CliQ live integration, or card collection.
- Backend database, user authentication, admin CMS, or live order-tracking webhooks.
- Live Google Maps JS API key (use an accessible static/stylized map card + external Google Maps directions link to stay 100% free with zero API billing).
