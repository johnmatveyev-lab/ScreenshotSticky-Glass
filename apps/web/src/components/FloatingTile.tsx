"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Tint = "lavender" | "purple" | "peach" | "mint" | "blue" | "neutral";

const tints: Record<Tint, string> = {
  lavender: "from-[#E8DEFF]/70 to-[#D4C1FF]/35",
  purple: "from-[#E4D7FF]/70 to-[#9B7BFF]/25",
  peach: "from-[#FFE4D4]/75 to-[#FFD1B8]/35",
  mint: "from-[#E0FAF0]/75 to-[#C1F0E0]/35",
  blue: "from-[#DCEAFF]/75 to-[#A5C8FF]/35",
  neutral: "from-white/70 to-white/30",
};

type FloatingTileProps = {
  children: ReactNode;
  className?: string;
  tint?: Tint;
  size?: "sm" | "md" | "lg";
  rotate?: number;
  delay?: number;
  drift?: number;
};

const sizes = {
  sm: "h-12 w-12 rounded-[14px]",
  md: "h-16 w-16 rounded-[18px]",
  lg: "h-20 w-20 rounded-[22px]",
};

export function FloatingTile({
  children,
  className = "",
  tint = "neutral",
  size = "md",
  rotate = 0,
  delay = 0,
  drift = 10,
}: FloatingTileProps) {
  return (
    <motion.div
      className={[
        "glass-tile relative flex items-center justify-center will-change-transform",
        "bg-gradient-to-br",
        tints[tint],
        sizes[size],
        className,
      ]
        .join(" ")
        .trim()}
      initial={{ opacity: 0, scale: 0.88, y: 12, rotate }}
      animate={{
        opacity: 1,
        scale: 1,
        rotate,
        y: [0, -drift, 0],
      }}
      transition={{
        opacity: { duration: 0.6, delay },
        scale: { duration: 0.6, delay },
        rotate: { duration: 0.6, delay },
        y: {
          duration: 5 + delay * 2,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        },
      }}
      whileHover={{ scale: 1.08 }}
    >
      <span className="relative z-[1] flex items-center justify-center text-ink/80">
        {children}
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-[1px] rounded-[inherit] bg-gradient-to-br from-white/45 via-transparent to-transparent"
      />
    </motion.div>
  );
}
