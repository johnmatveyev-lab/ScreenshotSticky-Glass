import { useState } from "react";
import {
  Flower2,
  Magnet,
  Mic,
  Pause,
  PenTool,
  Play,
  SkipBack,
  SkipForward,
  Sparkles,
  Star,
  Sun,
  ZoomIn,
} from "lucide-react";
import { motion } from "framer-motion";
import { FloatingStickyTile, type StickyTileModel } from "@/components/FloatingStickyTile";
import { COAST_GRADIENT } from "@/lib/coast";

const decorTiles: StickyTileModel[] = [
  {
    id: "v1",
    x: 28,
    y: 40,
    tint: "lavender",
    rotate: -10,
    icon: <Sun size={20} className="text-[#7B6BB8]" />,
  },
  {
    id: "v2",
    x: 40,
    y: 560,
    tint: "purple",
    rotate: 8,
    icon: <Flower2 size={20} className="text-[#8B6AD8]" />,
  },
  {
    id: "v3",
    x: 1200,
    y: 56,
    tint: "neutral",
    rotate: 12,
    icon: <PenTool size={18} className="text-ink-muted" />,
  },
  {
    id: "v4",
    x: 1210,
    y: 280,
    tint: "peach",
    rotate: -6,
    icon: <Sun size={20} className="text-[#C4845A]" />,
  },
  {
    id: "v5",
    x: 1170,
    y: 540,
    tint: "mint",
    rotate: 10,
    icon: <Sparkles size={20} className="text-[#3FA88A]" />,
  },
];

const tracks = [
  { id: "audio", name: "Piyrmora", color: "#5B8CFF", width: "82%" },
  { id: "fx", name: "Toyykla-1", color: "#9B7BFF", width: "48%" },
  { id: "voice", name: "Kpusmcy", color: "#E879B8", width: "64%" },
  { id: "media", name: "Dyaycik+", color: "#5B8CFF", width: "90%" },
  { id: "bg", name: "Backdrop", color: "#4DB68A", width: "100%" },
];

