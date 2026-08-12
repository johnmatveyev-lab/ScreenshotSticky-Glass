"use client";

import { ExternalLink, Sparkles } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FOOTER_LINKS,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
  SITE_VERSION,
} from "@/lib/constants";
import { StickyLogo } from "./icons";

type FooterProps = {
  variant?: "pill" | "bar";
};

export function Footer({ variant = "bar" }: FooterProps) {
  if (variant === "pill") {
    return (
      <footer className="px-4 pb-6 pt-10 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto flex max-w-xl items-center justify-between gap-3 rounded-full glass-strong px-5 py-3"
        >
          <div className="flex items-center gap-2 text-sm font-medium text-ink">
            <Sparkles size={14} className="text-accent-purple" />
            <span>Version {SITE_VERSION}</span>
          </div>
          <div className="h-4 w-px bg-black/15" />
          <a
            href={SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft transition-colors hover:text-ink"
          >
            screenshotsticky.com
            <ExternalLink size={13} />
          </a>
        </motion.div>
      </footer>
    );
  }

  return (
    <footer className="px-4 pb-6 pt-16 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        className="glass-strong mx-auto flex max-w-6xl flex-col gap-4 rounded-[28px] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:rounded-full sm:px-6"
      >
        <div className="flex items-center gap-2.5">
          <StickyLogo size={24} />
          <div className="leading-tight">
            <div className="text-sm font-semibold text-ink">{SITE_NAME}</div>
            <div className="text-xs text-ink-muted">{SITE_TAGLINE}</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-muted">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <p className="text-xs text-ink-muted sm:text-right">
          © 2026 {SITE_NAME}. All rights reserved.
        </p>
      </motion.div>
    </footer>
  );
}
