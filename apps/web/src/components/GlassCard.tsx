"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type GlassCardProps = {
  children: ReactNode;
  className?: string;
  strong?: boolean;
  hover?: boolean;
  delay?: number;
};

export function GlassCard({
  children,
  className = "",
  strong = false,
  hover = true,
  delay = 0,
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={
        hover
          ? {
              scale: 1.015,
              boxShadow:
                "0 1px 0 rgba(255,255,255,0.7) inset, 0 28px 64px rgba(40,50,90,0.16), 0 10px 24px rgba(40,50,90,0.1)",
            }
          : undefined
      }
      className={[
        strong ? "glass-strong" : "glass",
        "rounded-[24px] overflow-hidden",
        className,
      ]
        .join(" ")
        .trim()}
    >
      {children}
    </motion.div>
  );
}
