# shrutivellanki.com

My portfolio site: who I am, where I've worked, things I've built and talks I've given.

Live at [www.shrutivellanki.com](https://www.shrutivellanki.com/).

## Stack

- React 19 + TypeScript, built with Vite
- Tailwind CSS v4 (design tokens live in `src/index.css`)
- Deployed on Vercel

## Run it locally

```bash
npm install
npm run dev
```

Other scripts: `npm run build` (type-check and production build), `npm run lint`, `npm run preview`.

## Where things live

- `src/App.tsx`: the whole page. Work history, projects and talks are plain data arrays near the top, so updating content rarely means touching layout.
- `src/components/ProjectPreview.tsx`: drawn thumbnails for projects that don't have a screenshot.
- `public/projects/`: project screenshots.
- `public/og-image.png`: the link-preview image for social sites.
- `brand/`: banner designs for GitHub and LinkedIn.

## Accessibility

The site aims for WCAG 2.1 AA: a skip link, labelled controls, visible focus, reduced-motion support, and a typeface (Atkinson Hyperlegible) designed for low-vision readers.
