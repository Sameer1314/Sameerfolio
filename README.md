# SAMEER SHIVAGAN — MANGA VOLUME PORTFOLIO

A minimalist **Black-and-White Editorial Manga & 3D Physical Book** developer portfolio built with Next.js (App Router), React, TypeScript (strict mode), Tailwind CSS, GSAP (`ScrollTrigger`, `matchMedia`), Lenis Smooth Scroll, and Lucide Icons.

---

## Author & Personal Profile

- **Name:** Sameer Shivagan (`サミール・シヴァガン`)
- **Role:** Web Developer & Enterprise SAP Dispatch Executive
- **Location:** Mumbai, Maharashtra, India
- **Education:** Bachelor of Computer Applications (BCA, 8.08 CGPA) — Sahyog College (May 2025); HSC Science — Shri KK Shah Junior Science College (79.00%)
- **Current Experience:** Junior Officer – Dispatch at **Prama Hikvision India** (Vasai, Jan 2026 – Present) — Delivery Challan generation, Way-Bill booking, SAP outward entries, serial/barcode verification, ₹50,000+ GST E-Way Bills, floor manpower coordination, and daily/monthly MIS reporting in MS Excel with zero daily pendency
- **Live Client Work:** [MD Portable X-Ray Services (`portablexrayinmumbai.com`)](https://portablexrayinmumbai.com/) — mobile-first healthcare diagnostics web platform serving Mumbai, Navi Mumbai, and Thane with JSON-LD SEO (`LocalBusiness`, `FAQ`, `AggregateRating`) and WhatsApp booking flows
- **Email:** `sameershivgan18@gmail.com`
- **Phone:** `+91 9730356674`
- **Resume:** `/SAMEER-SHIVAGAN-Resume-v0.pdf`

---

## Visual Style & Architecture

- **100% Monochrome Palette Lock:**
  - Warm paper canvas: `#FAF9F6`
  - Pure card surface: `#FFFFFF`
  - Deep ink primary: `#111315`
  - Muted slate gray: `#5A626A`
  - Cover and panel artwork rendered with `grayscale(100%) contrast(115%)` and generous negative space.
- **Act I — 3D Manga Book Hero (`src/components/sections/MangaBookHero.tsx`):**
  - **Desktop (`>= 1024px`):** Pinned `100vh` `perspective: 2000px` stage backed exclusively at Vol. 01 by the looping `/vid/sword-graveyard-vid-bg.mp4` video (with `/images/sword-graveyard-bg.jpg` poster/reduced-motion fallback, fading cleanly into `#FAF9F6` on scroll so it never appears on later sections), showing a physical 3D hardbound manga book (`/images/manga-cover-warrior.png` in full original color) angled in 3D (`rotateY: -18deg, rotateX: 5deg`) with a dark bound spine, recessed binding hinge crease, back board, and stacked paper-edge block along the top, right, and bottom edges. Scrolling `0% → 45%` straightens the volume and hinges the cover open (`rotateY(0deg → -175deg)`) using `preserve-3d` and `backface-visibility: hidden` to reveal the monochrome two-page open manga spread (`PAGE 01` & `PAGE 02`), then smoothly scales (`1 → 1.35`) into the editorial portfolio (`45% → 100%`).
  - **Mobile (`< 1024px`):** Opens as a full-bleed `100svh` 3D physical book cover (`rotateY: -14deg, rotateX: 4deg`) with the same 3D spine, paper-edge stack, and scrubbed cover-hinge opening animation, transitioning cleanly into a stacked two-page black-and-white spread preview.
- **Act II — Persona & Philosophy (`src/components/sections/PersonaSection.tsx`):**
  - Left column features editorial intro paragraphs, Japanese quote (`「精密な実行と好奇心が、すべてのシステムを動かす原動力です。」`) with English translation, and rounded-pill `Resume` CTA.
  - Right column features 3 staggered, overlapping black-and-white manga artwork cards (`FIG. 01 // CLASSIC`, `FIG. 02 // FOCUS`, `FIG. 03 // FLOW`) with `✦`, `««`, vertical Japanese tags, and scroll-scrubbed GSAP parallax (`parallaxSpeed`).
- **Act III — Selected Works & Experience (`src/components/sections/MangaGridWorks.tsx`):**
  - Spacious asymmetric editorial grid showcasing `01 // MD Portable X-Ray Services`, `02 // Prama Hikvision India`, and `03 // Bachelor of Computer Applications (BCA)` with expandable chapter detail modals.
- **Act IV — Arsenal & Contact Footer (`src/components/sections/CleanFooter.tsx`):**
  - Monochrome 3-column skills matrix (`WEB & FRONTEND`, `SEO & ANALYTICS`, `ENTERPRISE ERP & OPS`) paired with direct email, phone, and social pills.
- **Core Interactions:**
  - `SmoothScroll.tsx`: Lenis (`lerp: 0.065`, `smoothWheel: true`, `wheelMultiplier: 0.9`, `syncTouch: true`, `syncTouchLerp: 0.075`) synced directly to `gsap.ticker` with `lagSmoothing(0)` and `ScrollTrigger.config({ ignoreMobileResize: true })`.
  - `CustomCursor.tsx`: `requestAnimationFrame` + `translate3d` black-and-white ring (`34px`) + center dot (`6px`) reticle on fine-pointer desktop devices, expanding (`48px`) on hover and contracting (`26px`) on click.
  - `FloatingDock.tsx`: Minimalist bottom pill navigation dock (`Vol.01`, `Persona`, `Works`, `Arsenal`, `Resume`) plus a dedicated mobile scroll-to-top `Up` button (`lg:hidden`), both hidden at `y = 0` and revealed once scrolled past the opening cover.

---

## Project Structure

```text
src/
├── app/
│   ├── layout.tsx                   # Syne, Space Grotesk, Noto Sans JP, JetBrains Mono + Dock/Cursor
│   ├── page.tsx                     # MangaBookHero -> PersonaSection -> MangaGridWorks -> CleanFooter
│   └── globals.css                  # #FAF9F6 canvas, 3D book CSS, monochrome manga trims
├── components/
│   ├── core/
│   │   ├── SmoothScroll.tsx         # Lenis + GSAP ScrollTrigger ticker sync
│   │   ├── CustomCursor.tsx         # B&W targeting reticle cursor
│   │   ├── FloatingDock.tsx         # Minimalist bottom pill dock navigation
│   │   └── MangaArtwork.tsx         # Monochrome PNG/JPG loader with B&W SVG fallback
│   └── sections/
│       ├── MangaBookHero.tsx        # 3D hinging manga cover -> two-page open spread
│       ├── PersonaSection.tsx       # Bio + Japanese quote + 3 staggered parallax manga cards
│       ├── MangaGridWorks.tsx       # Monochrome editorial grid + chapter notes modal
│       └── CleanFooter.tsx          # Skills matrix + minimalist contact pills
└── data/
    └── portfolioData.ts             # Typed Sameer Shivagan resume & cover copy
```

---

## Getting Started

```bash
npm install
npm run dev
npm run build
```
