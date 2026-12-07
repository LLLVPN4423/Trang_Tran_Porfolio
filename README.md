# Trang Tran Hair — Portfolio

Editorial single-page portfolio for **Trang Tran** / **Trang Tran Hair** (Sóc Trăng, Vietnam): parallax hero, salon tour, Drive video lookbook, bilingual EN/VI, and booking CTA to the salon commerce site.

**Live:** [trang-tran-portfolio.vercel.app](https://trang-tran-portfolio.vercel.app)  
**Repository:** [github.com/LLLVPN4423/Trang_Tran_Porfolio](https://github.com/LLLVPN4423/Trang_Tran_Porfolio)  
**Salon platform (separate):** [trangtran-hair.pages.dev](https://trangtran-hair.pages.dev/) · [Trang_Tran_Web](https://github.com/LLLVPN4423/Trang_Tran_Web)

**AI / Cursor agents:** read [`AGENTS.md`](./AGENTS.md) first; log meaningful changes in [`AGENT_CHANGELOG.md`](./AGENT_CHANGELOG.md).

**Built by:** [Ly Thanh Loi — Digital Archive](https://ly-thanh-loi-porfolio.vercel.app/)

---

## What’s on the site

| Section | Description |
|--------|-------------|
| **Hero** | Brand introduction with parallax portrait |
| **01 — The Artist** | Bio, pillars, stats, achievements (EN/VI) |
| **02 — Salon Tour** | Scroll-driven virtual tour (pinned frames) |
| **03 — Work** | 18 transformation / story clips (Google Drive embed + preview) |
| **04 — Book** | Contact, social, booking CTA → [trangtran-hair.pages.dev](https://trangtran-hair.pages.dev/) |

Song ngữ **English / Vietnamese** (toggle in the header).

---

## Features

- Dark editorial UI (Playfair Display + Inter, gold accent)
- Lenis smooth scroll + GSAP ScrollTrigger (tour pin, horizontal work gallery)
- Drive video thumbnails and hover previews
- `prefers-reduced-motion` fallbacks
- Deploy-ready for Vercel / GitHub Pages (see `.github/workflows/`)

---

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### Build

```bash
npm run build
npm run preview -- --host 127.0.0.1 --port 4174
```

### Verify Google Drive video links

```bash
node scripts/verify-drive-links.mjs
```

---

## Content & media

**Primary content file:** [`src/data/content.ts`](src/data/content.ts)  
- Brand, nav, hero, about, salon tour stops, **video lookbook** (`videoItems`), contact & social  

**Slot limits:** [`src/config/slots.ts`](src/config/slots.ts)

| Asset path | Use |
|------------|-----|
| `public/images/hero/Hero.jpg` | Hero background |
| `public/images/about/` | About portraits |
| `public/images/salon-tour/` | Tour frames |
| `public/images/gallery/` | Optional static gallery slots |

Update paths in `content.ts` after replacing files.

---

## Project structure (short)

```
src/
  App.tsx                 # Hero → About → SalonTour → Lookbook → Contact
  data/content.ts         # All bilingual copy + Drive URLs
  components/sections/    # Page sections
  components/ui/          # Cards, forms, scroll progress, video modal
  context/                # Language + Lenis
  lib/googleDrive.ts      # Drive embed / thumbnail helpers
```

---

## Tech stack

- React 19 · TypeScript · Vite 8
- Tailwind CSS v4
- GSAP 3 + ScrollTrigger
- Lenis
- lucide-react

Architecture notes: [`PLAN.md`](./PLAN.md) (historical / parallax spec).

---

## Deploy

**Vercel (recommended):** connect repo, preset **Vite**, output `dist`. `vercel.json` included.

**GitHub Pages:** workflow in `.github/workflows/deploy-pages.yml` (enable Pages from Actions if needed).

---

## License

Private project — © Trang Tran Hair. All rights reserved unless stated otherwise.