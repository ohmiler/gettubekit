import { ImageResponse } from "next/og";

export const alt =
  "GetTubeKit — Free YouTube Thumbnail Downloader & Creator Toolkit";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #09090b 0%, #18181b 55%, #4c0519 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top brand bar */}
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              background: "#e11d48",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: 900,
              color: "#ffffff",
            }}
          >
            ▶
          </div>
          <div style={{ display: "flex", fontSize: "36px", fontWeight: 800 }}>
            <span>Get</span>
            <span style={{ color: "#fb7185" }}>Tube</span>
            <span>Kit</span>
          </div>
        </div>

        {/* Main headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            YouTube Thumbnail Downloader &amp; Creator Toolkit
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#d4d4d8",
              lineHeight: 1.4,
            }}
          >
            Download HD 1280×720 thumbnails in JPG, PNG, WebP · Preview CTR on
            live feeds · Extract color palettes · Build timestamp links
          </div>
        </div>

        {/* Bottom feature pills */}
        <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          {[
            "100% Free",
            "No Sign-up",
            "HD / Shorts",
            "EN & ภาษาไทย",
          ].map((label) => (
            <div
              key={label}
              style={{
                padding: "10px 20px",
                borderRadius: "999px",
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.18)",
                fontSize: "20px",
                fontWeight: 600,
                color: "#fda4af",
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
