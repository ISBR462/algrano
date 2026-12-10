import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "AlGrano";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "flex-start", background: "#0c0d0c", padding: 72 }}>
        <div style={{ display: "flex", fontSize: 24, letterSpacing: 4, color: "#9ba39c" }}>SUPABASE BUILDER DAY · MANTA</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 150, fontWeight: 800, lineHeight: 1 }}>
            <span style={{ color: "#ecefe9", fontStyle: "italic" }}>AL</span>
            <span style={{ color: "#3ecf8e", fontStyle: "normal" }}>grano</span>
          </div>
          <div style={{ display: "flex", fontSize: 40, color: "#9ba39c", marginTop: 24 }}>
            Tu grupo tuvo cientos de mensajes. Solo unos pocos importaban.
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
