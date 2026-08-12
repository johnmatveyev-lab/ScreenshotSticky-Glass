import type { CaptureRecord, CaptureStoreApi } from "./types";

type Entry = {
  record: CaptureRecord;
  blob: Blob;
  thumb: Blob;
};

export function createMemoryStore(
  initial: Entry[] = [],
): CaptureStoreApi {
  const entries = new Map<string, Entry>(
    initial.map((entry) => [entry.record.id, entry]),
  );

  return {
    async list() {
      return [...entries.values()]
        .map((entry) => entry.record)
        .sort((a, b) => a.createdAt - b.createdAt);
    },
    async getBlob(id) {
      return entries.get(id)?.blob;
    },
    async getThumb(id) {
      return entries.get(id)?.thumb;
    },
    async put(record, blob, thumb) {
      entries.set(record.id, { record, blob, thumb });
    },
    async patch(id, patch, blob, thumb) {
      const current = entries.get(id);
      if (!current) return;
      entries.set(id, {
        record: { ...current.record, ...patch },
        blob: blob ?? current.blob,
        thumb: thumb ?? current.thumb,
      });
    },
    async remove(id) {
      entries.delete(id);
    },
  };
}
