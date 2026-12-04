# Sandeep R Kurup · AI Engineer portfolio

Personal portfolio with a WebGL liquid-cursor background. Live: https://sandeep-portfolio-umber-eight.vercel.app

- **Stack:** Next.js (App Router, static export), TypeScript, Tailwind CSS v4, Framer Motion
- **Liquid cursor:** `src/components/FluidCursor.tsx`, a Navier–Stokes fluid simulation in WebGL shaders, adapted from Pavel Dobryakov's MIT-licensed [WebGL-Fluid-Simulation](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation). Falls back to a static gradient on touch devices and with reduced motion.
- **Content:** everything lives in `src/data/profile.ts`.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in out/
```

## Deployment

Hosted on Vercel and connected to this repo: every push to `main` deploys to production automatically.