export function VideoStudio() {
  const [tiles, setTiles] = useState(decorTiles);
  const [playing, setPlaying] = useState(false);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [caption, setCaption] = useState(
    "ScreenshotSticky Studio — frosted tiles that stay in reach.",
  );
  const [overlays, setOverlays] = useState("Lower third\nSparkle burst\nCursor highlight");
  const [status, setStatus] = useState("Ready to edit");
  const [playhead, setPlayhead] = useState(38);

  return (
    <div className="mesh-gradient relative h-full w-full overflow-hidden">
      {tiles.map((tile) => (
        <FloatingStickyTile
          key={tile.id}
          tile={tile}
          onMove={(id, x, y) =>
            setTiles((prev) => prev.map((t) => (t.id === id ? { ...t, x, y } : t)))
          }
        />
      ))}

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute inset-6 overflow-hidden rounded-[22px] border border-black/40 bg-[#121214] text-white shadow-[0_30px_80px_rgba(0,0,0,0.35)]"
      >
        <header className="flex items-center gap-3 border-b border-white/10 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
            <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
            <span className="h-3 w-3 rounded-full bg-[#28C840]" />
          </div>
          <div className="text-sm font-medium text-white/90">ScreenshotSticky</div>
          <div className="ml-auto flex items-center gap-3">
            <label className="flex items-center gap-2 text-xs text-white/70">
              Captions:
              <button
                type="button"
                onClick={() => setCaptionsOn((v) => !v)}
                className={[
                  "relative h-5 w-9 rounded-full transition-colors",
                  captionsOn ? "bg-[#5B8CFF]" : "bg-white/20",
                ].join(" ")}
                aria-pressed={captionsOn}
              >
                <span
                  className={[
                    "absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all",
                    captionsOn ? "left-4" : "left-0.5",
                  ].join(" ")}
                />
              </button>
            </label>
            <button
              type="button"
              className="rounded-lg bg-[#5B8CFF] px-3.5 py-1.5 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(91,140,255,0.35)]"
              onClick={() => setStatus("Export queued (stub)")}
            >
              Export
            </button>
          </div>
        </header>

        <div className="grid h-[calc(100%-48px)] grid-rows-[1fr_260px]">
          <div className="grid grid-cols-[1fr_260px] gap-3 p-3">
            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-black">
              <div className="absolute inset-0" style={{ background: COAST_GRADIENT }} />
              {captionsOn && (
                <div className="absolute left-1/2 top-1/2 w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25 bg-white/15 px-4 py-2 text-center text-sm font-semibold backdrop-blur-xl">
                  ScreenshotSticky Studio
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 border-t border-white/10 bg-black/45 px-3 py-2 backdrop-blur-md">
                <button type="button" className="rounded-md p-1 hover:bg-white/10" aria-label="Skip back">
                  <SkipBack size={14} />
                </button>
                <button
                  type="button"
                  className="rounded-md p-1 hover:bg-white/10"
                  aria-label={playing ? "Pause" : "Play"}
                  onClick={() => setPlaying((v) => !v)}
                >
                  {playing ? <Pause size={14} /> : <Play size={14} />}
                </button>
                <button type="button" className="rounded-md p-1 hover:bg-white/10" aria-label="Skip forward">
                  <SkipForward size={14} />
                </button>
                <div className="ml-auto flex items-center gap-2 text-white/70">
                  <Mic size={14} />
                  <span className="text-[11px]">{status}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <section className="rounded-xl border border-white/10 bg-white/5 p-3">
                <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-white/60">
                  AI Captions
                </h2>
                <textarea
                  className="min-h-[90px] w-full resize-none rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none focus:border-[#5B8CFF]/60"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                />
              </section>
              <section className="rounded-xl border border-white/10 bg-white/5 p-3">
                <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-white/60">
                  Overlays
                </h2>
                <textarea
                  className="min-h-[90px] w-full resize-none rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none focus:border-[#9B7BFF]/60"
                  value={overlays}
                  onChange={(e) => setOverlays(e.target.value)}
                />
              </section>
              <a
                href="/?window=main"
                className="mt-auto rounded-full border border-white/15 px-3 py-2 text-center text-xs font-semibold text-white/80 hover:bg-white/5"
              >
                Back to desktop
              </a>
            </div>
          </div>

          <div className="border-t border-white/10 bg-[#0E0E10]">
            <div className="flex items-center justify-between border-b border-white/10 px-3 py-1.5 text-[11px] text-white/50">
              <div className="flex items-center gap-2">
                <Magnet size={12} />
                <ZoomIn size={12} />
                <span>00:00:12:08</span>
              </div>
              <span>Multi-clip timeline</span>
            </div>
            <div className="grid h-[calc(100%-30px)] grid-cols-[160px_1fr]">
              <div className="border-r border-white/10 p-2 text-xs text-white/70">
                {tracks.map((track) => (
                  <div
                    key={track.id}
                    className="mb-1 flex h-9 items-center justify-between rounded-md px-2 hover:bg-white/5"
                  >
                    <span>{track.name}</span>
                    <span className="text-white/30">···</span>
                  </div>
                ))}
              </div>
              <div className="relative overflow-hidden p-2">
                <div className="mb-1 flex gap-6 px-1 text-[10px] text-white/35">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <span key={i}>{i}s</span>
                  ))}
                </div>
                {tracks.map((track) => (
                  <div key={track.id} className="mb-1 flex h-9 items-center">
                    <div
                      className="relative h-7 rounded-md border border-white/10"
                      style={{
                        width: track.width,
                        background: `linear-gradient(90deg, ${track.color}aa, ${track.color}66)`,
                      }}
                    >
                      <div className="absolute inset-x-2 top-1/2 h-3 -translate-y-1/2 opacity-70">
                        <svg viewBox="0 0 200 20" className="h-full w-full" preserveAspectRatio="none">
                          <polyline
                            fill="none"
                            stroke="rgba(255,255,255,0.75)"
                            strokeWidth="1.2"
                            points="0,10 10,6 20,14 30,4 40,12 50,8 60,15 70,5 80,11 90,7 100,13 110,6 120,14 130,9 140,12 150,5 160,11 170,8 180,14 190,7 200,10"
                          />
                        </svg>
                      </div>
                      {track.id === "media" && (
                        <Star size={12} className="absolute left-2 top-1 text-white/90" />
                      )}
                    </div>
                  </div>
                ))}

                <div
                  className="pointer-events-none absolute bottom-2 top-7 w-px bg-white"
                  style={{ left: `${playhead}%` }}
                >
                  <div className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-white" />
                </div>

                <input
                  type="range"
                  min={5}
                  max={90}
                  value={playhead}
                  onChange={(e) => setPlayhead(Number(e.target.value))}
                  className="absolute inset-x-2 bottom-1 opacity-0"
                  aria-label="Scrub timeline"
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
