# ScreenshotSticky-Glass

Ultra-premium glassmorphic marketing site and desktop app monorepo for **ScreenshotSticky**.

> Capture. Pin. Create. Share.

## Structure

```
apps/
  web/        Next.js 15 (App Router) marketing website
  desktop/    Tauri/Electron stub (desktop UI in a follow-up PR)
packages/     Reserved for shared packages
```

## Stack

- **pnpm** workspaces
- **apps/web** — Next.js 15, TypeScript, Tailwind CSS v4, Framer Motion
- Design system: ScreenshotSticky Glass (ethereal mesh gradient + multi-layer frosted glass)

## Quick start

```bash
pnpm install
pnpm dev                 # apps/web on http://localhost:3000
pnpm --filter web build  # production build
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

Mac download CTA points to the latest GitHub release zip for Apple Silicon.

## Design tokens

Defined in `apps/web/src/app/globals.css`:

- Gradient: `#A5C8FF` → `#D4C1FF` → `#FFD1B8` → `#C1F0E0`
- Ink: `#0F0F0F`
- Accents: soft blue `#5B8CFF`, soft purple `#9B7BFF`, mint, peach
- Glass utilities: `.glass`, `.glass-strong`, `.glass-tile`

Shared UI lives under `apps/web/src/components/` (Header, Footer, GlassCard, FloatingTile, Button, etc.).

## Desktop

See [`apps/desktop/README.md`](apps/desktop/README.md). Scaffold only in this PR.
