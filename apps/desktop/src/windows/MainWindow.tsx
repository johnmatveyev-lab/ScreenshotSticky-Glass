import { useCallback, useEffect, useState } from "react";
import {
  Flower2,
  Mountain,
  PenTool,
  Sparkles,
  Sun,
} from "lucide-react";
import { FloatingStickyTile, type StickyTileModel } from "@/components/FloatingStickyTile";
import { StickyPanel } from "@/components/StickyPanel";
import { openStudioWindow } from "@/lib/windows";

const initialTiles: StickyTileModel[] = [
  {
    id: "landscape",
    x: 340,
    y: 70,
    tint: "lavender",
    rotate: -10,
    icon: <Mountain size={22} className="text-[#7B6BB8]" />,
  },
  {
    id: "flower",
    x: 980,
    y: 90,
    tint: "purple",
    rotate: 12,
    icon: <Flower2 size={22} className="text-[#8B6AD8]" />,
  },
  {
    id: "pen",
    x: 1120,
    y: 260,
    tint: "neutral",
    rotate: 8,
    icon: <PenTool size={20} className="text-ink-muted" />,
  },
  {
    id: "sun",
    x: 1000,
    y: 480,
    tint: "peach",
    rotate: -6,
    icon: <Sun size={22} className="text-[#C4845A]" />,
  },
  {
    id: "sparkles",
    x: 360,
    y: 560,
    tint: "mint",
    rotate: 10,
    icon: <Sparkles size={22} className="text-[#3FA88A]" />,
  },
];

function DesktopChrome() {
  return (
    <>
      <div className="glass absolute left-[340px] top-[120px] z-0 h-[380px] w-[420px] overflow-hidden rounded-[18px] opacity-80">
        <div className="flex h-full">
          <div className="w-28 border-r border-black/10 bg-white/25 p-3 text-[11px] text-ink-muted">
            <div className="mb-3 font-semibold text-ink">Library</div>
            <div className="space-y-2">
              <div>Screenshots</div>
              <div>Stacks</div>
              <div>Activity</div>
              <div>Studios</div>
            </div>
          </div>
          <div className="flex-1 p-4">
            <div className="mb-3 text-xs font-semibold text-ink">Recent captures</div>
            <div className="space-y-2">
              {["Cliff sunrise", "Figma frame", "Slack thread"].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl bg-white/35 px-3 py-2 text-xs text-ink-soft"
                >
                  <div
                    className="h-8 w-12 rounded-md"
                    style={{
                      background:
                        "linear-gradient(135deg, #5B8CFF 0%, #FFD1B8 55%, #C1F0E0 100%)",
                    }}
                  />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="glass absolute right-[80px] top-[160px] z-0 h-[300px] w-[360px] overflow-hidden rounded-[18px] opacity-75">
        <div className="border-b border-black/10 px-4 py-2 text-xs font-semibold text-ink">
          ScreenshotSticky
        </div>
        <div className="flex h-[calc(100%-36px)] items-center justify-center text-sm text-ink-muted">
          Canvas
        </div>
      </div>
    </>
  );
}

function WindowSwitcher() {
  const links = [
    { id: "main", label: "Main", href: "/?window=main" },
    { id: "image", label: "Image Studio", href: "/?window=image-studio" },
    { id: "video", label: "Video Studio", href: "/?window=video-studio" },
  ] as const;

  return (
    <nav className="glass absolute bottom-5 right-5 z-40 inline-flex w-auto items-center gap-0.5 rounded-full p-1 text-[11px] font-medium shadow-[0_8px_24px_rgba(40,50,90,0.12)]">
      {links.map((link) => (
        <a
          key={link.id}
          href={link.href}
          className="rounded-full px-3 py-1.5 text-ink-soft transition-colors hover:bg-black/5 hover:text-ink"
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}

export function MainWindow() {
  const [tiles, setTiles] = useState(initialTiles);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 1600);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      const key = event.key.toLowerCase();
      if (key === "a") {
        event.preventDefault();
        showToast("Region screenshot — drag to capture (stub)");
        void openStudioWindow("image-studio");
      }
      if (key === "s") {
        event.preventDefault();
        showToast("Region record — drag to capture (stub)");
        void openStudioWindow("video-studio");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showToast]);

  return (
    <div className="mesh-gradient relative h-full w-full overflow-hidden">
      <DesktopChrome />
      <StickyPanel
        onScreenshot={() => showToast("Screenshot capture started (stub)")}
        onRecord={() => showToast("Recording started (stub)")}
      />

      {tiles.map((tile) => (
        <FloatingStickyTile
          key={tile.id}
          tile={tile}
          onMove={(id, x, y) => {
            setTiles((prev) =>
              prev.map((t) => (t.id === id ? { ...t, x, y } : t)),
            );
          }}
          onOpen={() => void openStudioWindow("image-studio")}
        />
      ))}

      {toast && (
        <div className="glass-strong absolute bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full px-4 py-2 text-xs font-medium text-ink">
          {toast}
        </div>
      )}

      <WindowSwitcher />
    </div>
  );
}
