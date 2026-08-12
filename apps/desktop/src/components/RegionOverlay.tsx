import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { isUsableRect, normalizeRect, type Rect, type Size } from "@/lib/geometry";

export type OverlayMode = "screenshot" | "record";

type RegionOverlayProps = {
  mode: OverlayMode;
  sourceUrl?: string;
  liveStream?: MediaStream | null;
  onCancel: () => void;
  onComplete: (rect: Rect, overlaySize: Size) => void;
};

export function RegionOverlay({
  mode,
  sourceUrl,
  liveStream,
  onCancel,
  onComplete,
}: RegionOverlayProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [draft, setDraft] = useState<Rect | null>(null);
  const origin = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !liveStream) return;
    video.srcObject = liveStream;
    void video.play();
    return () => {
      video.srcObject = null;
    };
  }, [liveStream]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCancel();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);

  const onPointerDown = useCallback((event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    origin.current = { x, y };
    setDraft({ x, y, width: 0, height: 0 });
    event.currentTarget.setPointerCapture(event.pointerId);
  }, []);

  const onPointerMove = useCallback((event: PointerEvent<HTMLDivElement>) => {
    if (!origin.current) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    setDraft(normalizeRect(origin.current.x, origin.current.y, x, y));
  }, []);

  const onPointerUp = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (!origin.current) return;
      const bounds = event.currentTarget.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      const rect = normalizeRect(origin.current.x, origin.current.y, x, y);
      origin.current = null;
      if (!isUsableRect(rect, 12)) {
        setDraft(null);
        return;
      }
      onComplete(rect, { width: bounds.width, height: bounds.height });
    },
    [onComplete],
  );

  return (
    <div className="absolute inset-0 z-50 bg-black/35">
      <div
        className="absolute inset-0 cursor-crosshair"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
      >
        {liveStream ? (
          <video
            ref={videoRef}
            className="pointer-events-none h-full w-full object-contain"
            muted
            playsInline
          />
        ) : sourceUrl ? (
          <img
            src={sourceUrl}
            alt=""
            className="pointer-events-none h-full w-full object-contain"
            draggable={false}
          />
        ) : (
          <div className="h-full w-full bg-black/40" />
        )}

        {draft && (
          <div
            className="pointer-events-none absolute border-2 border-white shadow-[0_0_0_9999px_rgba(0,0,0,0.35)]"
            style={{
              left: draft.x,
              top: draft.y,
              width: draft.width,
              height: draft.height,
            }}
          >
            <div className="absolute -top-6 left-0 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-medium text-white">
              {Math.round(draft.width)} × {Math.round(draft.height)}
            </div>
          </div>
        )}
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-6 flex justify-center">
        <div className="glass-strong pointer-events-auto rounded-full px-4 py-2 text-xs font-medium text-ink">
          {mode === "screenshot"
            ? "Drag a region to capture · Esc cancel"
            : "Drag a region to start recording · Esc cancel"}
        </div>
      </div>
    </div>
  );
}
