import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const revalidate = false;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "ScreenshotSticky — Capture that sticks";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background:
            "linear-gradient(135deg, #A5C8FF 0%, #D4C1FF 32%, #FFD1B8 68%, #C1F0E0 100%)",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 56,
            height: 56,
            borderRadius: 16,
            background: "#0F0F0F",
            color: "white",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 28,
            fontWeight: 700,
          }}
        >
          S
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 64,
            fontWeight: 800,
            color: "#0F0F0F",
            letterSpacing: -1.5,
          }}
        >
          ScreenshotSticky
        </div>
        <div style={{ marginTop: 12, fontSize: 28, color: "#2A2A2A" }}>
          Capture. Pin. Create. Share.
        </div>
      </div>
    ),
    size,
  );
}
