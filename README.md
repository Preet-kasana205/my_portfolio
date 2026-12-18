# Preet Kasana — Underwater Engineering Portfolio

An original, scroll-driven underwater engineering observatory built from scratch with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and custom WebGL/Canvas shaders.

## Ocean Depth Architecture (`0m -> 3000m`)
- **Surface (`0m`, Sunlight Zone):** Surface caustic shader, animated meniscus, engineering identity, Resume/Terminal/Contact CTAs.
- **Shallow Water (`50m`, Reef):** Engineering overview and interactive skill-to-project ecosystem.
- **Mid-Ocean (`200m`, Mesopelagic):** Featured research stations (**KagazSetu**, **UEBA Platform**, **SentinelPy**) with interactive architecture diagrams, plus secondary expeditions (**EarthTrend**, **Grievance Sahayak**, **WebRecon**, **Delhi Air Guardian**, **VoiceForge**, **Hospital Management System API**).
- **Deep Ocean (`1000m`, Bathypelagic):** SOC-inspired Cybersecurity Deep Dive, live GitHub + verified LeetCode Engineering Lab, and interactive command terminal (`Ctrl+K`).
- **Ocean Floor (`3000m`, Abyssal):** Filterable experience & hackathon timeline, learning tracks, and Contact/Resume station (`#contact`).

## Local Development

```bash
npm install
npm run dev
```

### Production Build & Preview

```bash
npm run build
npm run preview
```

### Adding Your Resume PDF
Place your updated resume file at `public/resume.pdf`. The portfolio checks `HEAD /resume.pdf` for `application/pdf` before opening so missing files never fall back to an HTML page.

## Deploying to Vercel
1. Push this repository to GitHub (`.gitignore` excludes `node_modules/`, `dist/`, and `*.tsbuildinfo`).
2. Import the repository in [Vercel](https://vercel.com/new) — `vercel.json` is preconfigured for Vite (`npm run build` -> `dist`) with security headers and static asset/PDF routing.
3. Deploy with zero required environment variables.
