import { describe, expect, it } from "vitest";
import { splitClipAt, totalDuration, type VideoClip } from "./video-export";

describe("splitClipAt", () => {
  it("splits the clip that contains the playhead", () => {
    const clips: VideoClip[] = [{ id: "a", start: 0, end: 10 }];
    const next = splitClipAt(clips, 4, () => "b");
    expect(next).toEqual([
      { id: "a", start: 0, end: 4 },
      { id: "b", start: 4, end: 10 },
    ]);
    expect(totalDuration(next)).toBe(10);
  });

  it("ignores edges", () => {
    const clips: VideoClip[] = [{ id: "a", start: 0, end: 10 }];
    expect(splitClipAt(clips, 0, () => "b")).toEqual(clips);
  });
});
