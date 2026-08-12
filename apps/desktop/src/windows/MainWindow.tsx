import { useCallback, useEffect, useRef, useState } from "react";
import {
  Flower2,
  Mountain,
  PenTool,
  Sparkles,
  Sun,
} from "lucide-react";
import { FloatingStickyTile, type StickyTileModel } from "@/components/FloatingStickyTile";
import { RegionOverlay, type OverlayMode } from "@/components/RegionOverlay";
import { StickyPanel } from "@/components/StickyPanel";
import { Toast } from "@/components/Toast";
import { WindowSwitcher } from "@/components/WindowSwitcher";
import {
  cropImageBlob,
  grabFrame,
  imageSize,
  pickMediaFile,
  requestDisplayStream,
  startRegionRecorder,
  stopStream,
  videoSize,
  type RegionRecorder,
} from "@/lib/media";
import { mapRect, type Rect, type Size } from "@/lib/geometry";
import { openStudioWindow } from "@/lib/windows";
import { useCaptures } from "@/store/CaptureContext";

const decorTiles: StickyTileModel[] = [
  {
    id: "decor-landscape",
    x: 920,
    y: 64,
    tint: "lavender",
    rotate: -10,
    kind: "decor",
    icon: <Mountain size={22} className="text-[#7B6BB8]" />,
  },
  {
    id: "decor-flower",
    x: 1100,
    y: 90,
    tint: "purple",
    rotate: 12,
    kind: "decor",
    icon: <Flower2 size={22} className="text-[#8B6AD8]" />,
  },
  {
    id: "decor-pen",
    x: 1180,
    y: 280,
    tint: "neutral",
    rotate: 8,
    kind: "decor",
    icon: <PenTool size={20} className="text-ink-muted" />,
  },
  {
    id: "decor-sun",
    x: 1040,
    y: 500,
    tint: "peach",
    rotate: -6,
    kind: "decor",
    icon: <Sun size={22} className="text-[#C4845A]" />,
  },
  {
    id: "decor-sparkles",
    x: 360,
    y: 560,
    tint: "mint",
    rotate: 10,
    kind: "decor",
    icon: <Sparkles size={22} className="text-[#3FA88A]" />,
  },
];

