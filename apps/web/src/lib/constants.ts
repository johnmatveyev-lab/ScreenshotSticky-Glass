export const SITE_NAME = "ScreenshotSticky";
export const SITE_TAGLINE = "Capture. Pin. Create. Share.";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://screenshotsticky.com";
export const SITE_VERSION = "1.2.0";

export const MAC_DOWNLOAD_URL =
  "https://github.com/johnmatveyev-lab/ScreenshotSticky/releases/latest/download/ScreenshotSticky-macOS-arm64.zip";

export const GITHUB_REPO_URL =
  "https://github.com/johnmatveyev-lab/ScreenshotSticky";

export const NAV_LINKS = [
  { href: "/features", label: "Features" },
  { href: "/download", label: "Download" },
  { href: "/pricing", label: "Pricing" },
  { href: "/docs", label: "Docs" },
  { href: "/changelog", label: "Changelog" },
  { href: "/about", label: "About" },
  { href: "/support", label: "Support" },
] as const;

export const FOOTER_LINKS = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/support", label: "Support" },
] as const;
