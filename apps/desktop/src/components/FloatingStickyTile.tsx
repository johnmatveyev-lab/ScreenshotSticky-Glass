import { motion, useMotionValue } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";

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
  icon?: ReactNode;
  thumbnailUrl?: string;
  kind?: "image" | "video" | "decor";
};

type FloatingStickyTileProps = {
  tile: StickyTileModel;
  onMove: (id: string, x: number, y: number) => void;
  onOpen?: (id: string) => void;
  onSelect?: (id: string) => void;
  onRemove?: (id: string) => void;
};

export function FloatingStickyTile({
  tile,
  onMove,
  onOpen,
  onSelect,
  onRemove,
}: FloatingStickyTileProps) {
  const x = useMotionValue(tile.x);
  const y = useMotionValue(tile.y);
  const dragged = useRef(false);
  const capture = Boolean(tile.thumbnailUrl);

  useEffect(() => {
    x.set(tile.x);
    y.set(tile.y);
  }, [tile.x, tile.y, x, y]);

  return (
    <motion.div
      className={[
        "glass-tile group absolute left-0 top-0 z-20 cursor-grab overflow-hidden rounded-[18px] active:cursor-grabbing",
        "bg-gradient-to-br",
        tints[tile.tint],
        capture ? "h-[88px] w-[148px]" : "flex h-16 w-16 items-center justify-center",
      ].join(" ")}
      style={{ x, y, rotate: tile.rotate }}
      drag
      dragMomentum={false}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.98 }}
      onDragStart={() => {
        dragged.current = true;
      }}
      onDragEnd={(_, info) => {
        onMove(tile.id, tile.x + info.offset.x, tile.y + info.offset.y);
        window.setTimeout(() => {
          dragged.current = false;
        }, 80);
      }}
      onClick={() => {
        if (dragged.current) return;
        onSelect?.(tile.id);
      }}
      onDoubleClick={() => {
        if (dragged.current) return;
        onOpen?.(tile.id);
      }}
      aria-label={`Sticky tile ${tile.id}`}
    >
      {tile.thumbnailUrl ? (
        <img
          src={tile.thumbnailUrl}
          alt=""
          className="h-full w-full object-cover"
          draggable={false}
        />
      ) : (
        <span className="relative z-[1] text-ink/80">{tile.icon}</span>
      )}
      {tile.kind === "video" && (
        <span className="absolute bottom-1.5 left-1.5 rounded-full bg-black/55 px-1.5 py-0.5 text-[9px] font-semibold text-white">
          REC
        </span>
      )}
      {onRemove && tile.kind !== "decor" && (
        <button
          type="button"
          className="absolute right-1 top-1 hidden h-5 w-5 items-center justify-center rounded-full bg-black/55 text-[11px] text-white group-hover:flex"
          onClick={(event) => {
            event.stopPropagation();
            onRemove(tile.id);
          }}
          aria-label="Remove tile"
        >
          ×
        </button>
      )}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-[1px] rounded-[inherit] bg-gradient-to-br from-white/50 via-transparent to-transparent"
      />
    </motion.div>
  );
}
