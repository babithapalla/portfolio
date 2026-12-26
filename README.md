# Babitha Palla — Professional Portfolio

A tactile, blush-pink sketchbook portfolio website for **Babitha Palla** (Sales Manager AP & TS · Trade Marketing Manager — HCCB Region at Monster Energy India), built with modern web technologies for fast load times and GitHub Pages hosting.

## Highlights

- **Pink-Textured Sketchbook Aesthetic**: Tactile rose paper texture, hand-drawn SVG dividers, washi-tape accents, and editorial typography.
- **Light & Dark Themes**: Instant switching between warm blush sketchbook paper and velvety rose-charcoal dark mode with `localStorage` persistence.
- **Responsive Full-Screen Desktop & Mobile UX**:
  - **Desktop**: Full-screen edge-to-edge hero playing Babitha's horizontal signature animation (`babitha-writing.mp4`) with floating playback, skip, and replay controls.
  - **Mobile**: Full-screen vertical hero playing Babitha's portrait signature animation (`babitha-writing-mobile.mp4`) with instant WebP poster frame; only the active viewport's video is fetched.
- **Living Animated Illustrations & Interactive Graphics**:
  - Interactive 3D-tilting scenes of Babitha with live typing ticker, pulsing lightbulb halo, rising coffee steam, dancing music notes, natural blinking, cycling expressions, spinning bicycle wheel motion synced with skill hovers, radial SVG gauges, animated KPI counters, and a kinetic milestone marquee.
- **Complete Resume Showcase**: Every section from Babitha Palla's resume — Summary, all 16 filterable Skills, Monster Energy India Experience with visual Impact KPI boards, Projects & Internships, Education, Awards & Achievements, Contact with one-click copy, and direct PDF Resume download + inline preview.
- **Optimized Performance**: Images converted to WebP (~95% smaller), code-split vendor chunks, lazy-loaded illustrations, and zero video payload on mobile.

## Tech Stack

- **Vite 6** + **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** + **Lucide Icons**
- **GitHub Actions** for automated GitHub Pages deployment

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Push your `main` branch to `https://github.com/babithapalla/portfolio`.
2. In your GitHub repository, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) automatically builds and publishes the site to `https://babithapalla.github.io/portfolio/`.
