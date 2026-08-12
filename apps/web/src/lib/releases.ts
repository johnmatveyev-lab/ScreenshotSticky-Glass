export type ReleaseAsset = {
  name: string;
  browser_download_url: string;
};

/**
 * Prefer an Apple Silicon installer from a GitHub release, then any macOS zip.
 */
export function pickMacDownloadAsset(
  assets: ReleaseAsset[],
): ReleaseAsset | null {
  const ranked = [
    (name: string) =>
      name.endsWith(".dmg") && /aarch64|arm64|universal/i.test(name),
    (name: string) => name.endsWith(".dmg"),
    (name: string) => /macos-arm64/i.test(name) && name.endsWith(".zip"),
    (name: string) =>
      name.endsWith(".app.tar.gz") && /aarch64|arm64/i.test(name),
    (name: string) => /mac/i.test(name) && name.endsWith(".zip"),
  ];

  for (const test of ranked) {
    const hit = assets.find((asset) => test(asset.name));
    if (hit) return hit;
  }

  return null;
}