function DesktopChrome() {
  return (
    <>
      <div className="glass absolute left-[340px] top-[120px] z-0 h-[380px] w-[420px] overflow-hidden rounded-[18px] opacity-80">
        <div className="flex h-full">
          <div className="w-28 border-r border-black/10 bg-white/25 p-3 text-[11px] text-ink-muted">
            <div className="mb-3 font-semibold text-ink">Library</div>
            <div className="space-y-2">
              <div>Screenshots</div>
              <div>Stacks</div>
              <div>Activity</div>
              <div>Studios</div>
            </div>
          </div>
          <div className="flex-1 p-4">
            <div className="mb-3 text-xs font-semibold text-ink">Recent captures</div>
            <div className="space-y-2">
              {["Cliff sunrise", "Figma frame", "Slack thread"].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl bg-white/35 px-3 py-2 text-xs text-ink-soft"
                >
                  <div
                    className="h-8 w-12 rounded-md"
                    style={{
                      background:
                        "linear-gradient(135deg, #5B8CFF 0%, #FFD1B8 55%, #C1F0E0 100%)",
                    }}
                  />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="glass absolute right-[80px] top-[160px] z-0 h-[300px] w-[360px] overflow-hidden rounded-[18px] opacity-75">
        <div className="border-b border-black/10 px-4 py-2 text-xs font-semibold text-ink">
          ScreenshotSticky
        </div>
        <div className="flex h-[calc(100%-36px)] items-center justify-center text-sm text-ink-muted">
          Canvas
        </div>
      </div>
    </>
  );
}

type PickerState = {
  mode: OverlayMode;
  stream: MediaStream | null;
  freezeUrl: string | null;
  freezeBlob: Blob | null;
  sourceSize: Size;
};

export function MainWindow() {
  const { captures, urls, addCapture, moveCapture, removeCapture } = useCaptures();
  const [toast, setToast] = useState<string | null>(null);
  const [picker, setPicker] = useState<PickerState | null>(null);
  const [recording, setRecording] = useState(false);
  const recorderRef = useRef<RegionRecorder | null>(null);
  const recordStreamRef = useRef<MediaStream | null>(null);
  const [decor, setDecor] = useState(decorTiles);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 1800);
  }, []);

  const cleanupPicker = useCallback(() => {
    setPicker((current) => {
      if (current?.freezeUrl) URL.revokeObjectURL(current.freezeUrl);
      stopStream(current?.stream);
      return null;
    });
  }, []);

  const beginScreenshot = useCallback(async () => {
    try {
      const stream = await requestDisplayStream();
      const blob = await grabFrame(stream);
      stopStream(stream);
      const size = await imageSize(blob);
      setPicker({
        mode: "screenshot",
        stream: null,
        freezeUrl: URL.createObjectURL(blob),
        freezeBlob: blob,
        sourceSize: size,
      });
      showToast("Drag a region · Esc cancel");
    } catch {
      const file = await pickMediaFile("image/*");
      if (!file) {
        showToast("Capture cancelled");
        return;
      }
      const size = await imageSize(file);
      setPicker({
        mode: "screenshot",
        stream: null,
        freezeUrl: URL.createObjectURL(file),
        freezeBlob: file,
        sourceSize: size,
      });
    }
  }, [showToast]);

  const beginRecord = useCallback(async () => {
    if (recorderRef.current) {
      const blob = await recorderRef.current.stop();
      recorderRef.current = null;
      stopStream(recordStreamRef.current);
      recordStreamRef.current = null;
      setRecording(false);
      const size = await videoSize(blob);
      const record = await addCapture({
        kind: "video",
        blob,
        width: size.width,
        height: size.height,
        caption: "Screen recording",
      });
      showToast("Recording pinned");
      void openStudioWindow("video-studio", record.id);
      return;
    }
    try {
      const stream = await requestDisplayStream();
      recordStreamRef.current = stream;
      setPicker({
        mode: "record",
        stream,
        freezeUrl: null,
        freezeBlob: null,
        sourceSize: { width: 1280, height: 720 },
      });
      showToast("Drag a region to record");
    } catch {
      const file = await pickMediaFile("video/*");
      if (!file) {
        showToast("Record cancelled");
        return;
      }
      const size = await videoSize(file);
      const record = await addCapture({
        kind: "video",
        blob: file,
        width: size.width,
        height: size.height,
        caption: file.name,
      });
      showToast("Video imported");
      void openStudioWindow("video-studio", record.id);
    }
  }, [addCapture, showToast]);

  const onRegionComplete = useCallback(
    async (rect: Rect, overlaySize: Size) => {
      if (!picker) return;
      if (picker.mode === "screenshot" && picker.freezeBlob) {
        const mapped = mapRect(rect, overlaySize, picker.sourceSize);
        const cropped = await cropImageBlob(picker.freezeBlob, mapped, picker.sourceSize);
        const size = await imageSize(cropped);
        const record = await addCapture({
          kind: "image",
          blob: cropped,
          width: size.width,
          height: size.height,
        });
        cleanupPicker();
        showToast("Screenshot pinned");
        void openStudioWindow("image-studio", record.id);
        return;
      }
      if (picker.mode === "record" && picker.stream) {
        const video = document.createElement("video");
        video.srcObject = picker.stream;
        video.muted = true;
        await video.play();
        const sourceSize: Size = {
          width: video.videoWidth || overlaySize.width,
          height: video.videoHeight || overlaySize.height,
        };
        const mapped = mapRect(rect, overlaySize, sourceSize);
        recorderRef.current = startRegionRecorder(picker.stream, mapped, sourceSize);
        recordStreamRef.current = picker.stream;
        setPicker(null);
        setRecording(true);
        showToast("Recording… press S to stop");
      }
    },
    [addCapture, cleanupPicker, picker, showToast],
  );

  const importFile = useCallback(async () => {
    const file = await pickMediaFile("image/*,video/*");
    if (!file) return;
    if (file.type.startsWith("video/")) {
      const size = await videoSize(file);
      const record = await addCapture({
        kind: "video",
        blob: file,
        width: size.width,
        height: size.height,
        caption: file.name,
      });
      showToast("Video imported");
      void openStudioWindow("video-studio", record.id);
      return;
    }
    const size = await imageSize(file);
    const record = await addCapture({
      kind: "image",
      blob: file,
      width: size.width,
      height: size.height,
      caption: file.name,
    });
    showToast("Image imported");
    void openStudioWindow("image-studio", record.id);
  }, [addCapture, showToast]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement ||
        picker
      ) {
        return;
      }
      const key = event.key.toLowerCase();
      if (key === "a") {
        event.preventDefault();
        void beginScreenshot();
      }
      if (key === "s") {
        event.preventDefault();
        void beginRecord();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [beginRecord, beginScreenshot, picker]);

  useEffect(() => {
    const onDrop = (event: DragEvent) => {
      event.preventDefault();
      const file = event.dataTransfer?.files[0];
      if (!file) return;
      void (async () => {
        if (file.type.startsWith("video/")) {
          const size = await videoSize(file);
          await addCapture({
            kind: "video",
            blob: file,
            width: size.width,
            height: size.height,
            caption: file.name,
          });
          showToast("Video dropped");
          return;
        }
        if (file.type.startsWith("image/")) {
          const size = await imageSize(file);
          await addCapture({
            kind: "image",
            blob: file,
            width: size.width,
            height: size.height,
            caption: file.name,
          });
          showToast("Image dropped");
        }
      })();
    };
    const onDragOver = (event: DragEvent) => event.preventDefault();
    window.addEventListener("drop", onDrop);
    window.addEventListener("dragover", onDragOver);
    return () => {
      window.removeEventListener("drop", onDrop);
      window.removeEventListener("dragover", onDragOver);
    };
  }, [addCapture, showToast]);

  const last = captures[captures.length - 1];
  const lastUrls = last ? urls[last.id] : undefined;

  return (
    <div className="mesh-gradient relative h-full w-full overflow-hidden">
      <DesktopChrome />
      <StickyPanel
        previewUrl={lastUrls?.thumbUrl}
        previewLabel={
          last
            ? `${Math.round(last.width)} × ${Math.round(last.height)}`
            : "Live preview"
        }
        recording={recording}
        onScreenshot={() => void beginScreenshot()}
        onRecord={() => void beginRecord()}
        onImport={() => void importFile()}
        onOpenPreview={() => {
          if (!last) return;
          void openStudioWindow(
            last.kind === "video" ? "video-studio" : "image-studio",
            last.id,
          );
        }}
      />

      {decor.map((tile) => (
        <FloatingStickyTile
          key={tile.id}
          tile={tile}
          onMove={(id, x, y) => {
            setDecor((prev) => prev.map((item) => (item.id === id ? { ...item, x, y } : item)));
          }}
        />
      ))}

      {captures.map((capture) => (
        <FloatingStickyTile
          key={capture.id}
          tile={{
            id: capture.id,
            x: capture.x,
            y: capture.y,
            tint: capture.tint,
            rotate: capture.rotate,
            thumbnailUrl: urls[capture.id]?.thumbUrl,
            kind: capture.kind,
          }}
          onMove={(id, x, y) => void moveCapture(id, x, y)}
          onOpen={(id) => {
            const item = captures.find((entry) => entry.id === id);
            if (!item) return;
            void openStudioWindow(
              item.kind === "video" ? "video-studio" : "image-studio",
              item.id,
            );
          }}
          onRemove={(id) => void removeCapture(id)}
        />
      ))}

      {picker && (
        <RegionOverlay
          mode={picker.mode}
          sourceUrl={picker.freezeUrl ?? undefined}
          liveStream={picker.stream}
          onCancel={cleanupPicker}
          onComplete={(rect, size) => void onRegionComplete(rect, size)}
        />
      )}

      {toast && <Toast message={toast} />}
      <WindowSwitcher />
    </div>
  );
}
