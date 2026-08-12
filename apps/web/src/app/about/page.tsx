"use client";

import {
  Flower2,
  Layers,
  PenTool,
  Sparkles,
  Sun,
} from "lucide-react";
import { FloatingTile } from "@/components/FloatingTile";
import { GlassCard } from "@/components/GlassCard";
import { SectionHeading } from "@/components/SectionHeading";
import { SiteShell } from "@/components/SiteShell";
import { Button } from "@/components/Button";
import { MAC_DOWNLOAD_URL } from "@/lib/constants";
import { DownloadTrayIcon } from "@/components/icons";

const cards = [
  {
    title: "Our mission",
    body: "To make every screenshot a living, actionable idea.",
    icon: PenTool,
  },
  {
    title: "The problem we solve",
    body: "Screenshots getting lost in endless camera rolls and cluttered folders.",
    icon: Layers,
  },
  {
    title: "Our values",
    body: "Speed, delight, privacy, native feel.",
    icon: Sparkles,
  },
  {
    title: "A note from our founder",
    body: "I built this because I was tired of losing my best sparks.",
    icon: Sun,
  },
];

export default function AboutPage() {
  return (
    <SiteShell>
      <div className="relative pb-10 pt-12">
        <SectionHeading
          title="Built for people who capture every day"
          subtitle="Sticky captures matter because your best ideas happen off-canvas. Keep every moment within reach."
          className="max-w-xl"
        />

        <div className="relative mt-10 min-h-[160px] sm:min-h-[200px]">
          <div className="absolute right-0 top-0 flex flex-wrap justify-end gap-3 sm:right-4">
            <FloatingTile tint="lavender" rotate={-14} delay={0.1}>
              <Sun size={22} className="text-[#7B6BB8]" />
            </FloatingTile>
            <FloatingTile tint="purple" rotate={10} delay={0.2} size="sm">
              <Flower2 size={16} className="text-[#8B6AD8]" />
            </FloatingTile>
            <FloatingTile tint="mint" rotate={-6} delay={0.3} size="sm">
              <Sparkles size={16} className="text-[#3FA88A]" />
            </FloatingTile>
            <FloatingTile tint="peach" rotate={12} delay={0.4}>
              <PenTool size={20} className="text-[#C4845A]" />
            </FloatingTile>
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <GlassCard key={card.title} delay={i * 0.06} className="p-6">
                <div className="glass-tile mb-4 flex h-11 w-11 items-center justify-center rounded-2xl">
                  <Icon size={18} />
                </div>
                <h2 className="text-lg font-semibold text-ink">{card.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {card.body}
                </p>
              </GlassCard>
            );
          })}
        </div>

        <div className="mt-10">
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
