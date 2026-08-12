"use client";

import { Check, X } from "lucide-react";
import { Button } from "@/components/Button";
import { GlassCard } from "@/components/GlassCard";
import { SectionHeading } from "@/components/SectionHeading";
import { SiteShell } from "@/components/SiteShell";
import { MAC_DOWNLOAD_URL } from "@/lib/constants";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/ mo",
    cta: "Get started",
    href: MAC_DOWNLOAD_URL,
    external: true,
    popular: false,
    features: ["Basic features", "Community support"],
  },
  {
    name: "Pro",
    price: "$12",
    period: "/ mo",
    cta: "Upgrade to Pro",
    href: "/signup?plan=pro",
    external: false,
    popular: true,
    features: ["Everything in Free", "Advanced tools", "Priority support"],
  },
  {
    name: "Team",
    price: "$24",
    period: "/ mo",
    cta: "Create team",
    href: "/signup?plan=team",
    external: false,
    popular: false,
    features: ["Everything in Pro", "Admin controls", "Team workspaces"],
  },
];

const comparison = [
  { feature: "Screenshot capture", free: true, pro: true, team: true },
  { feature: "Cloud sync", free: false, pro: true, team: true },
  { feature: "AI captions", free: false, pro: true, team: true },
  { feature: "Video Studio", free: false, pro: true, team: true },
  { feature: "Admin controls", free: false, pro: false, team: true },
  { feature: "Team workspaces", free: false, pro: false, team: true },
];

function Cell({ ok }: { ok: boolean }) {
  return ok ? (
    <Check size={18} className="mx-auto text-[#2F9B6A]" strokeWidth={2.5} />
  ) : (
    <X size={18} className="mx-auto text-ink-muted/50" strokeWidth={2} />
  );
}

export default function PricingPage() {
  return (
    <SiteShell>
      <div className="pb-10 pt-12">
        <SectionHeading
          align="center"
          title="Simple, transparent pricing"
          subtitle="Start free. Upgrade when sticky tiles become part of how you work."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <div key={plan.name} className="relative">
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#5B8CFF] to-[#E879B8] px-3 py-1 text-xs font-semibold text-white shadow-md">
                  Popular
                </div>
              )}
              <GlassCard
                strong={plan.popular}
                delay={i * 0.06}
                className="h-full p-6 pt-8"
              >
                <h2 className="text-lg font-semibold text-ink">{plan.name}</h2>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-bold tracking-tight text-ink">
                    {plan.price}
                  </span>
                  <span className="text-sm text-ink-muted">{plan.period}</span>
                </div>
                <ul className="mt-5 space-y-2.5 text-sm text-ink-soft">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <Check size={15} className="text-ink" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-7">
                  <Button
                    href={plan.href}
                    external={plan.external}
                    className="w-full"
                    variant={plan.popular ? "primary" : "primary"}
                  >
                    {plan.cta}
                  </Button>
                </div>
              </GlassCard>
            </div>
          ))}
        </div>

        <GlassCard strong hover={false} className="mt-10 overflow-x-auto p-0" delay={0.15}>
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="border-b border-black/10">
                <th className="px-6 py-4 font-semibold text-ink">Features</th>
                <th className="px-4 py-4 text-center font-semibold text-ink">Free</th>
                <th className="px-4 py-4 text-center font-semibold text-ink">Pro</th>
                <th className="px-6 py-4 text-center font-semibold text-ink">Team</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.feature} className="border-b border-black/8 last:border-0">
                  <td className="px-6 py-3.5 text-ink-soft">{row.feature}</td>
                  <td className="px-4 py-3.5">
                    <Cell ok={row.free} />
                  </td>
                  <td className="px-4 py-3.5">
                    <Cell ok={row.pro} />
                  </td>
                  <td className="px-6 py-3.5">
                    <Cell ok={row.team} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </GlassCard>
      </div>
    </SiteShell>
  );
}
