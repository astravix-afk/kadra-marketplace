# Visual Assets, Fonts & Library Attribution

## 1. Original Bespoke Editorial Photography (`public/images/`)

All 15 raster photographs used across the marketplace and live demonstrations were generated specifically for this project using AI image generation with original art-directed prompts (zero scraped stock photos, zero third-party watermarks, zero trademarked logos):

| File | Used By | Subject |
| :--- | :--- | :--- |
| `demo-kuro-arch.jpg` | Kuroda Atelier, Hero, Architecture | Poured-concrete courtyard residence & reflecting pool |
| `demo-sable-photo.jpg` | Sable & Light, Photography | Monochrome volcanic sea stacks in mist |
| `demo-verge-notes.jpg` | Julian Mercer, Portfolios/Personal | Minimalist desk still life (sketchbook, pen, brass ruler) |
| `demo-aether-pulse.jpg` | AETHER ONE, Hero, Launches | Flagship titanium & bronze over-ear headphones |
| `demo-aether-detail.jpg` | AETHER ONE Exploded View | Macro CNC acoustic driver ring & copper voice coil |
| `demo-maison-solene.jpg` | Maison Solène, Hero, Fashion | Draped ivory silk couture portrait |
| `demo-maison-look2.jpg` | Maison Solène Look 02 | Tailored charcoal cashmere coat inside stone archway |
| `demo-maison-look3.jpg` | Maison Solène Look 03 | Pleated obsidian silk evening cape |
| `demo-vortex-gt.jpg` | Valken GT-R, Automotive | Nordic satin obsidian electric hypercar studio profile |
| `tpl-horology.jpg` | Vaucheron IX, Luxury Brands | Openworked mechanical watch movement macro |
| `tpl-omakase.jpg` | Kyo Room, Restaurants | Kyoto hinoki cypress omakase counter & ceramic vessel |
| `tpl-parfum.jpg` | Nocturne Parfums, Luxury | Smoked amber glass flacon on travertine limestone |
| `tpl-brera.jpg` | Osteria Brera, Restaurants | Milanese twilight restaurant interior |
| `tpl-vinyl.jpg` | Subsonic Archive, Music | Brushed aluminum hi-fi turntable & walnut plinth |
| `tpl-agency-noir.jpg` | Bureau Noir, Creative Agencies | Brutalist European studio loft with travertine table |

## 2. Procedural Artwork & Real-Time Shaders

- `src/components/marketplace/TemplateArtwork.tsx`: 12 original inline SVG/CSS Swiss editorial poster compositions for preview-only templates (`swiss-saas`, `mono-index`, `ceramic-objects`, `optics-tech`, `cassette-sound`, `brutalist-agency`, `neural-prism`, `kinetic-drift`, `glass-strata`, `east-pavilion`, `object-store`, `hyperion-zero`).
- `src/components/motion/HeroCanvas.tsx`: Original GLSL fragment shader (daylight plaster caustics & obsidian champagne-brass sheen).
- `src/demos/aether-pulse/AetherPulseDemo.tsx`: Procedural Three.js CNC acoustic driver sculpture & Canvas 2D harmonic waveform visualizer.
- `src/demos/vortex-gt/VortexGtDemo.tsx`: Procedural Canvas 2D CFD wind-tunnel streamline simulation.
- `src/components/motion/MotionLab.tsx`: Procedural Canvas 2D harmonic displacement wave field.
- `src/styles/globals.css`: Inline SVG `feTurbulence` archival grain texture.

## 3. Typography (via `next/font/google`)

- **Inter Tight** — SIL Open Font License 1.1
- **Instrument Serif** — SIL Open Font License 1.1
- **JetBrains Mono** — SIL Open Font License 1.1

## 4. Core Open-Source Libraries

- **Next.js** (MIT)
- **React** (MIT)
- **GSAP / ScrollTrigger** (Standard "no charge" license; verify commercial licensing terms if deploying under paid multi-tenant SaaS)
- **Framer Motion** (MIT)
- **Three.js** (MIT)
- **Lucide React** (ISC)
