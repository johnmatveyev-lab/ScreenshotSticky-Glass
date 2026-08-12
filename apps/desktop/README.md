# ScreenshotSticky Desktop

Tauri 2 + React/TypeScript + Tailwind desktop app for ScreenshotSticky Glass.

## Stack choice

**Tauri 2** (not Electron).

- Reuses the same React + Tailwind glass system as `apps/web`
- Smaller native binaries for macOS + Windows
- Transparent / always-on-top window support for the sticky panel
- Shared tokens live in `@screenshotsticky/ui` (`packages/ui`)

This cloud environment cannot install WebKitGTK system packages, so **native `tauri dev` / `tauri build` must be run on a local macOS or Windows machine** (or a Linux box with Tauri Linux deps). The UI itself is a Vite React app and runs fully in the browser:

```bash
pnpm --filter desktop dev
# http://localhost:1420
# Windows: ?window=main | image-studio | video-studio
```

## What works in the UI

- Region screenshot (display media or image file) → sticky tile
- Region recording (display media or video file) → sticky tile
- Drag-and-drop import
- IndexedDB persistence
- Image Studio: pen, rectangle, arrow, text, crop, filters, OCR extract, undo, PNG export
- Video Studio: playback, split clips, captions overlay, WebM export
- Hotkeys: **A** screenshot · **S** record (stop)

Native OS vibrancy/acrylic can still be layered on later; CSS glass matches the mockups today.

## Scripts

| Script | Description |
|--------|-------------|
| `pnpm --filter desktop dev` | Vite UI preview (no native shell) |
| `pnpm --filter desktop build` | Typecheck + Vite production build |
| `pnpm --filter desktop test` | Unit tests |
| `pnpm --filter desktop preview` | Preview production UI bundle |
| `pnpm --filter desktop tauri:dev` | Native Tauri window + Vite |
| `pnpm --filter desktop tauri:build` | Bundle macOS `.dmg` / Windows `.msi` / etc. |

CI (`.github/workflows/release-macos.yml`) builds an unsigned Apple Silicon `.dmg` on `macos-latest`. The installable native zip shipped on the website is `apps/web/public/downloads/ScreenshotSticky-macOS-arm64.zip`.

## Native build notes

### macOS
- Xcode CLT
- `pnpm --filter desktop tauri:dev`
- Transparent + always-on-top main window enabled in `src-tauri/tauri.conf.json`

### Windows
- Visual Studio Build Tools (C++), WebView2
- `pnpm --filter desktop tauri:build`

### Linux (dev only)
Install Tauri system deps (`webkit2gtk`, `libgtk-3-dev`, etc.) then `tauri:dev`.

## Design tokens

Imported from `@screenshotsticky/ui/glass.css` — same ethereal gradient, frosted glass, 1.5px borders, `#5B8CFF` / `#9B7BFF` accents as the marketing site.
