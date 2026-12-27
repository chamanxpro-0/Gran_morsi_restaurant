# Gran Morsi — Restaurant Concept Site

A single-page restaurant website concept built with Next.js App Router, React, Tailwind CSS 4, GSAP, and Lenis smooth scrolling. Next.js-managed AI-agent instruction and upgrade files are disabled in `next.config.ts` so they are not recreated during development.

> **Project status:** This repository is a front-end concept/demo, not the official Gran Morsi website. The reservation form is intentionally front-end only and does not submit, store, or confirm bookings. Several food and interior visuals are AI-generated concept images and are labelled in the interface.

## Requirements

- Node.js 20.9 or newer (Node.js 22 LTS recommended)
- npm

## Local development

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

On Windows PowerShell, use `Copy-Item .env.example .env.local` instead of `cp`.

## Quality checks and production build

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

`npm start` serves the last successful production build. Run `npm run build` first.

## Project structure

```text
src/
  app/          App Router entry point, layout, global styles, icons
  components/   Page sections and interactive UI components
  lib/          Restaurant content, navigation, and animation helpers
public/
  images/       Local food, restaurant, and concept photography
```

## Content updates

- Business details, hours, contact information, navigation, and external links: `src/lib/site.ts`
- Menu items, prices, cocktails, featured dishes, and gallery content: `src/lib/menu.ts`
- Local images: `public/images/`
- Page metadata and social sharing: `src/app/layout.tsx`

Keep image paths rooted at `/images/` when updating the content data.

## Before publishing as a live restaurant website

1. Confirm all address, phone, email, hours, menu, pricing, transit, and private-event details with the business owner.
2. Replace AI-generated concept food/interior visuals with licensed, approved restaurant photography. Keep the concept labels until the replacement is complete.
3. Connect the reservation form in `src/components/reserve.tsx` to an actual reservation provider or a secured server-side submission endpoint. Add server-side validation, abuse protection, and an appropriate privacy notice. The current form is a visual demonstration only.
4. Review the official menu, reservations, Instagram, and map URLs in `src/lib/site.ts` before launch.
5. Set `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS URL for the deployed site so Open Graph and social preview URLs resolve correctly.
6. After explicit approval to represent the business, change the `robots` metadata in `src/app/layout.tsx` to allow indexing.
7. Run the lint, type-check, and production build commands above in CI or before deployment.

## Deployment

The project can be deployed to a Node.js host or a Next.js platform such as Vercel. Configure `NEXT_PUBLIC_SITE_URL` in the deployment environment, install dependencies with `npm ci`, and deploy using `npm run build` followed by the platform's normal Next.js start/hosting process.

## Motion and accessibility

The site uses GSAP/ScrollTrigger, Lenis, and a custom preloader. The motion helpers check the user's `prefers-reduced-motion` setting. Re-test keyboard navigation, mobile scrolling, and reduced-motion behavior after changing animations or interactive sections.
