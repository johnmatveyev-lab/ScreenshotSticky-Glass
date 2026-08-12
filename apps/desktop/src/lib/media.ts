import { clampRect, type Rect, type Size } from "./geometry";

export function stopStream(stream: MediaStream | null | undefined) {
  stream?.getTracks().forEach((track) => track.stop());
}

export function pickRecorderMime(): string {
  if (typeof MediaRecorder === "undefined") return "";
  const types = [
    "video/webm;codecs=vp9,opus",
    "video/webm;codecs=vp8,opus",
    "video/webm;codecs=vp9",
    "video/webm",
    "video/mp4",
  ];
  return types.find((type) => MediaRecorder.isTypeSupported(type)) ?? "";
}

export async function requestDisplayStream(): Promise<MediaStream> {
  if (!navigator.mediaDevices?.getDisplayMedia) {
    throw new Error("Screen capture is not available in this browser.");
  }
  return navigator.mediaDevices.getDisplayMedia({
    video: { frameRate: 30 },
    audio: true,
  });
}

export async function waitForVideo(video: HTMLVideoElement): Promise<void> {
  if (video.readyState >= 2 && video.videoWidth > 0) return;
  await new Promise<void>((resolve, reject) => {
    const onReady = () => {
      cleanup();
      resolve();
    };
    const onError = () => {
      cleanup();
      reject(new Error("Video failed to load"));
    };
    const cleanup = () => {
      video.removeEventListener("loadeddata", onReady);
      video.removeEventListener("error", onError);
    };
    video.addEventListener("loadeddata", onReady);
    video.addEventListener("error", onError);
  });
}

export async function grabFrame(stream: MediaStream): Promise<Blob> {
  const video = document.createElement("video");
  video.muted = true;
  video.playsInline = true;
  video.srcObject = stream;
  await video.play();
  await waitForVideo(video);
  const canvas = document.createElement("canvas");
  canvas.width = video.videoWidth || 1280;
  canvas.height = video.videoHeight || 720;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unsupported");
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  video.pause();
  video.srcObject = null;
  return canvasToBlob(canvas, "image/png");
}

export async function cropImageBlob(
  blob: Blob,
  rect: Rect,
  source: Size,
): Promise<Blob> {
  const bitmap = await createImageBitmap(blob);
  const cropped = clampRect(rect, source);
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(cropped.width));
  canvas.height = Math.max(1, Math.round(cropped.height));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unsupported");
  ctx.drawImage(
    bitmap,
    cropped.x,
    cropped.y,
    cropped.width,
    cropped.height,
    0,
    0,
    canvas.width,
    canvas.height,
  );
  bitmap.close();
  return canvasToBlob(canvas, "image/png");
}

export async function makeThumbnail(
  blob: Blob,
  width = 296,
  height = 164,
): Promise<Blob> {
  if (blob.type.startsWith("video/")) {
    return videoThumbnail(blob, width, height);
  }
  const bitmap = await createImageBitmap(blob);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unsupported");
  const scale = Math.max(width / bitmap.width, height / bitmap.height);
  const dw = bitmap.width * scale;
  const dh = bitmap.height * scale;
  ctx.drawImage(bitmap, (width - dw) / 2, (height - dh) / 2, dw, dh);
  bitmap.close();
  return canvasToBlob(canvas, "image/jpeg", 0.86);
}

async function videoThumbnail(blob: Blob, width: number, height: number): Promise<Blob> {
  const url = URL.createObjectURL(blob);
  try {
    const video = document.createElement("video");
    video.muted = true;
    video.playsInline = true;
    video.src = url;
    await waitForVideo(video);
    video.currentTime = Math.min(0.2, (video.duration || 1) / 4);
    await new Promise<void>((resolve) => {
      video.addEventListener("seeked", () => resolve(), { once: true });
    });
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas unsupported");
    ctx.drawImage(video, 0, 0, width, height);
    return canvasToBlob(canvas, "image/jpeg", 0.86);
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function canvasToBlob(
  canvas: HTMLCanvasElement,
  type: string,
  quality?: number,
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error("Failed to encode canvas"));
      },
      type,
      quality,
    );
  });
}

