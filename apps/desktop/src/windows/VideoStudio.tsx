import { useEffect, useMemo, useRef, useState } from "react";
import {
  Flower2,
  Magnet,
  Mic,
  Pause,
  PenTool,
  Play,
  Scissors,
  SkipBack,
  SkipForward,
  Sparkles,
  Sun,
  ZoomIn,
} from "lucide-react";
import { motion } from "framer-motion";
import { FloatingStickyTile, type StickyTileModel } from "@/components/FloatingStickyTile";
import { WindowSwitcher } from "@/components/WindowSwitcher";
import { downloadBlob } from "@/lib/download";
import { createId } from "@/lib/id";
import { exportClips, splitClipAt, type VideoClip } from "@/lib/video-export";
import { getCaptureIdFromUrl } from "@/lib/windows";
import { useCaptures } from "@/store/CaptureContext";

const decorTiles: StickyTileModel[] = [
  {
    id: "v1",
    x: 28,
    y: 40,
    tint: "lavender",
    rotate: -10,
    kind: "decor",
    icon: <Sun size={20} className="text-[#7B6BB8]" />,
  },
  {
    id: "v2",
    x: 40,
    y: 560,
    tint: "purple",
    rotate: 8,
    kind: "decor",
    icon: <Flower2 size={20} className="text-[#8B6AD8]" />,
  },
  {
    id: "v3",
    x: 1200,
    y: 56,
    tint: "neutral",
    rotate: 12,
    kind: "decor",
    icon: <PenTool size={18} className="text-ink-muted" />,
  },
  {
    id: "v4",
    x: 1210,
    y: 280,
    tint: "peach",
    rotate: -6,
    kind: "decor",
    icon: <Sun size={20} className="text-[#C4845A]" />,
  },
  {
    id: "v5",
    x: 1170,
    y: 540,
    tint: "mint",
    rotate: 10,
    kind: "decor",
    icon: <Sparkles size={20} className="text-[#3FA88A]" />,
  },
];

