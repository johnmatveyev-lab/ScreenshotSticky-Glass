"use client";

import { useMemo, useState } from "react";
import { Mail, Search } from "lucide-react";
import { Button } from "@/components/Button";
import { GlassCard } from "@/components/GlassCard";
import { SectionHeading } from "@/components/SectionHeading";
import { SiteShell } from "@/components/SiteShell";

const faqs = [
  {
    q: "How do I capture a screenshot?",
    a: "Press A, then drag to select a region. A frosted sticky tile appears instantly on your desktop.",
  },
  {
    q: "How do I start a recording?",
    a: "Press S and drag to define the capture area. Stop from the menu bar or the sticky tile controls.",
  },
  {
    q: "Where do sticky tiles go?",
    a: "Tiles float above your windows. Drag them anywhere, stack them, or double-click to open Image or Video Studio.",
  },
  {
    q: "Does ScreenshotSticky upload my captures?",
    a: "Free captures stay local by default. Pro cloud sync is optional and encrypted in transit.",
  },
  {
    q: "Which Macs are supported?",
    a: "Apple Silicon Macs running macOS 13 Ventura or later. Intel support is not included in the current build.",
  },
  {
    q: "How do I get Windows?",
    a: "Windows is coming soon. Reach out below and we’ll notify you when the first build is ready.",
  },
];

export default function SupportPage() {
  const [query, setQuery] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return faqs;
    return faqs.filter(
      (item) =>
        item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <SiteShell>
      <div className="pb-10 pt-12">
        <SectionHeading
          align="center"
          title="Help & support"
          subtitle="Search common questions, or send us a note. We’re here to keep your tiles sticky."
        />

        <div className="relative mx-auto mt-10 max-w-2xl">
          <Search
            size={18}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search FAQs…"
            className="glass-input w-full py-3.5 pl-11 pr-4 text-sm"
            aria-label="Search FAQs"
          />
        </div>

        <div className="mx-auto mt-8 flex max-w-2xl flex-col gap-3">
          {filtered.length === 0 && (
            <GlassCard className="p-5 text-sm text-ink-muted" hover={false}>
              No matches. Try another keyword or contact us below.
            </GlassCard>
          )}
          {filtered.map((item, i) => (
            <GlassCard key={item.q} delay={i * 0.04} className="p-5">
              <h2 className="text-base font-semibold text-ink">{item.q}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {item.a}
              </p>
            </GlassCard>
          ))}
        </div>

        <GlassCard strong className="mx-auto mt-12 max-w-2xl p-6 sm:p-8" delay={0.1}>
          <div className="mb-5 flex items-center gap-2">
            <Mail size={18} />
            <h2 className="text-lg font-semibold text-ink">Contact us</h2>
          </div>
          {sent ? (
            <p className="text-sm text-ink-soft">
              Thanks — your message is ready to send. Email us at{" "}
              <a
                className="font-medium underline underline-offset-2"
                href="mailto:support@screenshotsticky.com"
              >
                support@screenshotsticky.com
              </a>
              .
            </p>
          ) : (
            <form
              className="flex flex-col gap-3"
              onSubmit={(event) => {
                event.preventDefault();
                const subject = encodeURIComponent(`ScreenshotSticky support from ${name}`);
                const body = encodeURIComponent(`${message}\n\n— ${name} <${email}>`);
                window.location.href = `mailto:support@screenshotsticky.com?subject=${subject}&body=${body}`;
                try {
                  const existing = window.localStorage.getItem("ss-glass-tickets");
                  const tickets = existing ? (JSON.parse(existing) as unknown[]) : [];
                  tickets.push({ name, email, message, at: Date.now() });
                  window.localStorage.setItem("ss-glass-tickets", JSON.stringify(tickets));
                } catch {
                  // ignore quota
                }
                setSent(true);
              }}
            >
              <input
                className="glass-input px-4 py-3 text-sm"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <input
                type="email"
                className="glass-input px-4 py-3 text-sm"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <textarea
                className="glass-input min-h-[120px] resize-y px-4 py-3 text-sm"
                placeholder="How can we help?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
              <Button type="submit" className="mt-2 self-start">
                Send message
              </Button>
            </form>
          )}
        </GlassCard>
      </div>
    </SiteShell>
  );
}
