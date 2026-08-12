import { pickRecorderMime } from "./media";

export type VideoClip = {
  id: string;
  start: number;
  end: number;
};

export function splitClipAt(clips: VideoClip[], time: number, createId: () => string): VideoClip[] {
  const index = clips.findIndex((clip) => time > clip.start + 0.05 && time < clip.end - 0.05);
  if (index < 0) return clips;
  const clip = clips[index];
  if (!clip) return clips;
  const next = [...clips];
  next.splice(
    index,
    1,
    { ...clip, end: time },
    { id: createId(), start: time, end: clip.end },
  );
  return next;
}

export function totalDuration(clips: VideoClip[]): number {
  return clips.reduce((sum, clip) => sum + Math.max(0, clip.end - clip.start), 0);
}

export async function exportClips(input: {
  src: string;
  clips: VideoClip[];
  caption: string;
  captionsOn: boolean;
}): Promise<Blob> {
  const video = document.createElement("video");
  video.src = input.src;
  video.muted = true;
  video.playsInline = true;
  await new Promise<void>((resolve, reject) => {
    video.onloadeddata = () => resolve();
    video.onerror = () => reject(new Error("Video failed to load"));
  });

  const width = video.videoWidth || 1280;
  const height = video.videoHeight || 720;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unsupported");

  const canvasStream = canvas.captureStream(30);
  const mime = pickRecorderMime();
  const recorder = mime
    ? new MediaRecorder(canvasStream, { mimeType: mime })
    : new MediaRecorder(canvasStream);
  const chunks: Blob[] = [];
  recorder.ondataavailable = (event) => {
    if (event.data.size > 0) chunks.push(event.data);
  };

  const drawFrame = () => {
    ctx.drawImage(video, 0, 0, width, height);
    if (input.captionsOn && input.caption.trim()) {
      ctx.fillStyle = "rgba(0,0,0,0.35)";
      const text = input.caption.trim();
      ctx.font = `600 ${Math.round(width / 32)}px Inter, system-ui, sans-serif`;
      const metrics = ctx.measureText(text);
      const pad = 18;
      const boxW = metrics.width + pad * 2;
      const boxH = Math.round(width / 18);
      const boxX = (width - boxW) / 2;
      const boxY = height / 2 - boxH / 2;
      ctx.beginPath();
      if (typeof ctx.roundRect === "function") {
        ctx.roundRect(boxX, boxY, boxW, boxH, boxH / 2);
      } else {
        ctx.rect(boxX, boxY, boxW, boxH);
      }
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, width / 2, height / 2);
    }
  };

  recorder.start(100);

  for (const clip of input.clips) {
    await playRange(video, clip.start, clip.end, drawFrame);
  }

  await new Promise<void>((resolve) => {
    recorder.onstop = () => resolve();
    if (recorder.state === "recording") recorder.stop();
    else resolve();
  });

  return new Blob(chunks, { type: recorder.mimeType || mime || "video/webm" });
}

function playRange(
  video: HTMLVideoElement,
  start: number,
  end: number,
  onFrame: () => void,
): Promise<void> {
  return new Promise((resolve, reject) => {
    let raf = 0;
    const tick = () => {
      onFrame();
      if (video.currentTime >= end - 0.02 || video.ended || video.paused) {
        window.cancelAnimationFrame(raf);
        video.pause();
        resolve();
        return;
      }
      raf = window.requestAnimationFrame(tick);
    };
    const startPlay = () => {
      video.ontimeupdate = null;
      void video.play().then(() => {
        raf = window.requestAnimationFrame(tick);
      }).catch(reject);
    };
    video.pause();
    if (Math.abs(video.currentTime - start) < 0.05) {
      startPlay();
      return;
    }
    video.onseeked = () => {
      video.onseeked = null;
      startPlay();
    };
    video.onerror = () => reject(new Error("Seek failed"));
    video.currentTime = start;
  });
}
