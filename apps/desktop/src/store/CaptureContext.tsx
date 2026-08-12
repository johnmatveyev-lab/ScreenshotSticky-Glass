import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { createId } from "@/lib/id";
import { makeThumbnail } from "@/lib/media";
import { createCoastImageBlob } from "@/lib/seed";
import { createIdbStore, canUseIdb } from "./idb";
import { createMemoryStore } from "./memory";
import {
  stackPosition,
  tintForIndex,
  type CaptureKind,
  type CaptureRecord,
  type CaptureStoreApi,
} from "./types";

type CaptureUrls = {
  blobUrl: string;
  thumbUrl: string;
};

type CaptureContextValue = {
  ready: boolean;
  captures: CaptureRecord[];
  urls: Record<string, CaptureUrls>;
  addCapture: (input: {
    kind: CaptureKind;
    blob: Blob;
    width: number;
    height: number;
    caption?: string;
  }) => Promise<CaptureRecord>;
  updateCapture: (
    id: string,
    patch: Partial<Omit<CaptureRecord, "id" | "kind" | "createdAt">>,
    blob?: Blob,
  ) => Promise<void>;
  removeCapture: (id: string) => Promise<void>;
  moveCapture: (id: string, x: number, y: number) => Promise<void>;
  latest: (kind?: CaptureKind) => CaptureRecord | undefined;
};

const CaptureContext = createContext<CaptureContextValue | null>(null);

function createStore(): CaptureStoreApi {
  try {
    if (canUseIdb()) return createIdbStore();
  } catch {
    // fall through
  }
  return createMemoryStore();
}

export function CaptureProvider({ children }: { children: ReactNode }) {
  const store = useMemo(() => createStore(), []);
  const [ready, setReady] = useState(false);
  const [captures, setCaptures] = useState<CaptureRecord[]>([]);
  const [urls, setUrls] = useState<Record<string, CaptureUrls>>({});

  const hydrate = useCallback(async () => {
    const list = await store.list();
    const nextUrls: Record<string, CaptureUrls> = {};
    await Promise.all(
      list.map(async (record) => {
        const blob = await store.getBlob(record.id);
        const thumb = (await store.getThumb(record.id)) ?? blob;
        if (!blob || !thumb) return;
        nextUrls[record.id] = {
          blobUrl: URL.createObjectURL(blob),
          thumbUrl: URL.createObjectURL(thumb),
        };
      }),
    );
    setCaptures(list);
    setUrls((prev) => {
      Object.values(prev).forEach((entry) => {
        URL.revokeObjectURL(entry.blobUrl);
        URL.revokeObjectURL(entry.thumbUrl);
      });
      return nextUrls;
    });
    return list;
  }, [store]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const existing = await store.list();
        if (existing.length === 0) {
          const blob = await createCoastImageBlob();
          const thumb = await makeThumbnail(blob);
          const record: CaptureRecord = {
            id: createId(),
            kind: "image",
            createdAt: Date.now(),
            width: 1280,
            height: 720,
            caption: "Demo capture · Golden hour on the cliffs",
            tint: tintForIndex(0),
            ...stackPosition(0),
          };
          await store.put(record, blob, thumb);
        }
        if (!cancelled) {
          await hydrate();
          setReady(true);
        }
      } catch {
        if (!cancelled) setReady(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [hydrate, store]);

  const addCapture: CaptureContextValue["addCapture"] = useCallback(
    async ({ kind, blob, width, height, caption }) => {
      const list = await store.list();
      const record: CaptureRecord = {
        id: createId(),
        kind,
        createdAt: Date.now(),
        width,
        height,
        caption: caption ?? "",
        tint: tintForIndex(list.length),
        ...stackPosition(list.length),
      };
      const thumb = await makeThumbnail(blob);
      await store.put(record, blob, thumb);
      setCaptures(await store.list());
      setUrls((prev) => ({
        ...prev,
        [record.id]: {
          blobUrl: URL.createObjectURL(blob),
          thumbUrl: URL.createObjectURL(thumb),
        },
      }));
      return record;
    },
    [store],
  );

  const updateCapture: CaptureContextValue["updateCapture"] = useCallback(
    async (id, patch, blob) => {
      const thumb = blob ? await makeThumbnail(blob) : undefined;
      await store.patch(id, patch, blob, thumb);
      setCaptures(await store.list());
      if (blob && thumb) {
        setUrls((prev) => {
          const current = prev[id];
          if (current) {
            URL.revokeObjectURL(current.blobUrl);
            URL.revokeObjectURL(current.thumbUrl);
          }
          return {
            ...prev,
            [id]: {
              blobUrl: URL.createObjectURL(blob),
              thumbUrl: URL.createObjectURL(thumb),
            },
          };
        });
      }
    },
    [store],
  );

  const removeCapture: CaptureContextValue["removeCapture"] = useCallback(
    async (id) => {
      await store.remove(id);
      setCaptures(await store.list());
      setUrls((prev) => {
        const current = prev[id];
        if (current) {
          URL.revokeObjectURL(current.blobUrl);
          URL.revokeObjectURL(current.thumbUrl);
        }
        const next = { ...prev };
        delete next[id];
        return next;
      });
    },
    [store],
  );

  const moveCapture: CaptureContextValue["moveCapture"] = useCallback(
    async (id, x, y) => {
      setCaptures((prev) =>
        prev.map((item) => (item.id === id ? { ...item, x, y } : item)),
      );
      await store.patch(id, { x, y });
    },
    [store],
  );

  const latest = useCallback(
    (kind?: CaptureKind) => {
      const filtered = kind
        ? captures.filter((item) => item.kind === kind)
        : captures;
      return filtered[filtered.length - 1];
    },
    [captures],
  );

  const value = useMemo(
    () => ({
      ready,
      captures,
      urls,
      addCapture,
      updateCapture,
      removeCapture,
      moveCapture,
      latest,
    }),
    [ready, captures, urls, addCapture, updateCapture, removeCapture, moveCapture, latest],
  );

  return <CaptureContext.Provider value={value}>{children}</CaptureContext.Provider>;
}

export function useCaptures(): CaptureContextValue {
  const value = useContext(CaptureContext);
  if (!value) {
    throw new Error("useCaptures must be used within CaptureProvider");
  }
  return value;
}
