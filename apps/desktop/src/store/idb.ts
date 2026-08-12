import type { CaptureRecord, CaptureStoreApi } from "./types";

const DB_NAME = "screenshotsticky-glass";
const DB_VERSION = 1;
const META = "meta";
const BLOBS = "blobs";

type BlobRow = {
  id: string;
  blob: Blob;
  thumb: Blob;
};

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(META)) {
        db.createObjectStore(META, { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains(BLOBS)) {
        db.createObjectStore(BLOBS, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("idb open failed"));
  });
}

function req<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("idb request failed"));
  });
}

export function createIdbStore(): CaptureStoreApi {
  const dbPromise = openDb();

  return {
    async list() {
      const db = await dbPromise;
      const tx = db.transaction(META, "readonly");
      const rows = await req(tx.objectStore(META).getAll() as IDBRequest<CaptureRecord[]>);
      return rows.sort((a, b) => a.createdAt - b.createdAt);
    },
    async getBlob(id) {
      const db = await dbPromise;
      const tx = db.transaction(BLOBS, "readonly");
      const row = await req(tx.objectStore(BLOBS).get(id) as IDBRequest<BlobRow | undefined>);
      return row?.blob;
    },
    async getThumb(id) {
      const db = await dbPromise;
      const tx = db.transaction(BLOBS, "readonly");
      const row = await req(tx.objectStore(BLOBS).get(id) as IDBRequest<BlobRow | undefined>);
      return row?.thumb;
    },
    async put(record, blob, thumb) {
      const db = await dbPromise;
      const tx = db.transaction([META, BLOBS], "readwrite");
      tx.objectStore(META).put(record);
      tx.objectStore(BLOBS).put({ id: record.id, blob, thumb } satisfies BlobRow);
      await new Promise<void>((resolve, reject) => {
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error ?? new Error("idb put failed"));
      });
    },
    async patch(id, patch, blob, thumb) {
      const db = await dbPromise;
      const tx = db.transaction([META, BLOBS], "readwrite");
      const current = await req(
        tx.objectStore(META).get(id) as IDBRequest<CaptureRecord | undefined>,
      );
      if (!current) return;
      tx.objectStore(META).put({ ...current, ...patch });
      if (blob || thumb) {
        const row = await req(
          tx.objectStore(BLOBS).get(id) as IDBRequest<BlobRow | undefined>,
        );
        tx.objectStore(BLOBS).put({
          id,
          blob: blob ?? row?.blob ?? new Blob(),
          thumb: thumb ?? row?.thumb ?? new Blob(),
        } satisfies BlobRow);
      }
      await new Promise<void>((resolve, reject) => {
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error ?? new Error("idb patch failed"));
      });
    },
    async remove(id) {
      const db = await dbPromise;
      const tx = db.transaction([META, BLOBS], "readwrite");
      tx.objectStore(META).delete(id);
      tx.objectStore(BLOBS).delete(id);
      await new Promise<void>((resolve, reject) => {
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error ?? new Error("idb remove failed"));
      });
    },
  };
}

export function canUseIdb(): boolean {
  return typeof indexedDB !== "undefined";
}
