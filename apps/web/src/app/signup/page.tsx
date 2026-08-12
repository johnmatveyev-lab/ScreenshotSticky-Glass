"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import {
  Flower2,
  PenTool,
  Sparkles,
  Sun,
} from "lucide-react";
import { Button } from "@/components/Button";
import { FloatingTile } from "@/components/FloatingTile";
import { SiteShell } from "@/components/SiteShell";
import { GitHubIcon, StickyLogo } from "@/components/icons";
import { SITE_NAME } from "@/lib/constants";
import { isPlanId } from "@/lib/auth";
import { useAuth } from "@/components/AuthProvider";

function SignupForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const planParam = searchParams.get("plan");
  const plan = isPlanId(planParam) ? planParam : "free";
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [oauthNote, setOauthNote] = useState<string | null>(null);

  return (
    <SiteShell footer="bar">
      <div className="grid items-center gap-10 pb-12 pt-10 lg:grid-cols-2 lg:pt-14">
        <div className="relative min-h-[280px] lg:min-h-[460px]">
          <h1 className="max-w-md text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Capture that sticks.
          </h1>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-ink-soft">
            Screenshots and recordings become frosted sticky tiles on your Mac.
          </p>

          <div className="relative mt-10 h-[240px] max-w-lg">
            <div className="glass-strong absolute left-1/2 top-1/2 h-40 w-64 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[26px] sm:h-44 sm:w-72">
              <div
                className="h-full w-full"
                style={{
                  background:
                    "linear-gradient(135deg, #2f3f5c 0%, #b86a4a 40%, #f0c4a8 68%, #6aa8b8 100%)",
                }}
              />
            </div>
            <FloatingTile
              className="absolute left-[6%] top-[6%]"
              tint="lavender"
              rotate={-14}
              delay={0.1}
            >
              <Sun size={20} className="text-[#7B6BB8]" />
            </FloatingTile>
            <FloatingTile
              className="absolute right-[6%] top-[10%]"
              tint="purple"
              rotate={12}
              delay={0.2}
              size="sm"
            >
              <Flower2 size={16} className="text-[#8B6AD8]" />
            </FloatingTile>
            <FloatingTile
              className="absolute bottom-[6%] left-[10%]"
              tint="peach"
              rotate={-8}
              delay={0.3}
              size="sm"
            >
              <PenTool size={14} className="text-[#C4845A]" />
            </FloatingTile>
            <FloatingTile
              className="absolute bottom-[8%] right-[8%]"
              tint="mint"
              rotate={8}
              delay={0.4}
            >
              <Sparkles size={18} className="text-[#3FA88A]" />
            </FloatingTile>
          </div>
        </div>

        <div className="glass-strong mx-auto w-full max-w-md rounded-[28px] p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-2.5">
            <StickyLogo size={28} />
            <span className="text-sm font-semibold">{SITE_NAME}</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-ink">
            Create account
          </h2>
          {plan !== "free" && (
            <p className="mt-1 text-sm text-ink-muted">
              Selected plan: <span className="font-semibold text-ink">{plan}</span>
            </p>
          )}
          <form
            className="mt-6 flex flex-col gap-3"
            onSubmit={(event) => {
              event.preventDefault();
              setPending(true);
              setError(null);
              void register({ name, email, password, plan }).then((message) => {
                setPending(false);
                if (message) {
                  setError(message);
                  return;
                }
                router.push("/account");
              });
            }}
          >
            <label className="text-xs font-medium text-ink-muted">
              Name
              <input
                className="glass-input mt-1.5 w-full px-4 py-3 text-sm"
                placeholder="Alex Rivera"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>
            <label className="text-xs font-medium text-ink-muted">
              Email
              <input
                type="email"
                className="glass-input mt-1.5 w-full px-4 py-3 text-sm"
                placeholder="you@studio.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>
            <label className="text-xs font-medium text-ink-muted">
              Password
              <input
                type="password"
                className="glass-input mt-1.5 w-full px-4 py-3 text-sm"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>
            <Button type="submit" className="mt-2 w-full" disabled={pending}>
              {pending ? "Creating…" : "Create account"}
            </Button>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <p className="text-xs text-ink-muted">
              Local account on this device. Cloud sync is a Pro feature in progress.
            </p>
          </form>

          <div className="my-5 flex items-center gap-3 text-xs text-ink-muted">
            <div className="h-px flex-1 bg-black/10" />
            or continue with
            <div className="h-px flex-1 bg-black/10" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="secondary"
              className="w-full"
              iconLeft={<GitHubIcon size={15} />}
              onClick={() =>
                setOauthNote("GitHub and Apple sign-in ship with Pro cloud sync. Use email for now.")
              }
            >
              GitHub
            </Button>
            <Button
              variant="secondary"
              className="w-full"
              onClick={() =>
                setOauthNote("GitHub and Apple sign-in ship with Pro cloud sync. Use email for now.")
              }
            >
              Apple
            </Button>
          </div>
          {oauthNote && <p className="mt-3 text-xs text-ink-muted">{oauthNote}</p>}

          <p className="mt-6 text-center text-sm text-ink-soft">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-ink underline-offset-2 hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </SiteShell>
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={null}>
      <SignupForm />
    </Suspense>
  );
}
