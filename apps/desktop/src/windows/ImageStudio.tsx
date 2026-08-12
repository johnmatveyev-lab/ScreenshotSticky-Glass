import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Crop,
  Diamond,
  Flower2,
  Image as ImageIcon,
  Move,
  PenTool,
  ScanText,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Type,
  Wand2,
} from "lucide-react";
import { motion } from "framer-motion";
import { FloatingStickyTile, type StickyTileModel } from "@/components/FloatingStickyTile";
import { ImageCanvas, exportAnnotatedImage, type StudioTool } from "@/components/ImageCanvas";
import { WindowSwitcher } from "@/components/WindowSwitcher";
import { ANNOTATION_COLORS, type Annotation } from "@/lib/annotations";
import { autoEnhance, defaultFilters, suggestCaption, type FilterState } from "@/lib/filters";
import { downloadBlob } from "@/lib/download";
import { detectText } from "@/lib/media";
import { isUsableRect, type Rect } from "@/lib/geometry";
import { getCaptureIdFromUrl } from "@/lib/windows";
import { useCaptures } from "@/store/CaptureContext";

type ToolId =
  | "pen"
  | "shape"
  | "object"
  | "move"
  | "text"
  | "crop"
  | "adjust"
  | "gallery"
  | "ai"
  | "arrow"
  | "ocr";

const tools: { id: ToolId; icon: typeof PenTool; label: string }[] = [
  { id: "pen", icon: PenTool, label: "Pen" },
  { id: "shape", icon: Diamond, label: "Shape" },
  { id: "object", icon: Sparkles, label: "3D" },
  { id: "move", icon: Move, label: "Move" },
  { id: "text", icon: Type, label: "Text" },
  { id: "crop", icon: Crop, label: "Crop" },
  { id: "adjust", icon: SlidersHorizontal, label: "Filters" },
  { id: "gallery", icon: ImageIcon, label: "Gallery" },
  { id: "ai", icon: Wand2, label: "AI" },
  { id: "arrow", icon: ArrowUpRight, label: "Arrow" },
  { id: "ocr", icon: ScanText, label: "OCR" },
];

const decorTiles: StickyTileModel[] = [
  {
    id: "t1",
    x: 36,
    y: 48,
    tint: "lavender",
    rotate: -12,
    kind: "decor",
    icon: <Sun size={20} className="text-[#7B6BB8]" />,
  },
  {
    id: "t2",
    x: 48,
    y: 520,
    tint: "purple",
    rotate: 8,
    kind: "decor",
    icon: <Flower2 size={20} className="text-[#8B6AD8]" />,
  },
  {
    id: "t3",
    x: 1180,
    y: 64,
    tint: "neutral",
    rotate: 10,
    kind: "decor",
    icon: <PenTool size={18} className="text-ink-muted" />,
  },
  {
    id: "t4",
    x: 1200,
    y: 260,
    tint: "peach",
    rotate: -8,
    kind: "decor",
    icon: <Sun size={20} className="text-[#C4845A]" />,
  },
  {
    id: "t5",
    x: 1160,
    y: 520,
    tint: "mint",
    rotate: 12,
    kind: "decor",
    icon: <Sparkles size={20} className="text-[#3FA88A]" />,
  },
];

function toolToCanvas(tool: ToolId): StudioTool {
  switch (tool) {
    case "pen":
      return "pen";
    case "shape":
      return "rect";
    case "arrow":
      return "arrow";
    case "text":
    case "ocr":
      return "text";
    case "crop":
      return "crop";
    case "move":
    case "object":
    case "adjust":
    case "gallery":
    case "ai":
      return "move";
    default: {
      const _exhaustive: never = tool;
      return _exhaustive;
    }
  }
}

