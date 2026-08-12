import { describe, expect, it } from "vitest";
import { MAC_APP_FILENAME, MAC_DOWNLOAD_URL } from "./constants";

describe("Mac download URL", () => {
  it("serves the Apple Silicon zip from this site", () => {
    expect(MAC_APP_FILENAME).toBe("ScreenshotSticky-macOS-arm64.zip");
    expect(MAC_DOWNLOAD_URL).toMatch(/\/downloads\/ScreenshotSticky-macOS-arm64\.zip$/);
  });
});
