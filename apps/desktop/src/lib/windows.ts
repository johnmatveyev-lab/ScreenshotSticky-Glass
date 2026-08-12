export type AppWindow = "main" | "image-studio" | "video-studio";

const WINDOW_IDS: AppWindow[] = ["main", "image-studio", "video-studio"];

function isAppWindow(value: string | null): value is AppWindow {
  return value !== null && (WINDOW_IDS as string[]).includes(value);
}

export function getActiveWindow(): AppWindow {
  const params = new URLSearchParams(window.location.search);
  const fromQuery = params.get("window");
  if (isAppWindow(fromQuery)) return fromQuery;

  const hash = window.location.hash.replace(/^#\/?/, "");
  if (isAppWindow(hash)) return hash;

  return "main";
}

export function setActiveWindow(next: AppWindow) {
  const url = new URL(window.location.href);
  url.searchParams.set("window", next);
  window.history.pushState({}, "", url);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

export async function openStudioWindow(next: Exclude<AppWindow, "main">) {
  try {
    const { WebviewWindow } = await import("@tauri-apps/api/webviewWindow");
    const label = next;
    const existing = await WebviewWindow.getByLabel(label);
    if (existing) {
      await existing.setFocus();
      return;
    }
    const win = new WebviewWindow(label, {
      url: `/?window=${next}`,
      title: next === "image-studio" ? "Image Studio" : "Video Studio",
      width: next === "image-studio" ? 1100 : 1280,
      height: next === "image-studio" ? 720 : 820,
      resizable: true,
      decorations: true,
      transparent: false,
    });
    win.once("tauri://error", (event) => {
      console.warn("Failed to open studio window", event);
      setActiveWindow(next);
    });
  } catch {
    // Browser / Vite preview fallback
    setActiveWindow(next);
  }
}
