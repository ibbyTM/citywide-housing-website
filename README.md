# Citywide Housing Group — Website

A complete multi-page marketing website for **Citywide Housing Group**, a UK supported-housing specialist. Designed to feel like a premium professional-services firm — editorial serif typography, a warm "moneyed" palette, and restrained motion — rather than a generic SaaS landing page.

**Secure income. Social impact. Properties with purpose.**

## Highlights

- **Multi-page site** — Home, Property Owners, Investors, Housing Providers, About, Contact, FAQ (+ Privacy/Terms), with animated page transitions.
- **Cinematic hero** — full-bleed architectural photography, gradient scrim, serif display headline, and a hairline stat strip.
- **Signature interactions** — an interactive **radial orbital process timeline**, a **regions gallery** carousel, a bento "why us" grid, and a two-column "difference" feature block.
- **Runtime theming** — every colour is a CSS variable keyed off a `data-palette` attribute, so the whole site can be re-skinned instantly. Three palettes ship: **Brass** (default), **Zoopro**, and **Navy**. A small preview switcher (bottom-right) flips between them; `?palette=zoopro|navy|brass` links work too.
- **Fully responsive** — tuned type scale and layouts from mobile to widescreen.

## Tech stack

- **React 18** + **TypeScript** + **Vite 5**
- **Tailwind CSS 3** (variable-based design tokens)
- **Framer Motion** for scroll/reveal animation
- **React Router 6** for routing
- **lucide-react** icons

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build (outputs to dist/)
npm run preview  # preview the production build
```

> The stack is pinned to React 18 / Vite 5 / TypeScript 5.6 for Node 20.17 compatibility.

## Structure

```
src/
  components/
    layout/    Navbar, Footer
    ui/        HomeHero, PageHero, BentoGrid, Gallery4,
               radial-orbital-timeline, PaletteSwitcher, …
  lib/         motion, site data, content, theme tokens
  pages/       Home, PropertyOwners, Investors, HousingProviders,
               About, Contact, FAQ, Legal
```

## Theming

Palette values live as CSS variables in [`src/index.css`](src/index.css) (`[data-palette="…"]` blocks); the Tailwind tokens in [`tailwind.config.js`](tailwind.config.js) resolve to those variables. To lock the site to a single palette for launch, set the default in the inline script in [`index.html`](index.html) and remove `<PaletteSwitcher />` from `src/App.tsx`.

## Notes

Hero and region photography are placeholder stock images (Unsplash) for demonstration; swap in licensed brand photography before launch. Contact details in `src/lib/site.ts` are placeholders.
