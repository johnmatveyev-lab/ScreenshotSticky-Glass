import type { TileTint } from "@/components/FloatingStickyTile";

export type CaptureKind = "image" | "video";

export type CaptureRecord = {
  id: string;
  kind: CaptureKind;
  createdAt: number;
  x: number;
  y: number;
  rotate: number;
  tint: TileTint;
  width: number;
  height: number;
  caption: string;
};

export type CaptureStoreApi = {
  list(): Promise<CaptureRecord[]>;
  getBlob(id: string): Promise<Blob | undefined>;
  getThumb(id: string): Promise<Blob | undefined>;
  put(record: CaptureRecord, blob: Blob, thumb: Blob): Promise<void>;
  patch(
    id: string,
    patch: Partial<Omit<CaptureRecord, "id" | "kind" | "createdAt">>,
    blob?: Blob,
    thumb?: Blob,
  ): Promise<void>;
  remove(id: string): Promise<void>;
};

export const TILE_TINTS: TileTint[] = [
  "lavender",
  "purple",
  "peach",
  "mint",
  "blue",
  "neutral",
];

export function tintForIndex(index: number): TileTint {
  const tint = TILE_TINTS[index % TILE_TINTS.length];
  return tint ?? "lavender";
}

export function stackPosition(index: number): { x: number; y: number; rotate: number } {
  const col = index % 3;
  const row = Math.floor(index / 3);
  return {
    x: 340 + col * 170,
    y: 72 + row * 120,
    rotate: [-8, 10, -4, 7, -11, 6][index % 6] ?? 0,
  };
}
