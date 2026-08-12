# ScreenshotSticky Desktop

Tauri 2 + React/TypeScript + Tailwind desktop shell for ScreenshotSticky Glass.

## Stack choice

**Tauri 2** (not Electron).

- Reuses the same React + Tailwind glass system as `apps/web`
- Smaller native binaries for macOS + Windows
- Transparent / always-on-top window support for the sticky panel
- Shared tokens live in `@screenshotsticky/ui` (`packages/ui`)

This cloud environment cannot install WebKitGTK system packages, so **native `tauri dev` / `tauri build` must be run on a local macOS or Windows machine** (or a Linux box with Tauri Linux deps). The UI itself is a Vite React app and runs fully in the browser for development and screenshots:

```bash
pnpm --filter desktop dev
# http://localhost:1420
# Windows: ?window=main | image-studio | video-studio
```

## Scripts

| Script | Description |
|--------|-------------|
| `pnpm --filter desktop dev` | Vite UI preview (no native shell) |
| `pnpm --filter desktop build` | Typecheck + Vite production build |
| `pnpm --filter desktop preview` | Preview production UI bundle |
| `pnpm --filter desktop tauri:dev` | Native Tauri window + Vite |
| `pnpm --filter desktop tauri:build` | Bundle macOS `.dmg` / Windows `.msi` / etc. |

Root helpers:

```bash
pnpm desktop:dev
pnpm desktop:build
```

## Windows / routes

| Query | Surface |
|-------|---------|
| `/?window=main` | Sticky panel + desktop canvas + draggable tiles |
| `/?window=image-studio` | Image Studio (pen, shapes, crop, OCR, filters, AI caption) |
| `/?window=video-studio` | Video Studio (timeline, captions, overlays, export stub) |

Hotkeys on Main: **A** screenshot · **S** record (stub capture; opens studios).

In a real Tauri session, Screenshot / Record open separate `WebviewWindow`s. In Vite preview they navigate via query params.

## Native build notes

### macOS
- Xcode CLT
- `pnpm --filter desktop tauri:dev`
- Transparent + always-on-top main window enabled in `src-tauri/tauri.conf.json`
- Vibrancy can be added via Tauri window effects on Apple platforms

### Windows
- Visual Studio Build Tools (C++), WebView2
- `pnpm --filter desktop tauri:build`
- Acrylic/Mica can be layered later; CSS glass matches mockups today

### Linux (dev only)
Install Tauri system deps (`webkit2gtk`, `libgtk-3-dev`, etc.) then `tauri:dev`.

## Capture / export stubs

OS-level screen capture, microphone voiceover encode, and file export are stubbed with UI feedback. Wire native plugins next.

## Design tokens

Imported from `@screenshotsticky/ui/glass.css` — same ethereal gradient, frosted glass, 1.5px borders, `#5B8CFF` / `#9B7BFF` accents as the marketing site.
