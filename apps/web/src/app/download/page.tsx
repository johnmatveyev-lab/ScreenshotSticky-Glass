"use client";

import { Apple, Monitor, Sparkles } from "lucide-react";
import { Button } from "@/components/Button";
import { FloatingTile } from "@/components/FloatingTile";
import { GlassCard } from "@/components/GlassCard";
import { SectionHeading } from "@/components/SectionHeading";
import { SiteShell } from "@/components/SiteShell";
import { DownloadTrayIcon } from "@/components/icons";
import { MAC_DOWNLOAD_URL, SITE_VERSION } from "@/lib/constants";

export default function DownloadPage() {
  return (
    <SiteShell>
      <div className="relative pb-10 pt-12">
        <FloatingTile
          className="absolute right-6 top-8 hidden sm:flex"
          tint="peach"
          rotate={8}
          delay={0.1}
        >
          <Sparkles size={20} className="text-[#C4845A]" />
        </FloatingTile>

        <SectionHeading
          align="center"
          title="Download ScreenshotSticky"
          subtitle="Native glass UI for macOS today. Windows is on the way."
        />

        <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
          <GlassCard strong className="p-7" delay={0.05}>
            <div className="flex items-center gap-3">
              <div className="glass-tile flex h-12 w-12 items-center justify-center rounded-2xl">
                <Apple size={22} />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-ink">macOS</h2>
                <p className="text-sm text-ink-muted">Apple Silicon · v{SITE_VERSION}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Optimized for M-series Macs. Frosted sticky tiles, Image Studio,
              and Video Studio — ready in seconds.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-ink-soft">
              <li>• macOS 13 Ventura or later</li>
              <li>• Apple Silicon (arm64)</li>
              <li>• Global shortcuts A / S</li>
            </ul>
            <div className="mt-6">
              <Button
                href={MAC_DOWNLOAD_URL}
                external
                className="w-full"
                iconLeft={<DownloadTrayIcon size={16} />}
              >
                Download for Mac
              </Button>
            </div>
          </GlassCard>

          <GlassCard className="p-7" delay={0.12}>
            <div className="flex items-center gap-3">
              <div className="glass-tile flex h-12 w-12 items-center justify-center rounded-2xl">
                <Monitor size={22} />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-ink">Windows</h2>
                <p className="text-sm text-ink-muted">Coming soon</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              We&apos;re bringing sticky glass tiles to Windows. Same capture
              flow, same studios — same premium feel.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-ink-soft">
              <li>• Windows 11 (planned)</li>
              <li>• Region capture + recording</li>
              <li>• Join the waitlist via Support</li>
            </ul>
            <div className="mt-6">
              <Button href="/support" variant="secondary" className="w-full">
                Notify me
              </Button>
            </div>
          </GlassCard>
        </div>
      </div>
    </SiteShell>
  );
}
