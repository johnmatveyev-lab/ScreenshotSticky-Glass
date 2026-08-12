import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const pagesBase =
  process.env.GITHUB_PAGES_BASE_PATH ?? "ScreenshotSticky-Glass";
const basePath = isGitHubPages && pagesBase ? `/${pagesBase.replace(/^\/+|\/+$/g, "")}` : "";

const nextConfig: NextConfig = {
  ...(isGitHubPages
    ? {
        output: "export" as const,
        basePath,
        assetPrefix: basePath,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
