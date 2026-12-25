# Vaibhav Kushwaha — Portfolio 2.0

Developer portfolio built from scratch with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS** in an original *"Coder's secret HQ"* theme.

## Features

- **Dark & Light themes** (`#1E1E1C` charcoal, `#D8CBB3` sand, `#6C97FF` dark blue / `#1F4FCC` light blue) saved in `localStorage`.
- **Recruiter Mode** toggle for a plain, high-contrast, fast-scanning view.
- **Sections**: HUD navbar with active section & scroll progress, hero with stylized skyline and moving `VK` searchlight, origin file & ID card, filterable skills gadget belt, expandable vertical mission timeline, "In the Lab" panels, project case files modal, suit diagnostics with rings/counters, and "Send a Signal" contact form.
- **LaTeX-driven Resume**: Edit or replace `resume/resume.tex` and the portfolio automatically updates:
  - `/resume` (printable web resume)
  - Hire Me pop-up → **Resume Preview** tab
  - `/api/resume-pdf` (dynamically generated `Vaibhav_Kushwaha_Resume.pdf`)
  - `/api/resume` (parsed JSON)
- **Live GitHub stats** from Codolio (`/api/github-stats`, cached hourly with fallback snapshot).
- **C Square Club pop-up** with featured events and officer roster.
- **Contact form** with hidden `website` honeypot routed through `/api/contact` to Google Apps Script; displays success only when the reply JSON returns `status: "ok"`.
- **SEO & Accessibility**: Server-rendered routes, OpenGraph image, `sitemap.xml`, `robots.txt`, keyboard-friendly focus trapping, `Escape` closes modals, `prefers-reduced-motion` support, and compressed responsive images.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run lint
npm run build
npm run start
```

## Image Optimization

To regenerate compressed images under `public/images/` from the root source photos:

```bash
node scripts/optimize-images.mjs
```

## Deployment (Vercel)

Set `NEXT_PUBLIC_SITE_URL` in your Vercel project settings to your production domain (defaults to `https://professorauggie.com`) for canonical URLs, `sitemap.xml`, and `robots.txt`.
