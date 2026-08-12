"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MAC_DOWNLOAD_URL, NAV_LINKS, SITE_NAME } from "@/lib/constants";
import { useAuth } from "./AuthProvider";
import { Button } from "./Button";
import { DownloadTrayIcon, StickyLogo } from "./icons";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isAuth = pathname === "/login" || pathname === "/signup";
  const { session } = useAuth();

  return (
    <header className="pointer-events-none sticky top-0 z-50 px-4 pt-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto mx-auto max-w-6xl"
      >
        <div className="glass-strong flex items-center justify-between gap-3 rounded-full px-3 py-2.5 pl-3.5 sm:px-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-full py-1 pr-2 transition-opacity hover:opacity-80"
          >
            <StickyLogo size={30} />
            <span className="text-[15px] font-semibold tracking-tight text-ink">
              {SITE_NAME}
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={[
                    "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-black/8 text-ink"
                      : "text-ink-soft hover:bg-black/5 hover:text-ink",
                  ].join(" ")}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {!isAuth && (
              <Link
                href={session ? "/account" : "/login"}
                className="hidden rounded-full px-3 py-1.5 text-sm font-medium text-ink-soft transition-colors hover:bg-black/5 hover:text-ink sm:inline-flex"
              >
                {session ? session.name.split(" ")[0] : "Login"}
              </Link>
            )}
            <Button
              href={MAC_DOWNLOAD_URL}
              external
              className="!px-4 !py-2 text-[13px]"
              iconRight={<DownloadTrayIcon size={14} />}
            >
              Get the app
            </Button>
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white/40 text-ink lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ opacity: 0, y: -8, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -8, height: 0 }}
              className="glass mt-2 overflow-hidden rounded-[22px] p-3 lg:hidden"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-black/5"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href={session ? "/account" : "/login"}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-black/5"
                >
                  {session ? "Account" : "Login"}
                </Link>
                {!session && (
                  <Link
                    href="/signup"
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-black/5"
                  >
                    Sign up
                  </Link>
                )}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
