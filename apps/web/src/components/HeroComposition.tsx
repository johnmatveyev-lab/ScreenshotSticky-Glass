"use client";

import {
  Camera,
  Flower2,
  PenTool,
  Sparkles,
  Sun,
  Video,
} from "lucide-react";
import { motion } from "framer-motion";
import { FloatingTile } from "./FloatingTile";

export function HeroComposition() {
  return (
    <div className="relative mx-auto h-[420px] w-full max-w-[480px] sm:h-[480px]">
      <FloatingTile
        className="absolute left-[6%] top-[8%] z-10"
        tint="lavender"
        rotate={-12}
        delay={0.1}
        size="md"
      >
        <Sun size={22} className="text-[#7B6BB8]" />
      </FloatingTile>

      <FloatingTile
        className="absolute right-[4%] top-[14%] z-10"
        tint="purple"
        rotate={10}
        delay={0.25}
        size="md"
      >
        <Flower2 size={22} className="text-[#8B6AD8]" />
      </FloatingTile>

      <FloatingTile
        className="absolute bottom-[18%] left-[2%] z-10"
        tint="peach"
        rotate={-8}
        delay={0.35}
        size="sm"
      >
        <PenTool size={18} className="text-[#C4845A]" />
      </FloatingTile>

      <FloatingTile
        className="absolute bottom-[12%] right-[8%] z-20"
        tint="mint"
        rotate={8}
        delay={0.45}
        size="md"
      >
        <Sparkles size={20} className="text-[#3FA88A]" />
      </FloatingTile>

      <FloatingTile
        className="absolute right-[-2%] top-[42%] z-10"
        tint="neutral"
        rotate={14}
        delay={0.55}
        size="sm"
      >
        <PenTool size={16} className="text-ink-muted" />
      </FloatingTile>

      <motion.div
        initial={{ opacity: 0, y: 24, rotateX: 8 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="glass-strong absolute left-1/2 top-1/2 z-[5] w-[78%] max-w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-[28px] p-4 sm:p-5"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="flex flex-col gap-3">
          <button
            type="button"
            className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#5B8CFF] to-[#7AA4FF] px-4 py-3 text-left text-white shadow-[0_10px_24px_rgba(91,140,255,0.35)]"
          >
            <span className="inline-flex items-center gap-2 text-sm font-semibold">
              <Camera size={16} />
              Screenshot
            </span>
            <span className="keycap !min-w-7 !h-7 !text-xs text-ink">A</span>
          </button>

          <button
            type="button"
            className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#9B7BFF] to-[#B59BFF] px-4 py-3 text-left text-white shadow-[0_10px_24px_rgba(155,123,255,0.35)]"
          >
            <span className="inline-flex items-center gap-2 text-sm font-semibold">
              <Video size={16} />
              Record
            </span>
            <span className="keycap !min-w-7 !h-7 !text-xs text-ink">S</span>
          </button>

          <div className="mt-1 flex items-center gap-2 px-1">
            <span className="keycap">A</span>
            <span className="keycap">S</span>
            <span className="text-xs font-medium text-ink-muted">
              Drag to capture
            </span>
          </div>

          <div className="glass relative mt-1 overflow-hidden rounded-2xl">
            <div
              className="aspect-[16/10] w-full"
              style={{
                background:
                  "linear-gradient(135deg, #3a4a6b 0%, #c47a5a 45%, #e8b89a 70%, #7eb8c9 100%)",
              }}
            />
            <div className="absolute bottom-2 right-2 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
              286 × 164
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
