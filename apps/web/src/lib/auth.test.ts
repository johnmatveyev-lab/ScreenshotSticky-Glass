import { describe, expect, it } from "vitest";
import { hashPassword, isPlanId } from "./auth";

describe("isPlanId", () => {
  it("accepts known plans", () => {
    expect(isPlanId("pro")).toBe(true);
    expect(isPlanId("enterprise")).toBe(false);
  });
});

describe("hashPassword", () => {
  it("is stable and not plaintext", async () => {
    const hash = await hashPassword("screenshotsticky");
    expect(hash).toHaveLength(64);
    expect(hash).not.toContain("screenshotsticky");
    expect(await hashPassword("screenshotsticky")).toBe(hash);
  });
});
