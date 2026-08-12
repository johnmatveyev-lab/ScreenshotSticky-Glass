import { useMemo, useState } from "react";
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
import { COAST_GRADIENT } from "@/lib/coast";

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
    icon: <Sun size={20} className="text-[#7B6BB8]" />,
  },
  {
    id: "t2",
    x: 48,
    y: 520,
    tint: "purple",
    rotate: 8,
    icon: <Flower2 size={20} className="text-[#8B6AD8]" />,
  },
  {
    id: "t3",
    x: 1180,
    y: 64,
    tint: "neutral",
    rotate: 10,
    icon: <PenTool size={18} className="text-ink-muted" />,
  },
  {
    id: "t4",
    x: 1200,
    y: 260,
    tint: "peach",
    rotate: -8,
    icon: <Sun size={20} className="text-[#C4845A]" />,
  },
  {
    id: "t5",
    x: 1160,
    y: 520,
    tint: "mint",
    rotate: 12,
    icon: <Sparkles size={20} className="text-[#3FA88A]" />,
  },
];

export function ImageStudio() {
  const [active, setActive] = useState<ToolId>("pen");
  const [tiles, setTiles] = useState(decorTiles);
  const [caption, setCaption] = useState("Add caption here");
  const [ocrText, setOcrText] = useState("OCR stub — select a region to extract text.");
  const [status, setStatus] = useState("Pen ready");

  const activeLabel = useMemo(
    () => tools.find((t) => t.id === active)?.label ?? "Tool",
    [active],
  );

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
                  if (tool.id === "ocr") {
                    setStatus("OCR scan complete (stub)");
                    setOcrText("Coastal overlook · golden hour");
                  } else if (tool.id === "crop") {
                    setStatus("Crop mode — drag handles (stub)");
                  } else if (tool.id === "ai") {
                    setStatus("AI caption suggested (stub)");
                    setCaption("Golden hour on the cliffs");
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
          <div className="ml-auto pr-2 text-xs font-medium text-ink-muted">
            Image Studio · {activeLabel}
          </div>
        </div>

        <div className="grid h-[calc(100%-52px)] grid-cols-[1fr_240px]">
          <div className="relative m-4 overflow-hidden rounded-[20px] border border-black/10 bg-black/5">
            <div className="absolute inset-0" style={{ background: COAST_GRADIENT }} />

            <div className="absolute left-[18%] top-[28%] h-[38%] w-[46%] rounded-md border-2 border-red-500" />
            <div className="absolute left-[18%] top-[22%] text-sm font-semibold text-red-500">
              {caption}
            </div>
            <div className="absolute bottom-[28%] right-[28%] h-0.5 w-24 origin-right rotate-[-28deg] bg-red-500">
              <div className="absolute -right-1 -top-1.5 h-0 w-0 border-y-[5px] border-l-[8px] border-y-transparent border-l-red-500" />
            </div>

            {active === "crop" && (
              <div className="absolute inset-10 rounded-lg border border-dashed border-white/80">
                {["tl", "tr", "bl", "br"].map((corner) => (
                  <span
                    key={corner}
                    className={[
                      "absolute h-2.5 w-2.5 rounded-sm bg-white shadow",
                      corner === "tl" && "left-0 top-0 -translate-x-1/2 -translate-y-1/2",
                      corner === "tr" && "right-0 top-0 translate-x-1/2 -translate-y-1/2",
                      corner === "bl" && "bottom-0 left-0 -translate-x-1/2 translate-y-1/2",
                      corner === "br" && "bottom-0 right-0 translate-x-1/2 translate-y-1/2",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3 border-l border-black/10 p-4">
            <label className="text-xs font-semibold text-ink">
              Caption
              <input
                className="mt-1.5 w-full rounded-xl border border-black/15 bg-white/50 px-3 py-2 text-sm outline-none focus:border-black/30"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
              />
            </label>

            <label className="text-xs font-semibold text-ink">
              OCR
              <textarea
                className="mt-1.5 min-h-[88px] w-full resize-none rounded-xl border border-black/15 bg-white/50 px-3 py-2 text-sm outline-none focus:border-black/30"
                value={ocrText}
                onChange={(e) => setOcrText(e.target.value)}
              />
            </label>

            <label className="text-xs font-semibold text-ink">
              Filters
              <input
                type="range"
                min={0}
                max={100}
                defaultValue={55}
                className="mt-2 w-full accent-[#5B8CFF]"
                onChange={() => setStatus("Filter adjusted (stub)")}
              />
            </label>

            <div className="mt-auto space-y-2">
              <p className="text-xs text-ink-muted">{status}</p>
              <button
                type="button"
                className="w-full rounded-full bg-[#0F0F0F] px-4 py-2.5 text-sm font-semibold text-white"
                onClick={() => setStatus("Exported PNG (stub)")}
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
    </div>
  );
}
