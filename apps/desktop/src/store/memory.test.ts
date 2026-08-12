import { describe, expect, it } from "vitest";
import { createMemoryStore } from "./memory";
import type { CaptureRecord } from "./types";

const record: CaptureRecord = {
  id: "one",
  kind: "image",
  createdAt: 1,
  x: 10,
  y: 20,
  rotate: 0,
  tint: "mint",
  width: 100,
  height: 80,
  caption: "hi",
};

describe("memory store", () => {
  it("round-trips captures", async () => {
    const store = createMemoryStore();
    const blob = new Blob(["abc"], { type: "image/png" });
    const thumb = new Blob(["t"], { type: "image/jpeg" });
    await store.put(record, blob, thumb);
    expect(await store.list()).toEqual([record]);
    expect(await store.getBlob("one")).toBe(blob);
    await store.patch("one", { x: 99, caption: "moved" });
    const listed = await store.list();
    expect(listed[0]?.x).toBe(99);
    expect(listed[0]?.caption).toBe("moved");
    await store.remove("one");
    expect(await store.list()).toEqual([]);
  });
});
