"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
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
import { useAuth } from "@/components/AuthProvider";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [oauthNote, setOauthNote] = useState<string | null>(null);

  return (
    <SiteShell footer="bar">
      <div className="grid items-center gap-10 pb-12 pt-10 lg:grid-cols-2 lg:pt-14">
        <div className="relative min-h-[280px] lg:min-h-[420px]">
          <h1 className="max-w-md text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Welcome back.
          </h1>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-ink-soft">
            Sign in to sync sticky tiles, unlock Pro tools, and pick up where you
            left off.
          </p>

          <div className="relative mt-10 h-[220px] max-w-md">
            <div className="glass-strong absolute left-1/2 top-1/2 h-36 w-56 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[24px] sm:h-40 sm:w-64">
              <div
                className="h-full w-full"
                style={{
                  background:
                    "linear-gradient(135deg, #3a4a6b 0%, #c47a5a 45%, #e8b89a 70%, #7eb8c9 100%)",
                }}
              />
            </div>
            <FloatingTile
              className="absolute left-[8%] top-[10%]"
              tint="lavender"
              rotate={-12}
              delay={0.1}
              size="sm"
            >
              <Sun size={16} className="text-[#7B6BB8]" />
            </FloatingTile>
            <FloatingTile
              className="absolute right-[10%] top-[8%]"
              tint="purple"
              rotate={10}
              delay={0.2}
              size="sm"
            >
              <Flower2 size={16} className="text-[#8B6AD8]" />
            </FloatingTile>
            <FloatingTile
              className="absolute bottom-[8%] left-[12%]"
              tint="peach"
              rotate={-8}
              delay={0.3}
              size="sm"
            >
              <PenTool size={14} className="text-[#C4845A]" />
            </FloatingTile>
            <FloatingTile
              className="absolute bottom-[10%] right-[8%]"
              tint="mint"
              rotate={8}
              delay={0.4}
              size="sm"
            >
              <Sparkles size={14} className="text-[#3FA88A]" />
            </FloatingTile>
          </div>
        </div>

        <div className="glass-strong mx-auto w-full max-w-md rounded-[28px] p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-2.5">
            <StickyLogo size={28} />
            <span className="text-sm font-semibold">{SITE_NAME}</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-ink">Sign in</h2>
          <form
            className="mt-6 flex flex-col gap-3"
            onSubmit={(event) => {
              event.preventDefault();
              setPending(true);
              setError(null);
              void login(email, password).then((message) => {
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
              {pending ? "Signing in…" : "Sign in"}
            </Button>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <p className="text-xs text-ink-muted">
              Accounts are stored in this browser until Pro cloud sync ships.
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
            New here?{" "}
            <Link href="/signup" className="font-semibold text-ink underline-offset-2 hover:underline">
              Create account
            </Link>
          </p>
        </div>
      </div>
    </SiteShell>
  );
}
