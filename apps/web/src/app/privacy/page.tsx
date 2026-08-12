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
            default. The glass desktop app in this monorepo keeps captures in
            IndexedDB in your browser or Tauri webview. Nothing is uploaded
            unless you later enable Pro cloud sync.
          </p>
          <p>
            Marketing-site accounts created here are stored in this browser&apos;s
            localStorage (email, name, hashed password, plan). They are not sent
            to a ScreenshotSticky server today. Clear site data to delete them.
          </p>
          <p>
            Optional Pro cloud sync, when it ships, will be encrypted in transit
            and never used for advertising. We do not sell personal data.
          </p>
          <p>
            The native macOS app requests Screen Recording permission because
            capture cannot work without it. Accessibility and Input Monitoring
            are optional.
          </p>
          <p>
            Contact{" "}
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
