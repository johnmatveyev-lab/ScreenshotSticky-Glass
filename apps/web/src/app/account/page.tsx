"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import { Button } from "@/components/Button";
import { GlassCard } from "@/components/GlassCard";
import { SectionHeading } from "@/components/SectionHeading";
import { SiteShell } from "@/components/SiteShell";
import { updatePlan, type PlanId } from "@/lib/auth";

export default function AccountPage() {
  const router = useRouter();
  const { session, ready, logout } = useAuth();

  if (!ready) {
    return (
      <SiteShell>
        <div className="py-20 text-sm text-ink-muted">Loading…</div>
      </SiteShell>
    );
  }

  if (!session) {
    return (
      <SiteShell>
        <div className="pb-12 pt-16">
          <SectionHeading
            title="Sign in to continue"
            subtitle="Your account lives in this browser until cloud sync ships."
          />
          <div className="mt-8 flex gap-3">
            <Button href="/login">Sign in</Button>
            <Button href="/signup" variant="secondary">
              Create account
            </Button>
          </div>
        </div>
      </SiteShell>
    );
  }

  const setPlan = (plan: PlanId) => {
    updatePlan(session.email, plan);
    router.refresh();
    window.location.reload();
  };

  return (
    <SiteShell>
      <div className="pb-12 pt-12">
        <SectionHeading
          title={`Hi, ${session.name}`}
          subtitle={`${session.email} · ${session.plan} plan`}
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <GlassCard className="p-6" hover={false}>
            <h2 className="text-lg font-semibold text-ink">Plan</h2>
            <p className="mt-2 text-sm text-ink-soft">
              Free captures stay on-device. Pro and Team unlock cloud sync when
              it ships — your selection is saved locally now.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {(["free", "pro", "team"] as const).map((plan) => (
                <Button
                  key={plan}
                  variant={session.plan === plan ? "primary" : "secondary"}
                  className="!px-4 !py-2 capitalize"
                  onClick={() => setPlan(plan)}
                >
                  {plan}
                </Button>
              ))}
            </div>
          </GlassCard>
          <GlassCard className="p-6" hover={false}>
            <h2 className="text-lg font-semibold text-ink">Downloads</h2>
            <p className="mt-2 text-sm text-ink-soft">
              Grab the native Mac app, or run the glass desktop UI from this
              monorepo with <code className="text-ink">pnpm desktop:dev</code>.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button href="/download">Download</Button>
              <Button href="/docs" variant="secondary">
                Docs
              </Button>
            </div>
          </GlassCard>
        </div>
        <div className="mt-8 flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={() => {
              logout();
              router.push("/");
            }}
          >
            Log out
          </Button>
          <Link href="/support" className="text-sm font-medium text-ink-soft hover:text-ink">
            Need help?
          </Link>
        </div>
      </div>
    </SiteShell>
  );
}
