import { SiteShell } from "@/components/SiteShell";
import { SectionHeading } from "@/components/SectionHeading";
import { GlassCard } from "@/components/GlassCard";

export const metadata = {
  title: "Terms",
};

export default function TermsPage() {
  return (
    <SiteShell>
      <div className="pb-12 pt-12">
        <SectionHeading
          title="Terms"
          subtitle="Simple terms for a focused product."
        />
        <GlassCard className="mt-8 max-w-2xl space-y-4 p-6 text-sm leading-relaxed text-ink-soft" hover={false}>
          <p>
            By downloading or using ScreenshotSticky, you agree to use the software
            lawfully and respect the privacy of others when capturing screens.
            Do not capture content you are not allowed to record.
          </p>
          <p>
            The Free tier is provided as-is, without warranty. Paid plans (Pro
            $12 / Team $24 per month) renew until canceled. Features may evolve;
            the changelog describes material changes.
          </p>
          <p>
            The native macOS build is Apple Silicon only (macOS 14+ recommended).
            The glass desktop app in this repository is a Tauri 2 + web preview
            that can also run in a browser for development.
          </p>
          <p>
            Source is MIT-licensed. You may use, copy, and modify it. ScreenshotSticky
            and the glass design system remain product names of this project.
          </p>
        </GlassCard>
      </div>
    </SiteShell>
  );
}
