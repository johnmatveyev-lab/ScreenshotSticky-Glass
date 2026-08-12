"use client";

import {
  Camera,
  Flower2,
  Layers,
  MessageSquareText,
  PenTool,
  Sparkles,
  Sun,
  Video,
  Wand2,
} from "lucide-react";
import { FloatingTile } from "@/components/FloatingTile";
import { GlassCard } from "@/components/GlassCard";
import { SectionHeading } from "@/components/SectionHeading";
import { SiteShell } from "@/components/SiteShell";
import { Button } from "@/components/Button";
import { MAC_DOWNLOAD_URL } from "@/lib/constants";
import { DownloadTrayIcon } from "@/components/icons";

const pillars = [
  {
    title: "Sticky tiles",
    body: "Every capture becomes a luminous glass tile — always on top, always draggable, never lost in a camera roll.",
    icon: Layers,
  },
  {
    title: "Region capture",
    body: "Press A, drag a box, done. Instant screenshots with frosted edges that feel native to macOS.",
    icon: Camera,
  },
  {
    title: "Screen recording",
    body: "Press S to record. Sticky video tiles scrub, pin, and drop into the apps you already use.",
    icon: Video,
  },
  {
    title: "Image Studio",
    body: "Double-click any tile to annotate, crop, and refine with pen tools built for speed.",
    icon: PenTool,
  },
  {
    title: "Video Studio",
    body: "Timeline scrubbing, AI captions, and fast exports — polish clips without leaving the glass.",
    icon: Wand2,
  },
  {
    title: "AI captions",
    body: "Generate captions that stick with your recording. Edit once, share anywhere.",
    icon: MessageSquareText,
  },
];

export default function FeaturesPage() {
  return (
    <SiteShell>
      <div className="relative pb-8 pt-12">
        <FloatingTile
          className="absolute right-4 top-4 hidden sm:flex md:right-12"
          tint="lavender"
          rotate={-8}
          delay={0.1}
        >
          <Sun size={22} className="text-[#7B6BB8]" />
        </FloatingTile>
        <FloatingTile
          className="absolute right-20 top-28 hidden md:flex"
          tint="mint"
          rotate={10}
          delay={0.2}
          size="sm"
        >
          <Sparkles size={16} className="text-[#3FA88A]" />
        </FloatingTile>
        <FloatingTile
          className="absolute left-2 top-24 hidden lg:flex"
          tint="purple"
          rotate={-12}
          delay={0.15}
          size="sm"
        >
          <Flower2 size={16} className="text-[#8B6AD8]" />
        </FloatingTile>

        <SectionHeading
          title="Built to stay in reach"
          subtitle="Capture, pin, create, and share — without breaking flow. ScreenshotSticky turns fleeting sparks into frosted tiles you can act on."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((item, i) => {
            const Icon = item.icon;
            return (
              <GlassCard key={item.title} delay={i * 0.05} className="p-6">
                <div className="glass-tile mb-4 flex h-11 w-11 items-center justify-center rounded-2xl">
                  <Icon size={18} />
                </div>
                <h2 className="text-lg font-semibold text-ink">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {item.body}
                </p>
              </GlassCard>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center pb-8">
          <Button
            href={MAC_DOWNLOAD_URL}
            external
            iconLeft={<DownloadTrayIcon size={16} />}
          >
            Get the app
          </Button>
        </div>
      </div>
    </SiteShell>
  );
}
