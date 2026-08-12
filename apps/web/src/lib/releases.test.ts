import { describe, expect, it } from "vitest";
import { pickMacDownloadAsset } from "./releases";

describe("pickMacDownloadAsset", () => {
  it("prefers an Apple Silicon dmg over a zip", () => {
    const picked = pickMacDownloadAsset([
      {
        name: "ScreenshotSticky-macOS-arm64.zip",
        browser_download_url: "https://example.com/app.zip",
      },
      {
        name: "ScreenshotSticky_1.3.1_aarch64.dmg",
        browser_download_url: "https://example.com/app.dmg",
      },
    ]);

    expect(picked?.name).toBe("ScreenshotSticky_1.3.1_aarch64.dmg");
  });

  it("falls back to the native macOS zip", () => {
    const picked = pickMacDownloadAsset([
      {
        name: "notes.txt",
        browser_download_url: "https://example.com/notes.txt",
      },
      {
        name: "ScreenshotSticky-macOS-arm64.zip",
        browser_download_url: "https://example.com/app.zip",
      },
    ]);

    expect(picked?.browser_download_url).toBe("https://example.com/app.zip");
  });

  it("returns null when nothing is a Mac build", () => {
    expect(
      pickMacDownloadAsset([
        {
          name: "checksums.txt",
          browser_download_url: "https://example.com/checksums.txt",
        },
      ]),
    ).toBeNull();
  });
});
