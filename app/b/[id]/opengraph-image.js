import { ImageResponse } from "next/og";
import { supabase } from "@/lib/supabase";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Tablero de AlGrano";
export const dynamic = "force-dynamic";

export default async function Image({ params }) {
  let data = null;
  try {
    const { id } = await params;
    const res = await supabase.from("boards").select("*").eq("id", id).maybeSingle();
    data = res.data;
  } catch {}

  const wrap = { width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "flex-start", background: "#f7f4ee", padding: 72 };

  if (!data) {
    return new ImageResponse(
      (
        <div style={wrap}>
          <div style={{ display: "flex", fontSize: 24, letterSpacing: 4, color: "#6b655c" }}>SUPABASE BUILDER DAY · MANTA</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 150, fontWeight: 800, lineHeight: 1 }}>
              <span style={{ color: "#24221f", fontStyle: "italic" }}>AL</span>
              <span style={{ color: "#806646" }}>grano</span>
            </div>
            <div style={{ display: "flex", fontSize: 40, color: "#6b655c", marginTop: 24 }}>
              Tu grupo tuvo cientos de mensajes. Solo unos pocos importaban.
            </div>
          </div>
        </div>
      ),
      { ...size }
    );
  }

  const n = Array.isArray(data.items) ? data.items.length : 0;
  let resumen = String(data.resumen || "");
  if (resumen.length > 110) resumen = resumen.slice(0, 109).trimEnd() + "…";

  return new ImageResponse(
    (
      <div style={wrap}>
        <div style={{ display: "flex", fontSize: 24, letterSpacing: 4, color: "#6b655c" }}>TABLERO COMPARTIDO</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "baseline" }}>
            <div style={{ display: "flex", fontSize: 220, fontWeight: 800, color: "#24221f", lineHeight: 1 }}>{String(n)}</div>
            <div style={{ display: "flex", fontSize: 56, color: "#6b655c", marginLeft: 28 }}>cosas importan</div>
          </div>
          <div style={{ display: "flex", fontSize: 38, color: "#24221f", marginTop: 24 }}>{resumen}</div>
        </div>
        <div style={{ display: "flex", fontSize: 40, fontWeight: 800, color: "#806646" }}>AL grano</div>
      </div>
    ),
    { ...size }
  );
}
