# Rishi Shah, portfolio

Source for [portfolio-rhs.vercel.app](https://portfolio-rhs.vercel.app). The site shows seven products in production and a four-app exam suite. Each product is told as a three-step scroll story, and each has a full case study.

## Stack

- Next.js 16 (App Router), React 19 and TypeScript
- Tailwind CSS v4, with every design token in `src/app/globals.css`
- Motion for scroll-linked progress, and Lenis for smooth wheel scrolling on desktop
- Newsreader for headings and reading text, Libre Franklin for the interface, both loaded through `next/font`
- Share cards and icons drawn at build time with `next/og`

## Running it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
```

## Where things live

| Path | Contents |
| --- | --- |
| `src/lib/projects.ts` | Every product: the scroll-story copy, the case study, and the frame each step shows |
| `src/lib/test-prep.ts` | The four Kanan Test Labs apps |
| `src/lib/profile.ts` | Experience, publication, education and tools |
| `src/lib/site.ts` | Name, contact details and outside links |
| `src/components/story.tsx` | The sticky scroll story used on `/work` and on every case study |
| `src/components/frame-figure.tsx` | The 16:10 figure that pans, zooms and cross-fades between screenshots |
| `src/components/chapter-rail.tsx` | The progress rail on `/work` |
| `src/components/sections/` | Page sections |
| `public/screens/` | Product screenshots |
| `scripts/capture.mjs` | Playwright script that captured the first product screenshots |

To add a product, add an entry to `PROJECTS` with three frames. The home page, `/work`, the case study, the share card and the sitemap all pick it up.

## Accessibility

- Every text colour passes WCAG AA on both paper tones.
- Each animation has a reduced-motion path: scroll stories become plain lists and Lenis is switched off.
- There is a skip link and a visible focus ring, touch targets are at least 44px, and external links announce that they open a new tab.

## Deployment

Vercel deploys every push to `main`.
