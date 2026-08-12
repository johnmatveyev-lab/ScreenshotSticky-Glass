import { Camera, FolderOpen, Video } from "lucide-react";
import { motion } from "framer-motion";
import { StickyLogo } from "./StickyLogo";
import { COAST_GRADIENT } from "@/lib/coast";

type StickyPanelProps = {
  previewUrl?: string;
  previewLabel?: string;
  recording?: boolean;
  onScreenshot: () => void;
  onRecord: () => void;
  onImport: () => void;
  onOpenPreview?: () => void;
};

export function StickyPanel({
  previewUrl,
  previewLabel,
  recording,
  onScreenshot,
  onRecord,
  onImport,
  onOpenPreview,
}: StickyPanelProps) {
  return (
    <motion.aside
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="glass-strong absolute left-5 top-1/2 z-30 flex w-[280px] -translate-y-1/2 flex-col gap-4 rounded-[28px] p-4"
      data-tauri-drag-region
    >
      <div className="flex items-center gap-2.5 px-1" data-tauri-drag-region>
        <StickyLogo size={26} />
        <span className="text-sm font-semibold tracking-tight text-ink">
          ScreenshotSticky
        </span>
      </div>

      <div className="flex flex-col gap-2.5">
        <button
          type="button"
          onClick={onScreenshot}
          className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#5B8CFF] to-[#7AA4FF] px-4 py-3.5 text-left text-white shadow-[0_12px_28px_rgba(91,140,255,0.38)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <span className="inline-flex items-center gap-2 text-sm font-semibold">
            <Camera size={16} />
            Screenshot
          </span>
          <span className="keycap !h-7 !min-w-7 !text-xs">A</span>
        </button>

        <button
          type="button"
          onClick={onRecord}
          className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#9B7BFF] to-[#B59BFF] px-4 py-3.5 text-left text-white shadow-[0_12px_28px_rgba(155,123,255,0.38)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <span className="inline-flex items-center gap-2 text-sm font-semibold">
            <Video size={16} />
            {recording ? "Stop" : "Record"}
          </span>
          <span className="keycap !h-7 !min-w-7 !text-xs">S</span>
        </button>
      </div>

      <div className="flex items-center gap-2 px-1">
        <span className="keycap">A</span>
        <span className="text-ink-muted">/</span>
        <span className="keycap">S</span>
        <span className="ml-1 text-xs font-medium text-ink-muted">
          Drag to capture
        </span>
      </div>

      <button
        type="button"
        onClick={onOpenPreview}
        className="glass relative overflow-hidden rounded-2xl text-left transition-transform hover:scale-[1.01]"
      >
        {previewUrl ? (
          <img src={previewUrl} alt="" className="aspect-[16/10] w-full object-cover" />
        ) : (
          <div className="aspect-[16/10] w-full" style={{ background: COAST_GRADIENT }} />
        )}
        <div className="absolute bottom-2 right-2 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
          {previewLabel ?? "Live preview"}
        </div>
        {recording && (
          <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-semibold text-white">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
            REC
          </div>
        )}
      </button>

      <button
        type="button"
        onClick={onImport}
        className="inline-flex items-center justify-center gap-2 rounded-full border border-black/15 bg-white/40 px-3 py-2 text-xs font-semibold text-ink hover:bg-white/60"
      >
        <FolderOpen size={14} />
        Import file
      </button>
    </motion.aside>
  );
}
