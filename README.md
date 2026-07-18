# Portfolio

A full stack developer portfolio built with React 19, Vite, and Tailwind CSS v4.
Editor/terminal-inspired design, dark mode by default with a light mode toggle,
all animations done with Tailwind + the native IntersectionObserver API (no
animation library).

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build     # production build → dist/
npm run preview   # preview the production build
```

## Make it yours

**Almost everything you need to change lives in one file:**
`src/data/portfolioData.js`

Edit:
- `profile` — name, role, tagline, email, resume link, social URLs
- `about` — bio paragraphs and current focus areas
- `skills` — grouped by category (Frontend / Backend / Database / Tools)
- `projects` — your real projects, tech stack, GitHub/live links
- `experience` — work history / self-directed project timeline

You will not need to touch any component file to update your content.

Other things to swap:
- `public/favicon.svg` — replace with your own mark
- `index.html` — page `<title>` and meta description
- `public/resume.pdf` — drop your actual resume here if you link to it

## Project structure

```
src/
  components/     # one component per section, plus shared bits
    Reveal.jsx          scroll-reveal wrapper (uses useScrollReveal)
    SectionHeading.jsx  shared numbered section heading
    icons.jsx            GitHub/LinkedIn icons (lucide-react dropped these)
  context/
    ThemeContext.jsx     dark/light state, persisted to localStorage
  hooks/
    useScrollReveal.js   IntersectionObserver-based reveal-on-scroll
  data/
    portfolioData.js     all your content, in one place
  App.jsx, main.jsx
```

## Notes on decisions

- **Tailwind v4** is configured via `@theme` in `src/index.css` — colors,
  fonts, and keyframes are defined there as CSS custom properties, which is
  the v4 way (no `tailwind.config.js` needed for this).
- **Dark mode** uses the class strategy (`@custom-variant dark`). A small
  inline script in `index.html` sets the class before React mounts, so there's
  no flash of the wrong theme on load.
- **Fonts** are self-hosted via `@fontsource` packages rather than a Google
  Fonts `<link>` — no external network request at runtime.
- **Scroll reveals** use a small custom hook (`useScrollReveal`) around the
  native `IntersectionObserver`, not a library — enough for this use case
  and one less dependency.

## Deploying

Any static host works since this is a Vite SPA — Vercel, Netlify, GitHub
Pages, Render. Build with `npm run build`, deploy the `dist/` folder.
