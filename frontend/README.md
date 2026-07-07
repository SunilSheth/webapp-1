# Adornia — Custom Jewellery Design with Esha AI

A Next.js (App Router + TypeScript + Tailwind) app where customers can
search a jewellery catalog, design custom pieces, and shortlist favorites —
with help from **Esha**, an AI jewellery design concierge.

## Features

- **Search** — filter the catalog by category, metal, gemstone, and price.
- **Design Studio** — customize metal, gemstone, style, size, and engraving
  with a live SVG preview and an estimated price, either from scratch
  (`/design`) or starting from a catalog piece (`/design/[id]`).
- **Shortlist** — save catalog pieces or custom designs, persisted in the
  browser (`localStorage`), no account required.
- **Esha** — a floating chat assistant (and an embedded, context-aware
  version inside the Design Studio) powered by the Claude API. Esha's
  suggestions are grounded in the actual product catalog via its system
  prompt.

## Getting started

```bash
npm install
cp .env.local.example .env.local   # then add your ANTHROPIC_API_KEY
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Without `ANTHROPIC_API_KEY` set, Esha still renders and responds with a
friendly fallback message instead of erroring — the rest of the app (search,
design, shortlist) works fully without it.

## Project structure

- `src/lib/products.ts` — mock jewellery catalog (swap for a real DB later).
- `src/lib/types.ts` — shared domain types and label/color maps.
- `src/lib/pricing.ts` — simple estimate formula for custom designs.
- `src/lib/shortlist-store.ts` / `shortlist-context.tsx` — client-side
  shortlist state (localStorage), exposed via a `useShortlist()` hook.
- `src/lib/esha.ts` — Esha's system prompt builder, shared by the chat API.
- `src/app/api/esha/chat/route.ts` — server route calling the Anthropic API.
- `src/components/` — `JewelryIcon` (procedural SVG previews), `ProductCard`,
  `EshaChat`, `EshaFloatingWidget`, `DesignStudio`, `Header`.

## Notes

- Product imagery is procedurally generated SVG (colored by metal/gemstone
  selection) rather than photos, since there's no real catalog yet — swap
  `JewelryIcon` for real photography when available.
- There is no backend database or authentication in this first version;
  shortlists live in the browser. `shortlist-store.ts` is where a real
  API/DB would plug in later.
