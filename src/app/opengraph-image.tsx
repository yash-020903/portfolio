import { ImageResponse } from "next/og";

export const alt = "Yash Chauhan — Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#06070a",
          color: "#f2f3f7",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 6, color: "#a8b0ff", display: "flex" }}>SOFTWARE ENGINEER</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 150, fontWeight: 700, lineHeight: 0.95, letterSpacing: -6, display: "flex" }}>
            Yash Chauhan
          </div>
          <div style={{ fontSize: 38, color: "#a4a9ba", marginTop: 28, display: "flex" }}>
            Engineering Digital Experiences. Exploring What’s Next.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