export async function imageSize(blob: Blob): Promise<Size> {
  const bitmap = await createImageBitmap(blob);
  const size = { width: bitmap.width, height: bitmap.height };
  bitmap.close();
  return size;
}

export async function videoSize(blob: Blob): Promise<Size> {
  const url = URL.createObjectURL(blob);
  try {
    const video = document.createElement("video");
    video.muted = true;
    video.playsInline = true;
    video.src = url;
    await waitForVideo(video);
    return {
      width: video.videoWidth || 1280,
      height: video.videoHeight || 720,
    };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function pickMediaFile(accept: string): Promise<File | null> {
  return new Promise((resolve) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = accept;
    input.addEventListener("change", () => {
      resolve(input.files?.[0] ?? null);
    });
    input.click();
  });
}

export type RegionRecorder = {
  stop: () => Promise<Blob>;
};

export function startRegionRecorder(
  stream: MediaStream,
  crop: Rect,
  source: Size,
): RegionRecorder {
  const video = document.createElement("video");
  video.muted = true;
  video.playsInline = true;
  video.srcObject = stream;
  void video.play();

  const canvas = document.createElement("canvas");
  const width = Math.max(2, Math.round(crop.width));
  const height = Math.max(2, Math.round(crop.height));
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unsupported");

  const sx = source.width === 0 ? 1 : video.videoWidth / source.width || 1;
  const sy = source.height === 0 ? 1 : video.videoHeight / source.height || 1;

  let raf = 0;
  const draw = () => {
    const vw = video.videoWidth || source.width;
    const vh = video.videoHeight || source.height;
    const scaleX = vw / (source.width || vw);
    const scaleY = vh / (source.height || vh);
    ctx.drawImage(
      video,
      crop.x * (Number.isFinite(scaleX) ? scaleX : sx),
      crop.y * (Number.isFinite(scaleY) ? scaleY : sy),
      crop.width * (Number.isFinite(scaleX) ? scaleX : sx),
      crop.height * (Number.isFinite(scaleY) ? scaleY : sy),
      0,
      0,
      width,
      height,
    );
    raf = window.requestAnimationFrame(draw);
  };
  raf = window.requestAnimationFrame(draw);

  const mime = pickRecorderMime();
  const canvasStream = canvas.captureStream(30);
  const mixed = new MediaStream([
    ...canvasStream.getVideoTracks(),
    ...stream.getAudioTracks(),
  ]);
  const recorder = mime
    ? new MediaRecorder(mixed, { mimeType: mime })
    : new MediaRecorder(mixed);
  const chunks: Blob[] = [];
  recorder.ondataavailable = (event) => {
    if (event.data.size > 0) chunks.push(event.data);
  };
  recorder.start(200);

  return {
    stop: () =>
      new Promise((resolve, reject) => {
        recorder.onerror = () => reject(new Error("Recording failed"));
        recorder.onstop = () => {
          window.cancelAnimationFrame(raf);
          video.pause();
          video.srcObject = null;
          const type = recorder.mimeType || mime || "video/webm";
          resolve(new Blob(chunks, { type }));
        };
        if (recorder.state === "recording") recorder.stop();
        else resolve(new Blob(chunks, { type: mime || "video/webm" }));
      }),
  };
}

export async function detectText(blob: Blob): Promise<string> {
  const Detector = (
    window as unknown as {
      TextDetector?: new () => {
        detect: (image: ImageBitmap) => Promise<{ rawValue?: string }[]>;
      };
    }
  ).TextDetector;
  if (!Detector) return "";
  try {
    const bitmap = await createImageBitmap(blob);
    const detector = new Detector();
    const results = await detector.detect(bitmap);
    bitmap.close();
    return results
      .map((item) => item.rawValue?.trim() ?? "")
      .filter(Boolean)
      .join("\n");
  } catch {
    return "";
  }
}
