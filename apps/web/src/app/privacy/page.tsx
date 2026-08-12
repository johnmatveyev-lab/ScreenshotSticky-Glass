import { SiteShell } from "@/components/SiteShell";
import { SectionHeading } from "@/components/SectionHeading";
import { GlassCard } from "@/components/GlassCard";

export const metadata = {
  title: "Privacy",
};

export default function PrivacyPage() {
  return (
    <SiteShell>
      <div className="pb-12 pt-12">
        <SectionHeading
          title="Privacy"
          subtitle="Your captures stay yours. We design for local-first workflows."
        />
        <GlassCard className="mt-8 max-w-2xl space-y-4 p-6 text-sm leading-relaxed text-ink-soft" hover={false}>
          <p>
            ScreenshotSticky stores screenshots and recordings on your device by
            default. Optional Pro cloud sync is encrypted in transit and never
            used for advertising.
          </p>
          <p>
            Account data (name, email) is used only to provide the service and
            communicate product updates you opt into. Contact{" "}
            <a className="font-medium text-ink underline" href="mailto:support@screenshotsticky.com">
              support@screenshotsticky.com
            </a>{" "}
            for data requests.
          </p>
        </GlassCard>
      </div>
    </SiteShell>
  );
}
