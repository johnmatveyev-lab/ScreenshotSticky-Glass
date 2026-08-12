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
          </p>
          <p>
            The Free tier is provided as-is. Paid plans renew monthly until
            canceled. Features may evolve; changelog notes describe material
            changes.
          </p>
        </GlassCard>
      </div>
    </SiteShell>
  );
}
