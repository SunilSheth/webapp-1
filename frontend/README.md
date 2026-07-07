# Adornia frontend

A Next.js (App Router + TypeScript + Tailwind) app where customers can
search a jewellery catalog, design custom pieces, and shortlist favorites —
with help from **Esha**, an AI jewellery design concierge. This is the
frontend only; it talks to the FastAPI backend in `/backend` (see the
[root README](../README.md) for the full-stack picture).

## Features

- **Search** — filter the catalog by category, metal, gemstone, and price.
- **Design Studio** — customize metal, gemstone, style, size, and engraving
  with a live SVG preview and an estimated price, either from scratch
  (`/design`) or starting from a catalog piece (`/design/[id]`).
- **Shortlist** — save catalog pieces or custom designs. Persisted server-side
  (MongoDB via the backend), scoped to an anonymous device ID stored in
  `localStorage` — no account required.
- **Esha** — a floating chat assistant (and an embedded, context-aware
  version inside the Design Studio) backed by the FastAPI `/api/esha/chat`
  endpoint (Azure OpenAI).

## Getting started

The backend must be running first (see `../backend/README.md`), then:

```bash
npm install
cp .env.local.example .env.local   # defaults to http://localhost:8000
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

If the backend is unreachable, the catalog pages show a friendly
"temporarily unavailable" message rather than crashing; if Azure OpenAI
isn't configured on the backend, Esha shows a fallback message instead of
erroring.

## Project structure

- `src/lib/types.ts` — shared domain types and label/color maps (mirrors
  the backend's Pydantic models).
- `src/lib/api.ts` — REST client for the FastAPI backend.
- `src/lib/device-id.ts` — generates/reads the anonymous device ID used to
  scope the shortlist.
- `src/lib/pricing.ts` — simple estimate formula for custom designs (UI-only).
- `src/lib/shortlist-store.ts` / `shortlist-context.tsx` — shortlist state,
  synced with the backend, exposed via a `useShortlist()` hook.
- `src/lib/esha.ts` — shared chat message/context types.
- `src/components/` — `JewelryIcon` (procedural SVG previews), `ProductCard`,
  `EshaChat`, `EshaFloatingWidget`, `DesignStudio`, `Header`.

## Notes

- Product imagery is procedurally generated SVG (colored by metal/gemstone
  selection) rather than photos, since there's no real catalog yet — swap
  `JewelryIcon` for real photography when available.
- There is no user authentication in this version; the shortlist is scoped
  by an anonymous per-browser device ID rather than a logged-in account.
