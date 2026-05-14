# CAELVORN ESTATES

A cinematic luxury real estate frontend for ultra-prime properties across Dubai, Abu Dhabi, Miami, and London. The interface uses a cold-luxury visual language: midnight navy surfaces, platinum typography, ice-gray copy, glass panels, cyan glows, and smooth editorial motion.

## Preview

CAELVORN ESTATES is built as a polished React + Tailwind website with routed pages, reusable sections, property data, filters, a property detail experience, a mortgage calculator, market intelligence cards, and a WhatsApp acquisition CTA.

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS 4
- React Router
- Framer Motion
- GSAP + ScrollTrigger
- Lenis smooth scrolling
- Swiper.js
- React Icons

## Features

- Cinematic fullscreen homepage hero with video background
- Premium loading screen and page transitions
- Responsive navigation and route scroll restoration
- Property listing page with search, city filters, category filters, and empty state
- Property detail pages with image gallery, acquisition notes, and virtual tour UI
- Featured properties carousel
- Interactive stats, market intelligence, testimonials, and map-style UI
- Mortgage calculator for acquisition scenario modeling
- WhatsApp floating CTA
- Custom 404 page
- Lazy-loaded imagery and reduced-motion CSS support
- Mobile-first responsive layouts

## Project Structure

```text
src/
  animations/      Motion variants shared across components
  assets/          Static local assets placeholder
  components/      Reusable UI components
  data/            Dummy property and agent data
  hooks/           Lenis, GSAP reveal, and route scroll hooks
  pages/           Routed page views
  sections/        Homepage and marketing sections
  utils/           Formatting helpers
```

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run linting:

```bash
npm run lint
```

## Pages

- `/` - Homepage
- `/properties` - Property listing and filters
- `/properties/:id` - Property detail page
- `/about` - Agency profile
- `/agents` - Agents team
- `/contact` - Private brief contact page

## Customization Notes

Property content is managed from:

```text
src/data/properties.js
```

Agent content is managed from:

```text
src/data/agents.js
```

The main visual system is defined in:

```text
src/index.css
```

## Deployment

This app can be deployed to Vercel, Netlify, GitHub Pages, or any static hosting provider that supports Vite builds. Use `npm run build` and publish the generated `dist/` folder.

For client-side routing on static hosts, configure all routes to fallback to `index.html`.

## Credits

Demo imagery is loaded from Unsplash and the hero video is loaded from Pexels for prototype/demo use. Replace external media with licensed project assets before commercial deployment.
