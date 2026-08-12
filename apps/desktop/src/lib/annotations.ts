import type { Point } from "./geometry";

export type AnnotationKind = "pen" | "rect" | "arrow" | "text";

export type Annotation =
  | {
      id: string;
      kind: "pen";
      points: Point[];
      color: string;
      width: number;
    }
  | {
      id: string;
      kind: "rect";
      start: Point;
      end: Point;
      color: string;
      width: number;
    }
  | {
      id: string;
      kind: "arrow";
      start: Point;
      end: Point;
      color: string;
      width: number;
    }
  | {
      id: string;
      kind: "text";
      at: Point;
      text: string;
      color: string;
      size: number;
    };

export const ANNOTATION_COLORS = ["#EF4444", "#0F0F0F", "#5B8CFF", "#FFFFFF"] as const;

export function drawAnnotation(
  ctx: CanvasRenderingContext2D,
  annotation: Annotation,
): void {
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  switch (annotation.kind) {
    case "pen": {
      if (annotation.points.length < 2) {
        const point = annotation.points[0];
        if (point) {
          ctx.fillStyle = annotation.color;
          ctx.beginPath();
          ctx.arc(point.x, point.y, annotation.width / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        break;
      }
      ctx.strokeStyle = annotation.color;
      ctx.lineWidth = annotation.width;
      ctx.beginPath();
      const first = annotation.points[0];
      if (!first) break;
      ctx.moveTo(first.x, first.y);
      for (let i = 1; i < annotation.points.length; i += 1) {
        const point = annotation.points[i];
        if (point) ctx.lineTo(point.x, point.y);
      }
      ctx.stroke();
      break;
    }
    case "rect": {
      ctx.strokeStyle = annotation.color;
      ctx.lineWidth = annotation.width;
      const x = Math.min(annotation.start.x, annotation.end.x);
      const y = Math.min(annotation.start.y, annotation.end.y);
      const w = Math.abs(annotation.end.x - annotation.start.x);
      const h = Math.abs(annotation.end.y - annotation.start.y);
      ctx.strokeRect(x, y, w, h);
      break;
    }
    case "arrow": {
      drawArrow(
        ctx,
        annotation.start.x,
        annotation.start.y,
        annotation.end.x,
        annotation.end.y,
        annotation.color,
        annotation.width,
      );
      break;
    }
    case "text": {
      ctx.fillStyle = annotation.color;
      ctx.font = `600 ${annotation.size}px Inter, system-ui, sans-serif`;
      ctx.fillText(annotation.text, annotation.at.x, annotation.at.y);
      break;
    }
    default: {
      const _exhaustive: never = annotation;
      return _exhaustive;
    }
  }
  ctx.restore();
}

export function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  width: number,
): void {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const head = 8 + width * 1.8;
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(
    x2 - head * Math.cos(angle - Math.PI / 6),
    y2 - head * Math.sin(angle - Math.PI / 6),
  );
  ctx.lineTo(
    x2 - head * Math.cos(angle + Math.PI / 6),
    y2 - head * Math.sin(angle + Math.PI / 6),
  );
  ctx.closePath();
  ctx.fill();
}

export function offsetAnnotation(annotation: Annotation, dx: number, dy: number): Annotation {
  switch (annotation.kind) {
    case "pen":
      return {
        ...annotation,
        points: annotation.points.map((point) => ({
          x: point.x - dx,
          y: point.y - dy,
        })),
      };
    case "rect":
    case "arrow":
      return {
        ...annotation,
        start: { x: annotation.start.x - dx, y: annotation.start.y - dy },
        end: { x: annotation.end.x - dx, y: annotation.end.y - dy },
      };
    case "text":
      return {
        ...annotation,
        at: { x: annotation.at.x - dx, y: annotation.at.y - dy },
      };
    default: {
      const _exhaustive: never = annotation;
      return _exhaustive;
    }
  }
}
