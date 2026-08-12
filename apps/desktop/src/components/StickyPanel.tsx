import { Camera, Video } from "lucide-react";
import { motion } from "framer-motion";
import { StickyLogo } from "./StickyLogo";
import { COAST_GRADIENT } from "@/lib/coast";
import { openStudioWindow } from "@/lib/windows";

type StickyPanelProps = {
  onScreenshot?: () => void;
  onRecord?: () => void;
};

export function StickyPanel({ onScreenshot, onRecord }: StickyPanelProps) {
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
          onClick={() => {
            onScreenshot?.();
            void openStudioWindow("image-studio");
          }}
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
          onClick={() => {
            onRecord?.();
            void openStudioWindow("video-studio");
          }}
          className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#9B7BFF] to-[#B59BFF] px-4 py-3.5 text-left text-white shadow-[0_12px_28px_rgba(155,123,255,0.38)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <span className="inline-flex items-center gap-2 text-sm font-semibold">
            <Video size={16} />
            Record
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
        onClick={() => void openStudioWindow("image-studio")}
        className="glass relative overflow-hidden rounded-2xl text-left transition-transform hover:scale-[1.01]"
      >
        <div className="aspect-[16/10] w-full" style={{ background: COAST_GRADIENT }} />
        <div className="absolute bottom-2 right-2 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
          286 × 164
        </div>
      </button>
    </motion.aside>
  );
}
