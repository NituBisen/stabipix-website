# StabixPay — Marketing Site

Built from the Figma design ("StabixPay (Copy)") with **React + Vite + Tailwind CSS v4**.

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build
```

## Structure

```
src/
  components/
    common/     Navbar, Footer, Reveal (scroll animation), ImagePlaceholder, social icons
    home/       Hero, TrustedLogos, MissionVision, WhatMakesDifferent, UseCases,
                Roadmap, Tokenomics, FAQ
    buy/        BuyHero, BuyWidget, PresaleProgress, Advantages, HowToBuy, CTABanner
  pages/
    Home.jsx    "/"      — full marketing homepage
    Buy.jsx     "/buy"   — SPAY presale / buy page
  constants.js  Nav links
  index.css     Tailwind import + design tokens (colors, fonts) + bento-grid CSS
```

## Images

All photos/illustrations/logos from the design are left as **placeholders**
(dashed boxes with a label describing what goes there) via the
`<ImagePlaceholder />` component in `src/components/common/ImagePlaceholder.jsx`.
To drop in real assets, replace the relevant `<ImagePlaceholder ... />` usage
with an `<img src="..." />` (or a background image) of the same size/rounding.

Small UI icons (feature icons, social icons, etc.) are implemented with
`lucide-react` plus two hand-drawn social icons in `SocialIcons.jsx`, so those
don't need placeholders.

## Animations

- Every section fades/slides into view on scroll using a shared `Reveal` /
  `RevealGroup` / `RevealItem` wrapper (`src/components/common/Reveal.jsx`)
  built on `framer-motion`'s `whileInView`.
- Interactive elements (buttons, nav links, FAQ accordion, mobile menu) have
  hover/transition states.

## Responsiveness

All sections are built mobile-first with Tailwind breakpoints (`sm`, `lg`)
and reflow from single-column (mobile) to the multi-column desktop layouts
from the Figma design, including the bento-style Use Cases grid (custom CSS
grid-template-areas in `index.css`) and the Roadmap timeline.

## Routing

Two pages, wired with `react-router-dom`:
- `/` — Home
- `/buy` — Buy / Presale page

Nav links to on-page sections (`/#about`, `/#use-cases`, etc.) smooth-scroll
via a small hash handler in `App.jsx`.
