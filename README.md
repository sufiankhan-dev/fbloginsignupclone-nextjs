# Facebook Login / Signup Clone (Next.js)

A static clone of the Facebook login page built with [Next.js](https://nextjs.org/) (App Router), React and Tailwind CSS.

> This is a UI practice project. It is not affiliated with Facebook/Meta and is not connected to any backend.

## Features

- Facebook-style two-column login layout
- Responsive: stacks vertically on mobile, side-by-side on desktop
- Real `<form>` with basic client-side validation (required fields, minimum password length) and a clear status message
- Accessible: labels for every input, focus rings, `role="status"` for messages
- Logo SVG rendered reliably (no image-optimizer SVG error)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates an optimized production build |
| `npm start` | Runs the production build |
| `npm run lint` | Runs ESLint |

## Project structure

```text
src/app/page.tsx      Login form UI and validation
src/app/layout.tsx    Root layout and metadata
public/pictures/      Facebook logo SVG
```
