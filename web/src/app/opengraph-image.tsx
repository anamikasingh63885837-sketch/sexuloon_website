import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Sexuloon — Real doctors. Real Ayurveda. Real privacy.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "#FAFAF7",
          color: "#1A1A1A",
          fontFamily: "system-ui",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 8,
              background: "#1F4842",
              color: "#FAFAF7",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: 28,
            }}
          >
            B
          </div>
          <div style={{ fontSize: 24, color: "#56564E" }}>Sexuloon · Sexual wellness for Indian men</div>
        </div>
        <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05, maxWidth: 980 }}>
          Real doctors. Real Ayurveda. Real privacy.
        </div>
        <div style={{ display: "flex", gap: 24, fontSize: 22, color: "#3D3D38" }}>
          <span>AYUSH licensed</span>
          <span>·</span>
          <span>3rd-party tested</span>
          <span>·</span>
          <span>Plain packaging</span>
        </div>
      </div>
    ),
    size
  );
}
