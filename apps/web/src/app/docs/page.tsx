"use client";

import {
  Flower2,
  PenTool,
  Sparkles,
  Sun,
} from "lucide-react";
import { Button } from "@/components/Button";
import { FloatingTile } from "@/components/FloatingTile";
import { GlassCard } from "@/components/GlassCard";
import { SectionHeading } from "@/components/SectionHeading";
import { SiteShell } from "@/components/SiteShell";

const steps = [
  "1. Download & install",
  "2. Press A or S + drag to capture",
  "3. Sticky tiles appear — drag anywhere",
  "4. Double-click to open Studio",
];

export default function DocsPage() {
  return (
    <SiteShell footer="pill">
      <div className="relative pb-8 pt-12">
        <FloatingTile
          className="absolute right-2 top-8 hidden sm:flex md:right-8"
          tint="neutral"
          rotate={12}
          delay={0.1}
          size="sm"
        >
          <PenTool size={16} className="text-ink-muted" />
        </FloatingTile>
        <FloatingTile
          className="absolute right-10 top-36 hidden md:flex"
          tint="lavender"
          rotate={-8}
          delay={0.2}
          size="md"
        >
          <Sparkles size={18} className="text-[#7B6BB8]" />
        </FloatingTile>
        <FloatingTile
          className="absolute bottom-24 right-4 hidden lg:flex"
          tint="mint"
          rotate={8}
          delay={0.3}
          size="sm"
        >
          <Sparkles size={14} className="text-[#3FA88A]" />
        </FloatingTile>
        <FloatingTile
          className="absolute left-0 top-40 hidden lg:flex"
          tint="peach"
          rotate={-10}
          delay={0.15}
          size="sm"
        >
          <Sun size={16} className="text-[#C4845A]" />
        </FloatingTile>
        <FloatingTile
          className="absolute bottom-32 left-4 hidden md:flex"
          tint="purple"
          rotate={6}
          delay={0.25}
          size="sm"
        >
          <Flower2 size={14} className="text-[#8B6AD8]" />
        </FloatingTile>

        <SectionHeading
          align="center"
          title="Get started in 30 seconds"
          subtitle="From install to your first sticky tile — four steps, two keys."
        />

        <div className="mx-auto mt-12 flex max-w-xl flex-col gap-3">
          {steps.map((step, i) => (
            <GlassCard
              key={step}
              delay={i * 0.05}
              className="px-5 py-4 text-base font-medium text-ink sm:px-6 sm:py-5 sm:text-lg"
            >
              {step}
            </GlassCard>
          ))}

          <GlassCard delay={0.22} className="px-5 py-5 sm:px-6">
            <h2 className="text-base font-semibold text-ink sm:text-lg">
              Keyboard shortcuts
            </h2>
            <div className="mt-3 flex items-center gap-2">
              <span className="keycap !h-10 !min-w-10 !text-base">A</span>
              <span className="keycap !h-10 !min-w-10 !text-base">S</span>
              <span className="ml-2 text-sm text-ink-muted">
                Screenshot · Record
              </span>
            </div>
          </GlassCard>
        </div>

        <div className="mt-10 flex justify-center">
          <Button href="/support" variant="secondary">
            Full docs / FAQ
          </Button>
        </div>
      </div>
    </SiteShell>
  );
}
