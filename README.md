# Tom Tait — Portfolio

Live site: [https://tomjt.com](https://tomjt.com)

A single-page personal portfolio with About, Skills, Experience, Projects and Contact sections.

## Features

- Dark (default) and light theme with a no-flash pre-paint theme sync
- Interactive skill category filters
- Mouse-aware spotlight cards and cursor follower (respects reduced motion)
- Scroll reveals, accessible navigation, responsive layout
- SEO, Open Graph / Twitter previews and JSON-LD

## Tech stack

React 18, Vite, Tailwind CSS 3.4, Vitest + React Testing Library, lucide-react.

## Quick start

```bash
npm install
npm run dev       # start the dev server
npm test          # run the test suite
npm run build     # production build into build/
npm run preview   # preview the production build
```

## Layout

```
src/
  data/         profile, skills, experience and project content
  components/   page sections; ui/ and icons/ hold shared primitives
  hooks/        useSpotlight, useInView
  contexts/     ThemeContext
```
