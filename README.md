# Atelier Nour — Architecture Studio Website

A premium, quiet architecture-studio website with generous whitespace, elegant serif typography (Fraunces + Inter, bundled locally) and real architecture/interior photography in `public/images/`, built as a **React + Vite + Tailwind CSS** app with **Framer Motion** animation.

![Portfolio mockup](mockup.png)

`mockup.png` is a portfolio-ready presentation image composed from real headless-Chromium screenshots of the built app (desktop browser frame + phone frame) showing the actual photography.

## Features

- Sticky header with mobile menu and **dark/light theme toggle** (persisted in `localStorage`)
- Full-width photographic hero with parallax drift and animated studio stat counters
- **Selected projects** — 6 fictional projects with real photos, category **filter** (Residential / Cultural / Workplace / Interiors) and a **lightbox/modal** with previous/next navigation, keyboard support (Esc, ←, →) and focus return
- Studio/about section with a real team photo, principles and photographic team portraits
- Services & process with **interactive tabs** (Discover → Design → Detail → Deliver)
- Journal cards with photography, contact section with **JS form validation** and personalised success message
- **Animation throughout**: staggered hero entrance, clip-path mask reveal on the hero/studio photos, scroll **parallax** on the hero photo with a drifting light sheen, animated counters, staggered scroll reveals, animated project filtering, tab-panel transitions and hover refinements — all transform/opacity based and fully disabled under `prefers-reduced-motion`
- **Fully responsive** — verified with zero horizontal overflow at 360 / 390 / 768 / 1280 / 1440 px, with usable mobile nav, filter, lightbox, tabs and form
- Fully self-contained after build: photos (`public/images/`) and fonts (`src/assets/fonts/`) are bundled locally — no hotlinks or external requests — with a warm CSS gradient fallback behind every photo
- Footer credit: **Powered by MNX**, linking to the author's LinkedIn

## Photography

14 real photos downloaded from [Unsplash](https://unsplash.com) (free to use under the Unsplash License), visually verified, and stored locally in `public/images/`:

| File | Subject | Source |
| --- | --- | --- |
| `public/images/hero.jpg` | White courtyard house, pool and palm | https://images.unsplash.com/photo-1512917774080-9991f1c4c750 |
| `public/images/project-courtyard-house.jpg` | Modern timber-clad house at dusk | https://images.unsplash.com/photo-1600585154340-be6161a56a0c |
| `public/images/project-palm-library.jpg` | Floor-to-ceiling library shelves | https://images.unsplash.com/photo-1507842217343-583bb7270b66 |
| `public/images/project-northlight-offices.jpg` | Bright workplace lounge | https://images.unsplash.com/photo-1524758631624-e2822e304c36 |
| `public/images/project-stone-steps-retreat.jpg` | Terraced white villa and pool | https://images.unsplash.com/photo-1613490493576-7fde63acd811 |
| `public/images/project-screen-gallery.jpg` | Curved perforated screen facade | https://images.unsplash.com/photo-1493397212122-2b85dda8106b |
| `public/images/project-apartment-arches.jpg` | Warm lime-plastered apartment interior | https://images.unsplash.com/photo-1618221195710-dd6b41faaea6 |
| `public/images/studio-team.jpg` | Studio team collaborating over drawings | https://images.unsplash.com/photo-1600880292203-757bb62b4baf |
| `public/images/team-layla.jpg` | Team portrait | https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e |
| `public/images/team-omar.jpg` | Team portrait | https://images.unsplash.com/photo-1560250097-0b93528c311a |
| `public/images/team-sofia.jpg` | Team portrait | https://images.unsplash.com/photo-1573496359142-b8d87734a5a2 |
| `public/images/journal-lime-plaster.jpg` | Pale plastered living room | https://images.unsplash.com/photo-1616486338812-3dadae4b4ace |
| `public/images/journal-courtyard.jpg` | Interior opening to a shaded terrace | https://images.unsplash.com/photo-1600607687939-ce8a6c25118c |
| `public/images/journal-drawing.jpg` | Architect drawing a plan by hand | https://images.unsplash.com/photo-1503387762-592deb58ef4e |

The people and buildings pictured are stock photography illustrating a fictional studio — they are not the fictional team members or projects named on the page.

## Tech

- **React 18** with component structure in `src/components/` (Header, Hero, Projects, Studio, Services, Journal, Contact, Footer) and content data in `src/data/content.js`
- **Vite 5** (`vite.config.js`, relative `base: './'` so the build works from any sub-path)
- **Tailwind CSS 3** + PostCSS/Autoprefixer (`tailwind.config.js`, `postcss.config.js`) alongside a small CSS design system in `src/index.css` (theme variables for dark/light)
- **Framer Motion** for entrance/reveal animation, animated project filtering (`AnimatePresence` + layout), lightbox transitions, hero parallax (`useScroll`/`useTransform`) and counters — all respecting `prefers-reduced-motion`

## How to run

```bash
npm install
npm run dev      # local development server
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Inspiration & honesty note

This is a **practice / redesign-study project inspired by [BBF](https://bbf.com/)** — specifically its premium, minimal architecture-studio presentation style with large imagery and lots of whitespace. It is **not affiliated with BBF** in any way: the brand ("Atelier Nour"), all copy, project names and people are fictional and original, created by **Mohamed Nasser** to practise React component architecture, Tailwind styling, Framer Motion animation, responsive photography, filtering/modal interactions and theming. It does not represent client work.
