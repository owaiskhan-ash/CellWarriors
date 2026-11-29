# Still — The Sun

A calm space documentary player. Series one, **The Sun**, is ten chapters on
how our star formed, how it makes light, and what becomes of it — each with its
own cinematic still, voiced narration, and follow-along script.

The interface is built on the Apple-Tahoe liquid-glass engine (real SVG-filter
refraction, not just `backdrop-filter`).

```
npm install
npm run dev     # http://localhost:5173
npm run build   # tsc + vite build
```

Android packaging: see [docs/ANDROID.md](docs/ANDROID.md) (`npm run cap:add:android`
once, then `npm run android:build`).

## Stack

- **Vite + React 18 + TypeScript**
- **Tailwind CSS v4** (`@tailwindcss/postcss`), shadcn-style CSS variables in
  `src/index.css`
- **shadcn structure**: `components.json`, `@/*` path alias, UI primitives in
  `src/components/ui`
- `class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-react`

## Layout

```
src/
  main.tsx / App.tsx          entry
  index.css                   Tailwind v4 + theme tokens + keyframes
  lib/utils.ts                cn() helper
  components/
    ui/
      apple-tahoe-liquid-glass-button.tsx   LiquidGlass / LiquidGlassButton
    still/
      StillPlayer.tsx         the sleep player (cards, mixer, timer)
public/
  night.jpg                   minimal night backdrop
  audio/                      meadow voice track + rain/waves/wind beds
tools/                        offline asset generators (numpy/scipy)
```

## Why `src/components/ui`

The `components.json` alias maps `ui` to `@/components/ui`. shadcn's CLI writes
primitives there and app code imports them through the alias, so keeping that
folder in place means any future `npx shadcn@latest add …` drops files exactly
where the imports expect them — no manual rewiring. Components composed from
those primitives live outside it (`components/still`) so generated UI never
collides with product code.

## Cards

Every card is a `LiquidGlass` surface with `material="clear"` — the pane is
almost pure refraction. Tuning used here:

- main player: `refraction={26} bezel={28} blur={1} saturation={1.35}`
- secondary cards: `refraction={18} bezel={22}`
- buttons: `refraction={7..20}`, `interactive` for spring press/glow

Chromium refracts; other engines fall back to frost automatically.
