"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type SectionHeadingProps = {
  title: string;
  subtitle?: ReactNode;
  align?: "left" | "center";
  serifSubtitle?: boolean;
  className?: string;
};

export function SectionHeading({
  title,
  subtitle,
  align = "left",
  serifSubtitle = false,
  className = "",
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={[
        align === "center" ? "text-center mx-auto" : "",
        "max-w-3xl",
        className,
      ]
        .join(" ")
        .trim()}
    >
      <h1 className="text-balance text-4xl font-bold tracking-tight text-ink sm:text-5xl md:text-[3.4rem] md:leading-[1.08]">
        {title}
      </h1>
      {subtitle && (
        <p
          className={[
            "mt-4 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg",
            align === "center" ? "mx-auto" : "",
            serifSubtitle ? "font-[family-name:var(--font-instrument)] italic" : "",
          ]
            .join(" ")
            .trim()}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
