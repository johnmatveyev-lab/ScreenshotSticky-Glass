import { motion, useMotionValue } from "framer-motion";
import { useEffect, type ReactNode } from "react";

export type TileTint = "lavender" | "purple" | "peach" | "mint" | "blue" | "neutral";

const tints: Record<TileTint, string> = {
  lavender: "from-[#E8DEFF]/75 to-[#D4C1FF]/35",
  purple: "from-[#E4D7FF]/75 to-[#9B7BFF]/28",
  peach: "from-[#FFE4D4]/80 to-[#FFD1B8]/35",
  mint: "from-[#E0FAF0]/80 to-[#C1F0E0]/35",
  blue: "from-[#DCEAFF]/80 to-[#A5C8FF]/35",
  neutral: "from-white/75 to-white/30",
};

export type StickyTileModel = {
  id: string;
  x: number;
  y: number;
  tint: TileTint;
  rotate: number;
  icon: ReactNode;
};

type FloatingStickyTileProps = {
  tile: StickyTileModel;
  onMove: (id: string, x: number, y: number) => void;
  onOpen?: (id: string) => void;
};

export function FloatingStickyTile({ tile, onMove, onOpen }: FloatingStickyTileProps) {
  const x = useMotionValue(tile.x);
  const y = useMotionValue(tile.y);

  useEffect(() => {
    x.set(tile.x);
    y.set(tile.y);
  }, [tile.x, tile.y, x, y]);

  return (
    <motion.button
      type="button"
      className={[
        "glass-tile absolute left-0 top-0 z-20 flex h-16 w-16 cursor-grab items-center justify-center rounded-[18px] active:cursor-grabbing",
        "bg-gradient-to-br",
        tints[tile.tint],
      ].join(" ")}
      style={{ x, y, rotate: tile.rotate }}
      drag
      dragMomentum={false}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.98 }}
      onDragEnd={(_, info) => {
        onMove(tile.id, tile.x + info.offset.x, tile.y + info.offset.y);
      }}
      onDoubleClick={() => onOpen?.(tile.id)}
      aria-label={`Sticky tile ${tile.id}`}
    >
      <span className="relative z-[1] text-ink/80">{tile.icon}</span>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-[1px] rounded-[inherit] bg-gradient-to-br from-white/50 via-transparent to-transparent"
      />
    </motion.button>
  );
}
