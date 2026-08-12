"use client";

import {
  Flower2,
  PenTool,
  Sparkles,
  Sun,
  Video,
} from "lucide-react";
import { FloatingTile } from "@/components/FloatingTile";
import { GlassCard } from "@/components/GlassCard";
import { SectionHeading } from "@/components/SectionHeading";
import { SiteShell } from "@/components/SiteShell";

const releases = [
  {
    version: "v1.3.1",
    title: "Mac app on the site + deploy pipelines",
    latest: true,
    items: [
      "Native Apple Silicon zip served from /downloads on the marketing site",
      "GitHub Pages, Vercel, and Tauri macOS GitHub Actions workflows",
      "Download page points at the hosted ScreenshotSticky.app",
    ],
    tiles: (
      <>
        <FloatingTile
          className="absolute -right-2 top-6 z-10"
          tint="peach"
          rotate={8}
          delay={0.15}
          size="sm"
        >
          <Sparkles size={16} className="text-[#C4845A]" />
        </FloatingTile>
        <FloatingTile
          className="absolute -right-4 bottom-6 z-10"
          tint="mint"
          rotate={-8}
          delay={0.25}
          size="md"
        >
          <Sun size={18} className="text-[#3FA88A]" />
        </FloatingTile>
      </>
    ),
  },
  {
    version: "v1.3.0",
    title: "Glass web + working studios",
    latest: false,
    items: [
      "Marketing site: local accounts, SEO, privacy/terms",
      "Desktop: region capture, real Image Studio canvas, Video Studio export",
      "Captures persist in IndexedDB and pin as sticky tiles",
    ],
    tiles: (
      <>
        <FloatingTile
          className="absolute -right-2 top-6 z-10"
          tint="neutral"
          rotate={10}
          delay={0.15}
          size="sm"
        >
          <PenTool size={16} className="text-ink-muted" />
        </FloatingTile>
        <FloatingTile
          className="absolute -right-4 bottom-6 z-10"
          tint="blue"
          rotate={-8}
          delay={0.25}
          size="md"
        >
          <Video size={18} className="text-[#4A78D8]" />
        </FloatingTile>
      </>
    ),
  },
  {
    version: "v1.2.0",
    title: "Glass UI + Region Capture",
    latest: false,
    items: [
      "Refined frosted glass interface",
      "Instant region boxing",
      "Enhanced drag-and-drop",
    ],
    tiles: (
      <>
        <FloatingTile
          className="absolute -right-2 top-6 z-10"
          tint="neutral"
          rotate={10}
          delay={0.15}
          size="sm"
        >
          <PenTool size={16} className="text-ink-muted" />
        </FloatingTile>
        <FloatingTile
          className="absolute -right-4 bottom-6 z-10"
          tint="blue"
          rotate={-8}
          delay={0.25}
          size="md"
        >
          <Video size={18} className="text-[#4A78D8]" />
        </FloatingTile>
      </>
    ),
  },
  {
    version: "v1.1.0",
    title: "Video Studio improvements",
    latest: false,
    items: [
      "AI voiceover integration",
      "Timeline scrubbing enhancements",
      "Faster video exports",
    ],
    tiles: (
      <>
        <FloatingTile
          className="absolute -right-2 top-8 z-10"
          tint="peach"
          rotate={-10}
          delay={0.2}
          size="md"
        >
          <Sun size={20} className="text-[#C4845A]" />
        </FloatingTile>
        <FloatingTile
          className="absolute -right-5 bottom-8 z-10"
          tint="purple"
          rotate={8}
          delay={0.3}
          size="sm"
        >
          <Sparkles size={16} className="text-[#8B6AD8]" />
        </FloatingTile>
      </>
    ),
  },
  {
    version: "v1.0.0",
    title: "Initial release",
    latest: false,
    items: [
      "Core screenshot tools",
      "Floating sticky tiles",
      "macOS native support",
    ],
    tiles: (
      <>
        <FloatingTile
          className="absolute -right-1 top-6 z-10"
          tint="lavender"
          rotate={-12}
          delay={0.15}
          size="sm"
        >
          <Flower2 size={14} className="text-[#8B6AD8]" />
        </FloatingTile>
        <FloatingTile
          className="absolute right-6 top-2 z-10"
          tint="peach"
          rotate={8}
          delay={0.25}
          size="sm"
        >
          <Sun size={14} className="text-[#C4845A]" />
        </FloatingTile>
        <FloatingTile
          className="absolute -right-3 bottom-8 z-10"
          tint="mint"
          rotate={-6}
          delay={0.35}
          size="md"
        >
          <Sparkles size={18} className="text-[#3FA88A]" />
        </FloatingTile>
      </>
    ),
  },
];

export default function ChangelogPage() {
  return (
    <SiteShell footer="pill">
      <div className="pb-8 pt-12">
        <SectionHeading
          title="What's new"
          subtitle="Latest updates and features."
          serifSubtitle
        />

        <div className="mt-12 flex flex-col gap-5">
          {releases.map((release, i) => (
            <GlassCard
              key={release.version}
              delay={i * 0.07}
              className="relative overflow-visible p-6 pr-28 sm:p-8 sm:pr-36"
            >
              <div className="relative z-[1] max-w-md">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-xl font-bold tracking-tight text-ink">
                    {release.version}
                  </h2>
                  {release.latest && (
                    <span className="rounded-full bg-[#D4C1FF]/80 px-2.5 py-0.5 text-xs font-semibold text-ink">
                      Latest
                    </span>
                  )}
                </div>
                <h3 className="mt-2 text-base font-semibold text-ink">
                  {release.title}
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm text-ink-soft">
                  {release.items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div className="pointer-events-none absolute inset-y-0 right-0 w-36 sm:w-44">
                {release.tiles}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </SiteShell>
  );
}
