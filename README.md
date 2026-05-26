# cookconnorcom

Personal portfolio website for **Connor Cook** — Software Developer in Cincinnati, OH.

Built with **React + Vite** on the frontend and **Node.js + Express** on the backend, styled with **styled-components**. Dark + crimson red theme, set in the Inter typeface.

## Project structure

```
cookconnorcom/
├── client/    # React + Vite frontend (styled-components)
└── server/    # Node + Express API
```

## Prerequisites

- Node.js 18+ and npm 9+

## Quick start

Install everything (root, client, and server) in one go:

```bash
npm install
npm run install:all
```

Run the client and server together in development:

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend:  http://localhost:4000

Vite is configured to proxy `/api/*` requests to the Express server so the frontend can call the backend without CORS hassle.

## Individual scripts

```bash
npm run dev:client    # Vite dev server only
npm run dev:server    # Express dev server only
npm run build         # Build the frontend for production
npm run start         # Start the Express server in production
```

## Customizing

- Personal copy, links, and project list live in `client/src/data/content.js`.
- The theme (colors, fonts, breakpoints) lives in `client/src/theme.js`.
- Drop your real `resume.pdf` into `client/public/` to replace the placeholder.

## Deployment

Build the client, then serve `client/dist` as static files from the Express server (or host it on any static host like Vercel, Netlify, or Cloudflare Pages — the API can live on Render, Railway, Fly.io, etc.).
