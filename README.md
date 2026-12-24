# Atelier Nour — Architecture Studio Website

A premium, quiet architecture-studio website with generous whitespace, elegant serif typography and large abstract architectural visuals generated entirely with inline SVG (arches, domes, screens, grids — no external photos).

![Portfolio mockup](mockup.png)

`mockup.png` is a portfolio-ready presentation image composed from a real screenshot of this site's hero inside a browser frame.

## Features

- Sticky header with mobile menu and **dark/light theme toggle** (persisted in `localStorage`)
- Full-width SVG hero composition with studio stats
- **Selected projects** — 6 fictional projects with category **filter** (Residential / Cultural / Workplace / Interiors) and a **lightbox/modal** with previous/next navigation, keyboard support (Esc, ←, →) and focus return
- Studio/about section with principles and team
- Services & process with **interactive tabs** (Discover → Design → Detail → Deliver)
- Journal cards, contact section with **JS form validation** and personalised success message
- **Animation throughout**: staggered hero entrance, eyebrow rules that draw in, clip-path mask reveal + slow zoom on the hero/studio SVG artwork, layered scroll/pointer **parallax** inside the hero illustration (sun, distant arches, main arch at different depths) with a drifting light shaft, animated stat counters, staggered scroll reveals, animated project filtering, tab-panel transitions and hover refinements — all transform/opacity based and fully disabled under `prefers-reduced-motion`; fully responsive down to small phones
- No external assets: all artwork is original CSS/SVG, icons are inline SVG/text glyphs

## Tech

- HTML5, CSS3 (custom properties, grid, `color-mix`, backdrop blur)
- Vanilla JavaScript (no frameworks or libraries)

## How to run

Open `index.html` in any modern browser — no build step or server needed. (Optionally serve the folder with `python3 -m http.server` for a local URL.)

## Inspiration & honesty note

This is a **practice / redesign-study project inspired by [BBF](https://bbf.com/)** — specifically its premium, minimal architecture-studio presentation style with large imagery and lots of whitespace. It is **not affiliated with BBF** in any way: the brand ("Atelier Nour"), all copy, project names, people and visuals are fictional and original, created by **Mohamed Nasser** to practise layout composition, SVG illustration, filtering/modal interactions and theming. It does not represent client work.
