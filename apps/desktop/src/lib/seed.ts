import { canvasToBlob, pickRecorderMime } from "./media";

export async function createCoastImageBlob(
  width = 1280,
  height = 720,
): Promise<Blob> {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unsupported");
  const fill = ctx.createLinearGradient(0, 0, width, height);
  fill.addColorStop(0, "#2f3f5c");
  fill.addColorStop(0.38, "#b86a4a");
  fill.addColorStop(0.68, "#f0c4a8");
  fill.addColorStop(1, "#6aa8b8");
  ctx.fillStyle = fill;
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "rgba(255,255,255,0.18)";
  ctx.beginPath();
  ctx.ellipse(width * 0.7, height * 0.28, 180, 90, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.font = "600 42px Inter, system-ui, sans-serif";
  ctx.fillText("ScreenshotSticky", 72, height - 88);
  ctx.font = "400 22px Inter, system-ui, sans-serif";
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.fillText("Demo capture · drag A / S to replace", 72, height - 52);
  return canvasToBlob(canvas, "image/png");
}

export async function createCoastVideoBlob(
  width = 960,
  height = 540,
  durationMs = 2400,
): Promise<Blob | null> {
  if (typeof MediaRecorder === "undefined" || typeof document === "undefined") {
    return null;
  }
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const stream = canvas.captureStream(30);
  const mime = pickRecorderMime();
  if (!mime && typeof MediaRecorder === "undefined") return null;

  let recorder: MediaRecorder;
  try {
    recorder = mime
      ? new MediaRecorder(stream, { mimeType: mime })
      : new MediaRecorder(stream);
  } catch {
    return null;
  }

  const chunks: Blob[] = [];
  recorder.ondataavailable = (event) => {
    if (event.data.size > 0) chunks.push(event.data);
  };

  const started = Date.now();
  let raf = 0;
  const draw = () => {
    const t = (Date.now() - started) / durationMs;
    const fill = ctx.createLinearGradient(0, 0, width, height);
    fill.addColorStop(0, "#2f3f5c");
    fill.addColorStop(0.38, "#b86a4a");
    fill.addColorStop(0.68, "#f0c4a8");
    fill.addColorStop(1, "#6aa8b8");
    ctx.fillStyle = fill;
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = "rgba(255,255,255,0.88)";
    ctx.font = "600 36px Inter, system-ui, sans-serif";
    ctx.fillText("Video Studio", 48, height / 2);
    ctx.fillRect(48, height - 36, Math.max(8, (width - 96) * Math.min(1, t)), 6);
    raf = window.requestAnimationFrame(draw);
  };

  return new Promise((resolve) => {
    recorder.onstop = () => {
      window.cancelAnimationFrame(raf);
      stream.getTracks().forEach((track) => track.stop());
      if (chunks.length === 0) {
        resolve(null);
        return;
      }
      resolve(new Blob(chunks, { type: recorder.mimeType || mime || "video/webm" }));
    };
    recorder.start();
    raf = window.requestAnimationFrame(draw);
    window.setTimeout(() => {
      if (recorder.state === "recording") recorder.stop();
    },     durationMs);
  });
}
