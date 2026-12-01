# Dar Qaf (دار قاف)

Bilingual website for a fictional specialty cafe and roastery in Jabal Amman, Jordan. Arabic (`dir="rtl"`) is the default route, paired with an English (`dir="ltr"`) version. Built as a static export on mock data so it can be hosted at zero cost.

Live site: [https://dar-qaf-cafe.pages.dev](https://dar-qaf-cafe.pages.dev)

> Demo notice: Menu prices (JOD), local delivery fees, and WhatsApp order messages run on static JSON/TypeScript data and `localStorage`. No orders are sent to a backend and no payments are processed.
>
> Note on Arabic copy: All Arabic interface strings in `messages/ar.json` and `src/data/` need a native review before production use.

## Screenshots

| Arabic Home (RTL)                            | Arabic Menu (RTL)                            |
| -------------------------------------------- | -------------------------------------------- |
| ![Arabic Home](docs/screenshots/home-ar.png) | ![Arabic Menu](docs/screenshots/menu-ar.png) |

| English Home (LTR)                            | WhatsApp Order Builder (LTR)                               |
| --------------------------------------------- | ---------------------------------------------------------- |
| ![English Home](docs/screenshots/home-en.png) | ![WhatsApp Order Builder](docs/screenshots/contact-en.png) |

## What is included

- **Pages:** Home, Menu, Story, Gallery, and Contact/Order under `/ar/` and `/en/`.
- **Menu filtering:** Category tabs, bilingual keyword search, dietary filters (vegan, dairy-free, gluten-free, decaf, caffeine-free), drink/grind options, and 3-decimal JOD pricing via `Intl.NumberFormat`.
- **Client-side bag:** `localStorage` persistence across reloads and language switches, inline quantity steppers, and a slide-over bag drawer.
- **Gallery lightbox:** Category filter and modal preview with keyboard arrow support mirrored for RTL.
- **WhatsApp checkout:** Pickup or Amman neighborhood delivery toggle, `+962` mobile validation, live message preview, clipboard copy, and `wa.me` link builder.

## Stack

- Next.js 16 (App Router, `output: 'export'`)
- React 19 + TypeScript (strict)
- Tailwind CSS v4
- `next-intl` v4
- `motion` + `@radix-ui/react-dialog`
- Playwright, ESLint, Prettier

## Running locally

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000` (redirects to `/ar/`).

## Checks and static build

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm test:e2e
```

`pnpm build` writes the static site to `out/`. You can preview the exported folder locally with:

```bash
npx serve out
```

## Deploying to Cloudflare Pages

Set the build command to `pnpm build` and output directory to `out`. Optional environment variables are listed in `.env.example`.

## Images

All photos in `public/images/` (`hero-courtyard.jpg`, `espresso-bar.jpg`, `manual-pourover.jpg`, `cardamom-coldbrew.jpg`, `pistachio-pastry.jpg`, `roastery-beans.jpg`) were generated locally and stored in the repository.
