import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { createId } from "@/lib/id";
import {
  drawAnnotation,
  type Annotation,
  type AnnotationKind,
} from "@/lib/annotations";
import { filterCss, type FilterState } from "@/lib/filters";
import {
  fitContain,
  isUsableRect,
  localToImage,
  normalizeRect,
  type Point,
  type Rect,
} from "@/lib/geometry";
import { canvasToBlob } from "@/lib/media";

export type StudioTool = AnnotationKind | "crop" | "move";

type ImageCanvasProps = {
  imageUrl: string;
  tool: StudioTool;
  color: string;
  filters: FilterState;
  textDraft: string;
  annotations: Annotation[];
  onAnnotationsChange: (next: Annotation[]) => void;
  cropRect: Rect | null;
  onCropRectChange: (rect: Rect | null) => void;
};

export function ImageCanvas({
  imageUrl,
  tool,
  color,
  filters,
  textDraft,
  annotations,
  onAnnotationsChange,
  cropRect,
  onCropRectChange,
}: ImageCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const [imageSize, setImageSize] = useState({ width: 1280, height: 720 });
  const [box, setBox] = useState({ width: 800, height: 500 });
  const drawing = useRef<Annotation | null>(null);
  const cropOrigin = useRef<Point | null>(null);

  useEffect(() => {
    const image = new Image();
    image.onload = () => {
      imageRef.current = image;
      setImageSize({ width: image.naturalWidth, height: image.naturalHeight });
    };
    image.src = imageUrl;
  }, [imageUrl]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;
    const sync = () => {
      const next = { width: parent.clientWidth, height: parent.clientHeight };
      setBox(next);
      canvas.width = next.width;
      canvas.height = next.height;
    };
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(parent);
    return () => observer.disconnect();
  }, []);

  const fitted = fitContain(imageSize, box);

  const paint = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const image = imageRef.current;
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!image) return;
    ctx.save();
    ctx.filter = filterCss(filters);
    ctx.drawImage(image, fitted.x, fitted.y, fitted.width, fitted.height);
    ctx.restore();
    ctx.save();
    ctx.translate(fitted.x, fitted.y);
    ctx.scale(fitted.scale, fitted.scale);
    const draft = drawing.current;
    const all = draft ? [...annotations, draft] : annotations;
    all.forEach((annotation) => drawAnnotation(ctx, annotation));
    ctx.restore();
    if (cropRect && tool === "crop") {
      ctx.save();
      ctx.strokeStyle = "rgba(255,255,255,0.95)";
      ctx.setLineDash([6, 4]);
      ctx.lineWidth = 1.5;
      const x = fitted.x + cropRect.x * fitted.scale;
      const y = fitted.y + cropRect.y * fitted.scale;
      ctx.strokeRect(x, y, cropRect.width * fitted.scale, cropRect.height * fitted.scale);
      ctx.restore();
    }
  }, [annotations, cropRect, filters, fitted, tool]);

  useEffect(() => {
    paint();
  }, [paint, imageSize, box]);

  const toImagePoint = (event: PointerEvent<HTMLCanvasElement>): Point => {
    const bounds = event.currentTarget.getBoundingClientRect();
    return localToImage(
      { x: event.clientX - bounds.left, y: event.clientY - bounds.top },
      fitted,
    );
  };

  const onPointerDown = (event: PointerEvent<HTMLCanvasElement>) => {
    if (tool === "move") return;
    const point = toImagePoint(event);
    event.currentTarget.setPointerCapture(event.pointerId);
    if (tool === "crop") {
      cropOrigin.current = point;
      onCropRectChange({ x: point.x, y: point.y, width: 0, height: 0 });
      return;
    }
    if (tool === "text") {
      const annotation: Annotation = {
        id: createId(),
        kind: "text",
        at: point,
        text: textDraft.trim() || "Caption",
        color,
        size: 36,
      };
      onAnnotationsChange([...annotations, annotation]);
      return;
    }
    if (tool === "pen") {
      drawing.current = {
        id: createId(),
        kind: "pen",
        points: [point],
        color,
        width: 4,
      };
    } else if (tool === "rect" || tool === "arrow") {
      drawing.current = {
        id: createId(),
        kind: tool,
        start: point,
        end: point,
        color,
        width: tool === "arrow" ? 4 : 3,
      };
    }
    paint();
  };

  const onPointerMove = (event: PointerEvent<HTMLCanvasElement>) => {
    const point = toImagePoint(event);
    if (tool === "crop" && cropOrigin.current) {
      onCropRectChange(
        normalizeRect(cropOrigin.current.x, cropOrigin.current.y, point.x, point.y),
      );
      return;
    }
    const current = drawing.current;
    if (!current) return;
    if (current.kind === "pen") {
      drawing.current = {
        ...current,
        points: [...current.points, point],
      };
    } else if (current.kind === "rect" || current.kind === "arrow") {
      drawing.current = { ...current, end: point };
    }
    paint();
  };

  const onPointerUp = () => {
    cropOrigin.current = null;
    const current = drawing.current;
    drawing.current = null;
    if (!current) return;
    onAnnotationsChange([...annotations, current]);
  };

  return (
    <canvas
      ref={canvasRef}
      className="h-full w-full touch-none"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
    />
  );
}

export async function exportAnnotatedImage(input: {
  imageUrl: string;
  annotations: Annotation[];
  filters: FilterState;
  cropRect: Rect | null;
}): Promise<{ blob: Blob; width: number; height: number }> {
  const image = await loadImage(input.imageUrl);
  const crop =
    input.cropRect && isUsableRect(input.cropRect, 4)
      ? input.cropRect
      : { x: 0, y: 0, width: image.naturalWidth, height: image.naturalHeight };
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(crop.width));
  canvas.height = Math.max(1, Math.round(crop.height));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unsupported");
  ctx.filter = filterCss(input.filters);
  ctx.drawImage(
    image,
    crop.x,
    crop.y,
    crop.width,
    crop.height,
    0,
    0,
    canvas.width,
    canvas.height,
  );
  ctx.filter = "none";
  ctx.save();
  ctx.translate(-crop.x, -crop.y);
  input.annotations.forEach((annotation) => drawAnnotation(ctx, annotation));
  ctx.restore();
  return {
    blob: await canvasToBlob(canvas, "image/png"),
    width: canvas.width,
    height: canvas.height,
  };
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Image failed to load"));
    image.src = url;
  });
}
