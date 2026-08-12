# ScreenshotSticky-Glass

Ultra-premium glassmorphic marketing site and desktop app monorepo for **ScreenshotSticky**.

> Capture. Pin. Create. Share.

## Structure

```
apps/
  web/          Next.js 15 marketing website
  desktop/      Tauri 2 + React desktop UI (sticky panel, studios)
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
| `/login` | Login |
| `/signup` | Signup |

## Desktop windows

| Query | Surface |
|-------|---------|
| `/?window=main` | Sticky panel + floating tiles |
| `/?window=image-studio` | Image Studio |
| `/?window=video-studio` | Video Studio |

See [`apps/desktop/README.md`](apps/desktop/README.md) for Tauri notes.

## Design tokens

Canonical tokens: `packages/ui/src/tokens.css` + `glass.css`

- Gradient: `#A5C8FF` → `#D4C1FF` → `#FFD1B8` → `#C1F0E0`
- Ink: `#0F0F0F`
- Accents: soft blue `#5B8CFF`, soft purple `#9B7BFF`, mint, peach
- Glass utilities: `.glass`, `.glass-strong`, `.glass-tile`