export function ImageStudio() {
  const { captures, urls, latest, updateCapture } = useCaptures();
  const [activeId, setActiveId] = useState<string | null>(getCaptureIdFromUrl());
  const [active, setActive] = useState<ToolId>("pen");
  const [tiles, setTiles] = useState(decorTiles);
  const [caption, setCaption] = useState("");
  const [ocrText, setOcrText] = useState("Select OCR, then drag a region on the image.");
  const [status, setStatus] = useState("Pen ready");
  const [color, setColor] = useState<string>(ANNOTATION_COLORS[0]);
  const [filters, setFilters] = useState<FilterState>(defaultFilters());
  const [annotations, setAnnotations] = useState<Annotation[]>([]);
  const [cropRect, setCropRect] = useState<Rect | null>(null);
  const [, setHistory] = useState<Annotation[][]>([[]]);

  const images = captures.filter((item) => item.kind === "image");
  const current = images.find((item) => item.id === activeId) ?? latest("image") ?? images[0];
  const imageUrl = current ? urls[current.id]?.blobUrl : undefined;

  useEffect(() => {
    if (current) {
      setCaption(current.caption);
    }
  }, [current?.id, current?.caption]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "z") {
        event.preventDefault();
        setHistory((prev) => {
          if (prev.length < 2) return prev;
          const next = prev.slice(0, -1);
          const last = next[next.length - 1] ?? [];
          setAnnotations(last);
          return next;
        });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const pushAnnotations = (next: Annotation[]) => {
    setAnnotations(next);
    setHistory((prev) => [...prev, next]);
  };

  const activeLabel = useMemo(
    () => tools.find((tool) => tool.id === active)?.label ?? "Tool",
    [active],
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
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-strong absolute inset-8 overflow-hidden rounded-[28px]"
      >
        <div className="flex items-center gap-1 border-b border-black/10 px-3 py-2">
          {tools.map((tool) => {
            const Icon = tool.icon;
            const isActive = active === tool.id;
            return (
              <button
                key={tool.id}
                type="button"
                title={tool.label}
                onClick={() => {
                  setActive(tool.id);
                  if (tool.id === "ai" && current) {
                    const nextFilters = autoEnhance(filters);
                    setFilters(nextFilters);
                    const nextCaption = suggestCaption(current);
                    setCaption(nextCaption);
                    setStatus("AI enhance + caption applied");
                    void updateCapture(current.id, { caption: nextCaption });
                  } else if (tool.id === "ocr") {
                    setStatus("OCR — drag a region, then Extract");
                  } else if (tool.id === "crop") {
                    setStatus("Crop — drag a rectangle, then Apply crop");
                  } else if (tool.id === "gallery") {
                    setStatus("Gallery — pick a capture from the list");
                  } else if (tool.id === "object") {
                    setStatus("3D object tools land with Pro native capture");
                  } else {
                    setStatus(`${tool.label} selected`);
                  }
                }}
                className={[
                  "inline-flex h-9 w-9 items-center justify-center rounded-xl transition-colors",
                  isActive
                    ? "bg-black/10 text-ink"
                    : "text-ink-muted hover:bg-black/5 hover:text-ink",
                ].join(" ")}
              >
                <Icon size={16} strokeWidth={1.75} />
              </button>
            );
          })}
          <div className="ml-auto flex items-center gap-2 pr-2 text-xs font-medium text-ink-muted">
            {ANNOTATION_COLORS.map((swatch) => (
              <button
                key={swatch}
                type="button"
                className="h-4 w-4 rounded-full border border-black/20"
                style={{
                  background: swatch,
                  outline: color === swatch ? "2px solid #0F0F0F" : undefined,
                  outlineOffset: 1,
                }}
                onClick={() => setColor(swatch)}
                aria-label={`Color ${swatch}`}
              />
            ))}
            <span className="ml-2">Image Studio · {activeLabel}</span>
          </div>
        </div>

        <div className="grid h-[calc(100%-52px)] grid-cols-[1fr_240px]">
          <div className="relative m-4 overflow-hidden rounded-[20px] border border-black/10 bg-black/5">
            {imageUrl ? (
              <ImageCanvas
                imageUrl={imageUrl}
                tool={toolToCanvas(active)}
                color={color}
                filters={filters}
                textDraft={caption}
                annotations={annotations}
                onAnnotationsChange={pushAnnotations}
                cropRect={cropRect}
                onCropRectChange={setCropRect}
              />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-ink-muted">
                Capture with A or import an image
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3 overflow-y-auto border-l border-black/10 p-4">
            <label className="text-xs font-semibold text-ink">
              Caption
              <input
                className="mt-1.5 w-full rounded-xl border border-black/15 bg-white/50 px-3 py-2 text-sm outline-none focus:border-black/30"
                value={caption}
                onChange={(event) => setCaption(event.target.value)}
              />
            </label>

            <label className="text-xs font-semibold text-ink">
              OCR
              <textarea
                className="mt-1.5 min-h-[88px] w-full resize-none rounded-xl border border-black/15 bg-white/50 px-3 py-2 text-sm outline-none focus:border-black/30"
                value={ocrText}
                onChange={(event) => setOcrText(event.target.value)}
              />
            </label>
            <button
              type="button"
              className="rounded-full border border-black/15 bg-white/50 px-3 py-1.5 text-xs font-semibold"
              onClick={() => {
                if (!imageUrl || !cropRect || !isUsableRect(cropRect)) {
                  setStatus("Draw a crop region first, then Extract");
                  return;
                }
                void (async () => {
                  const exported = await exportAnnotatedImage({
                    imageUrl,
                    annotations: [],
                    filters,
                    cropRect,
                  });
                  const text = await detectText(exported.blob);
                  setOcrText(
                    text ||
                      "No on-device text detector. Paste or type the text you see in the region.",
                  );
                  setStatus(text ? "OCR complete" : "OCR fallback — edit the text");
                })();
              }}
            >
              Extract text
            </button>

            <label className="text-xs font-semibold text-ink">
              Brightness
              <input
                type="range"
                min={60}
                max={160}
                value={filters.brightness}
                className="mt-2 w-full accent-[#5B8CFF]"
                onChange={(event) =>
                  setFilters((prev) => ({ ...prev, brightness: Number(event.target.value) }))
                }
              />
            </label>
            <label className="text-xs font-semibold text-ink">
              Contrast
              <input
                type="range"
                min={60}
                max={180}
                value={filters.contrast}
                className="mt-2 w-full accent-[#5B8CFF]"
                onChange={(event) =>
                  setFilters((prev) => ({ ...prev, contrast: Number(event.target.value) }))
                }
              />
            </label>
            <label className="text-xs font-semibold text-ink">
              Saturation
              <input
                type="range"
                min={0}
                max={200}
                value={filters.saturate}
                className="mt-2 w-full accent-[#9B7BFF]"
                onChange={(event) =>
                  setFilters((prev) => ({ ...prev, saturate: Number(event.target.value) }))
                }
              />
            </label>

            {active === "gallery" && (
              <div className="space-y-1">
                <p className="text-xs font-semibold text-ink">Captures</p>
                {images.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs hover:bg-black/5"
                    onClick={() => {
                      setActiveId(item.id);
                      setAnnotations([]);
                      setHistory([[]]);
                      setFilters(defaultFilters());
                      setCropRect(null);
                    }}
                  >
                    <img
                      src={urls[item.id]?.thumbUrl}
                      alt=""
                      className="h-8 w-12 rounded object-cover"
                    />
                    {item.caption || item.id.slice(0, 8)}
                  </button>
                ))}
              </div>
            )}

            <div className="mt-auto space-y-2">
              <p className="text-xs text-ink-muted">{status}</p>
              {active === "crop" && (
                <button
                  type="button"
                  className="w-full rounded-full border border-black/15 bg-white/50 px-4 py-2 text-sm font-semibold"
                  onClick={() => {
                    if (!cropRect || !isUsableRect(cropRect)) {
                      setStatus("Drag a crop rectangle first");
                      return;
                    }
                    setStatus("Crop region set — Export to apply");
                  }}
                >
                  Apply crop
                </button>
              )}
              <button
                type="button"
                className="w-full rounded-full bg-[#0F0F0F] px-4 py-2.5 text-sm font-semibold text-white"
                onClick={() => {
                  if (!imageUrl || !current) return;
                  void (async () => {
                    const exported = await exportAnnotatedImage({
                      imageUrl,
                      annotations,
                      filters,
                      cropRect,
                    });
                    downloadBlob(exported.blob, `screenshotsticky-${current.id.slice(0, 8)}.png`);
                    await updateCapture(
                      current.id,
                      {
                        caption,
                        width: exported.width,
                        height: exported.height,
                      },
                      exported.blob,
                    );
                    setStatus("Exported PNG");
                  })();
                }}
              >
                Export
              </button>
              <a
                href="/?window=main"
                className="block w-full rounded-full border border-black/15 bg-white/40 px-4 py-2 text-center text-sm font-semibold text-ink"
              >
                Back to desktop
              </a>
            </div>
          </div>
        </div>
      </motion.div>
      <WindowSwitcher />
    </div>
  );
}