function formatTime(seconds: number): string {
  const clamped = Math.max(0, seconds);
  const m = Math.floor(clamped / 60);
  const s = Math.floor(clamped % 60);
  const f = Math.floor((clamped % 1) * 24);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}:${String(f).padStart(2, "0")}`;
}

export function VideoStudio() {
  const { captures, urls, latest, updateCapture } = useCaptures();
  const [activeId, setActiveId] = useState<string | null>(getCaptureIdFromUrl());
  const [tiles, setTiles] = useState(decorTiles);
  const [playing, setPlaying] = useState(false);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [caption, setCaption] = useState(
    "ScreenshotSticky Studio — frosted tiles that stay in reach.",
  );
  const [overlays, setOverlays] = useState("Lower third\nSparkle burst\nCursor highlight");
  const [status, setStatus] = useState("Ready to edit");
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [clips, setClips] = useState<VideoClip[]>([]);
  const videoRef = useRef<HTMLVideoElement>(null);
  const micRef = useRef<MediaStream | null>(null);

  const videos = captures.filter((item) => item.kind === "video");
  const current = videos.find((item) => item.id === activeId) ?? latest("video") ?? videos[0];
  const src = current ? urls[current.id]?.blobUrl : undefined;

  useEffect(() => {
    if (current?.caption) setCaption(current.caption);
  }, [current?.id, current?.caption]);

  const playheadPct = duration > 0 ? (currentTime / duration) * 100 : 0;

  const tracks = useMemo(
    () => [
      { id: "audio", name: "Audio", color: "#5B8CFF" },
      { id: "fx", name: "Overlays", color: "#9B7BFF" },
      { id: "voice", name: "Voiceover", color: "#E879B8" },
      { id: "media", name: "Media", color: "#5B8CFF" },
      { id: "bg", name: "Captions", color: "#4DB68A" },
    ],
    [],
  );

  return (
    <div className="mesh-gradient relative h-full w-full overflow-hidden">
      {tiles.map((tile) => (
        <FloatingStickyTile
          key={tile.id}
          tile={tile}
          onMove={(id, x, y) =>
            setTiles((prev) => prev.map((item) => (item.id === id ? { ...item, x, y } : item)))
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
                onClick={() => setCaptionsOn((value) => !value)}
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
              onClick={() => {
                if (!src || !current) {
                  setStatus("Record or import a clip first");
                  return;
                }
                setStatus("Exporting…");
                void (async () => {
                  const blob = await exportClips({
                    src,
                    clips: clips.length > 0 ? clips : [{ id: "full", start: 0, end: duration || 1 }],
                    caption,
                    captionsOn,
                  });
                  downloadBlob(blob, `screenshotsticky-${current.id.slice(0, 8)}.webm`);
                  await updateCapture(current.id, { caption });
                  setStatus("Exported WebM");
                })();
              }}
            >
              Export
            </button>
          </div>
        </header>

        <div className="grid h-[calc(100%-48px)] grid-rows-[1fr_260px]">
          <div className="grid grid-cols-[1fr_260px] gap-3 p-3">
            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-black">
              {src ? (
                <video
                  ref={videoRef}
                  src={src}
                  className="h-full w-full object-contain"
                  onLoadedMetadata={(event) => {
                    const next = event.currentTarget.duration || 0;
                    setDuration(next);
                    setClips([{ id: createId(), start: 0, end: next }]);
                  }}
                  onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
                  onPlay={() => setPlaying(true)}
                  onPause={() => setPlaying(false)}
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-white/50">
                  Press S to record, or import a video from Main
                </div>
              )}
              {captionsOn && (
                <div className="pointer-events-none absolute left-1/2 top-1/2 w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25 bg-white/15 px-4 py-2 text-center text-sm font-semibold backdrop-blur-xl">
                  {caption || "ScreenshotSticky Studio"}
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 border-t border-white/10 bg-black/45 px-3 py-2 backdrop-blur-md">
                <button
                  type="button"
                  className="rounded-md p-1 hover:bg-white/10"
                  aria-label="Skip back"
                  onClick={() => {
                    const video = videoRef.current;
                    if (!video) return;
                    video.currentTime = Math.max(0, video.currentTime - 2);
                  }}
                >
                  <SkipBack size={14} />
                </button>
                <button
                  type="button"
                  className="rounded-md p-1 hover:bg-white/10"
                  aria-label={playing ? "Pause" : "Play"}
                  onClick={() => {
                    const video = videoRef.current;
                    if (!video) return;
                    if (video.paused) void video.play();
                    else video.pause();
                  }}
                >
                  {playing ? <Pause size={14} /> : <Play size={14} />}
                </button>
                <button
                  type="button"
                  className="rounded-md p-1 hover:bg-white/10"
                  aria-label="Skip forward"
                  onClick={() => {
                    const video = videoRef.current;
                    if (!video) return;
                    video.currentTime = Math.min(duration, video.currentTime + 2);
                  }}
                >
                  <SkipForward size={14} />
                </button>
                <button
                  type="button"
                  className="rounded-md p-1 hover:bg-white/10"
                  aria-label="Split clip"
                  onClick={() => {
                    setClips((prev) => splitClipAt(prev, currentTime, createId));
                    setStatus(`Split at ${formatTime(currentTime)}`);
                  }}
                >
                  <Scissors size={14} />
                </button>
                <div className="ml-auto flex items-center gap-2 text-white/70">
                  <button
                    type="button"
                    className="rounded-md p-1 hover:bg-white/10"
                    aria-label="Toggle microphone"
                    onClick={() => {
                      void (async () => {
                        if (micRef.current) {
                          micRef.current.getTracks().forEach((track) => track.stop());
                          micRef.current = null;
                          setStatus("Mic off");
                          return;
                        }
                        try {
                          micRef.current = await navigator.mediaDevices.getUserMedia({
                            audio: true,
                          });
                          setStatus("Mic armed — included on next export if the browser mixes it");
                        } catch {
                          setStatus("Mic permission denied");
                        }
                      })();
                    }}
                  >
                    <Mic size={14} />
                  </button>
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
                  onChange={(event) => setCaption(event.target.value)}
                />
              </section>
              <section className="rounded-xl border border-white/10 bg-white/5 p-3">
                <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-white/60">
                  Overlays
                </h2>
                <textarea
                  className="min-h-[70px] w-full resize-none rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none focus:border-[#9B7BFF]/60"
                  value={overlays}
                  onChange={(event) => setOverlays(event.target.value)}
                />
              </section>
              {videos.length > 1 && (
                <section className="rounded-xl border border-white/10 bg-white/5 p-2">
                  <h2 className="mb-1 px-1 text-xs font-semibold uppercase tracking-wide text-white/60">
                    Clips
                  </h2>
                  {videos.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="block w-full truncate rounded px-2 py-1 text-left text-xs text-white/80 hover:bg-white/10"
                      onClick={() => setActiveId(item.id)}
                    >
                      {item.caption || item.id.slice(0, 8)}
                    </button>
                  ))}
                </section>
              )}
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
                <span>{formatTime(currentTime)}</span>
              </div>
              <span>Multi-clip timeline · {clips.length} clip{clips.length === 1 ? "" : "s"}</span>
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
                <div className="mb-1 flex justify-between px-1 text-[10px] text-white/35">
                  {Array.from({ length: 8 }).map((_, index) => (
                    <span key={index}>
                      {formatTime(((duration || 8) / 7) * index)}
                    </span>
                  ))}
                </div>
                {tracks.map((track) => (
                  <div key={track.id} className="mb-1 flex h-9 items-center">
                    {track.id === "media" ? (
                      <div className="relative h-7 w-full">
                        {clips.map((clip) => {
                          const left = duration ? (clip.start / duration) * 100 : 0;
                          const width = duration
                            ? ((clip.end - clip.start) / duration) * 100
                            : 100;
                          return (
                            <div
                              key={clip.id}
                              className="absolute top-0 h-7 rounded-md border border-white/10"
                              style={{
                                left: `${left}%`,
                                width: `${Math.max(width, 2)}%`,
                                background: `linear-gradient(90deg, ${track.color}aa, ${track.color}66)`,
                              }}
                            />
                          );
                        })}
                      </div>
                    ) : (
                      <div
                        className="relative h-7 rounded-md border border-white/10"
                        style={{
                          width: track.id === "bg" && captionsOn ? "100%" : "64%",
                          background: `linear-gradient(90deg, ${track.color}aa, ${track.color}66)`,
                        }}
                      />
                    )}
                  </div>
                ))}

                <div
                  className="pointer-events-none absolute bottom-2 top-7 w-px bg-white"
                  style={{ left: `${Math.min(96, Math.max(4, playheadPct))}%` }}
                >
                  <div className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-white" />
                </div>

                <input
                  type="range"
                  min={0}
                  max={Math.max(duration, 0.1)}
                  step={0.01}
                  value={currentTime}
                  onChange={(event) => {
                    const next = Number(event.target.value);
                    setCurrentTime(next);
                    const video = videoRef.current;
                    if (video) video.currentTime = next;
                  }}
                  className="absolute inset-x-2 bottom-1 opacity-0"
                  aria-label="Scrub timeline"
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
      <WindowSwitcher />
    </div>
  );
}
