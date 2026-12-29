import { ImageResponse } from "next/og";

export const alt = "Tommie - Full-Stack Web Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#050807", color: "white" }}>
        <div style={{ display: "flex", fontSize: 150 }}>Tommie.</div>
        <div style={{ display: "flex", fontSize: 46, color: "#00e5a8" }}>Full-Stack Web Developer</div>
      </div>
    ),
    size
  );
}
