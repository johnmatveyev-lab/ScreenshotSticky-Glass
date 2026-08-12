# ScreenshotSticky-Glass

Ultra-premium glassmorphic marketing site and desktop app monorepo for **ScreenshotSticky**.

> Capture. Pin. Create. Share.

## Structure

```
apps/
  web/          Next.js 15 marketing website
  desktop/      Tauri 2 + React desktop app (capture, sticky tiles, studios)
packages/
  ui/           Shared glass design tokens (@screenshotsticky/ui)
```

## Stack

- **pnpm** workspaces
- **apps/web** — Next.js 15, TypeScript, Tailwind CSS v4, Framer Motion
- **apps/desktop** — Tauri 2 + Vite + React + Tailwind (UI preview via Vite; native shell on macOS/Windows)
- **packages/ui** — shared CSS tokens + glass utilities

## Quick start

```bash
pnpm install

# Marketing site
pnpm dev                      # http://localhost:3000
pnpm --filter web build

# Desktop UI (Vite preview — no native deps required)
pnpm desktop:dev              # http://localhost:1420
pnpm desktop:build

# Tests
pnpm test

# Native Tauri (requires local platform toolchain)
pnpm desktop:tauri:dev
pnpm desktop:tauri:build
```

## Website routes

| Route | Page |
|-------|------|
| `/` | Landing |
| `/features` | Features |
| `/download` | Download (macOS + Windows) |
| `/pricing` | Pricing + comparison |
| `/about` | About |
| `/docs` | Quick start |
| `/support` | Help / FAQ / contact |
| `/changelog` | Changelog |
| `/login` `/signup` `/account` | Local browser accounts |
| `/privacy` `/terms` | Legal |

Mac download CTAs serve the native Apple Silicon zip from this site:

`/downloads/ScreenshotSticky-macOS-arm64.zip` (v1.2.0 `ScreenshotSticky.app`)

## Desktop

The glass desktop app is a working capture/edit loop in the browser or Tauri webview:

1. **A** or Screenshot — pick a screen (or fall back to a file), drag a region, pin a sticky tile
2. **S** or Record — drag a region, record, press **S** again to stop
3. Import / drag-and-drop images and videos
4. Double-click a tile — Image Studio (pen, shapes, arrows, text, crop, filters, OCR, export PNG) or Video Studio (play, split, captions, export WebM)
5. Captures persist in IndexedDB

See [`apps/desktop/README.md`](apps/desktop/README.md) for Tauri notes.

| Query | Surface |
|-------|---------|
| `/?window=main` | Sticky panel + floating tiles |
| `/?window=image-studio` | Image Studio |
| `/?window=video-studio` | Video Studio |

## Deploy

### Vercel

1. Import this GitHub repo in the [Vercel dashboard](https://vercel.com/new/import).
2. Set **Root Directory** to `apps/web` (or leave the repo root and use the root `vercel.json` build command `pnpm --filter web build`).
3. Set `NEXT_PUBLIC_SITE_URL` to the production origin (for example `https://screenshotsticky-glass.vercel.app`).

GitHub Action `.github/workflows/vercel.yml` deploys on `main` when `VERCEL_TOKEN`, `VERCEL_ORG_ID`, and `VERCEL_PROJECT_ID` repo secrets are present.

### GitHub Pages

`.github/workflows/pages.yml` publishes a static export to

`https://johnmatveyev-lab.github.io/ScreenshotSticky-Glass/`

Enable **Settings → Pages → Build and deployment → GitHub Actions** once.

### macOS app

The installable Apple Silicon zip is committed at `apps/web/public/downloads/ScreenshotSticky-macOS-arm64.zip` and is also published on GitHub Releases.

`.github/workflows/release-macos.yml` builds the Tauri glass shell on `macos-latest` (unsigned `.dmg`). Native `tauri:dev` / `tauri:build` still need a local Mac for signed/notarized builds.

### Netlify

`netlify.toml` uses `@netlify/plugin-nextjs`. Set `NEXT_PUBLIC_SITE_URL` to the production origin.

## Design tokens

Canonical tokens: `packages/ui/src/tokens.css` + `glass.css`

- Gradient: `#A5C8FF` → `#D4C1FF` → `#FFD1B8` → `#C1F0E0`
- Ink: `#0F0F0F`
- Accents: soft blue `#5B8CFF`, soft purple `#9B7BFF`, mint, peach
- Glass utilities: `.glass`, `.glass-strong`, `.glass-tile`

## License

MIT
