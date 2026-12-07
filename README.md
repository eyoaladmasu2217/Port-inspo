# Eyoal — portfolio

An original, motion-led portfolio for a design engineer. Editorial layout, an
accent-"ink" colour system, and a draggable 3D community globe — built with
React, TypeScript, Framer Motion and Lenis.

## Stack

- Vite + React 18 + TypeScript
- Framer Motion for reveals, magnetic links, the globe and the lightbox
- Lenis for inertial smooth scrolling
- Plain CSS with design tokens (custom properties)
- Fonts: **Geist Variable** (Vercel) and **Instrument Serif** (Google Fonts),
  both served locally via `@fontsource`

## Sections

- **Hero** — mask-reveal intro, availability chip, accent glow
- **Work** — editorial case-study grid with a hover "View" pill, plus a mosaic
  "experiments wall"
- **Values** — inverted, oversized editorial list
- **Community** — draggable 3D photo globe with depth blur, hover tilt/light and
  a FLIP-style lightbox
- **Writing** — a list of short essays ("Taste notes")
- **Small talk** — contact CTA + socials

Routes: `/`, `/work/:slug`, `/notes/:slug`, `/about`, `/play`.

## Motion & theming

- Scroll reveals, staggered children, magnetic buttons, page transitions
- Switchable accent ink (orange / pink / green / purple), persisted to
  `localStorage` and applied via `<html data-ink>`
- Full `prefers-reduced-motion` fallbacks

## Develop

```bash
npm install
npm run dev        # start dev server
npm run build      # type-check + production build
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
```

## Notes

All copy, art and code here are original. The visual direction is an editorial,
type-and-motion aesthetic; no third-party site was copied. Gradients are
generated in CSS so the project ships without stock imagery.
