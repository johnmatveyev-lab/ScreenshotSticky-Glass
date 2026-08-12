"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";

type SiteShellProps = {
  children: ReactNode;
  footer?: "pill" | "bar" | "none";
  className?: string;
};

export function SiteShell({
  children,
  footer = "bar",
  className = "",
}: SiteShellProps) {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div className="mesh-gradient absolute inset-0 -z-10 min-h-full" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 min-h-full opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.35) 0.6px, transparent 0.6px)",
          backgroundSize: "18px 18px",
        }}
      />
      <Header />
      <motion.main
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={["relative mx-auto w-full max-w-6xl px-4 sm:px-6", className]
          .join(" ")
          .trim()}
      >
        {children}
      </motion.main>
      {footer !== "none" && <Footer variant={footer} />}
    </div>
  );
}
