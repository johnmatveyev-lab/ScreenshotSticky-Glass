"use client";

import {
  Apple,
  Layers,
  Keyboard,
  PenTool,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/Button";
import { GlassCard } from "@/components/GlassCard";
import { HeroComposition } from "@/components/HeroComposition";
import { SiteShell } from "@/components/SiteShell";
import { DownloadTrayIcon, GitHubIcon } from "@/components/icons";
import { GITHUB_REPO_URL, MAC_DOWNLOAD_URL } from "@/lib/constants";

const features = [
  {
    title: "Sticky, not buried",
    body: "Floating tiles that stack, drag, and double-click to edit.",
    icon: Layers,
  },
  {
    title: "Box it. Capture it.",
    body: "Two keys. Press A to drag for screenshots. Press S for recordings.",
    icon: Keyboard,
  },
  {
    title: "Studios built-in",
    body: "Pen, crop, AI captions, and export — Image Studio + Video Studio.",
    icon: PenTool,
  },
  {
    title: "Frosted chrome",
    body: "macOS Glass UI. Apple Silicon native.",
    icon: Apple,
  },
];

export default function HomePage() {
  return (
    <SiteShell footer="pill">
      <section className="grid items-center gap-10 pb-16 pt-10 lg:grid-cols-2 lg:gap-8 lg:pb-20 lg:pt-14">
        <div className="relative z-10 max-w-xl">
          <h1 className="text-balance text-5xl font-bold tracking-tight text-ink sm:text-6xl md:text-[4.25rem] md:leading-[1.02]">
            Capture that sticks.
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-ink-soft sm:text-lg">
            Screenshots and recordings become frosted sticky tiles on your Mac.
            Always on top. Always within reach. Drag them into Slack, Figma, or
            anywhere.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              href={MAC_DOWNLOAD_URL}
              external
              iconLeft={<DownloadTrayIcon size={16} />}
              iconRight={<Sparkles size={14} />}
            >
              Download for Mac
            </Button>
            <Button
              href={GITHUB_REPO_URL}
              external
              variant="secondary"
              iconLeft={<GitHubIcon size={16} />}
            >
              View on GitHub
            </Button>
          </div>
        </div>

        <HeroComposition />
      </section>

      <section className="grid gap-4 pb-10 sm:grid-cols-2">
        {features.map((feature, i) => {
          const Icon = feature.icon;
          return (
            <GlassCard key={feature.title} delay={i * 0.06} className="p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <div className="glass-tile flex h-12 w-12 shrink-0 items-center justify-center rounded-full">
                  <Icon size={20} className="text-ink" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold tracking-tight text-ink">
                    {feature.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                    {feature.body}
                  </p>
                </div>
              </div>
            </GlassCard>
          );
        })}
      </section>
    </SiteShell>
  );
}
