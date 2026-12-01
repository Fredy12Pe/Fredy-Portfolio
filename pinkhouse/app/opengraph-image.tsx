import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Pink House Nail Spa, Koreatown Los Angeles";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#EC4E8A" }}>
        <div style={{ width: 440, height: 440, borderRadius: 999, background: "#FDE4EC", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", border: "10px dashed #F7A8C4", color: "#B8326A" }}>
          <div style={{ fontSize: 60, letterSpacing: 10 }}>PINK HOUSE</div>
          <div style={{ fontSize: 30, letterSpacing: 14, marginTop: 14 }}>NAIL SPA</div>
          <div style={{ fontSize: 22, letterSpacing: 4, marginTop: 40, color: "#3A2530" }}>KOREATOWN · LOS ANGELES</div>
        </div>
      </div>
    ),
    size,
  );
}
