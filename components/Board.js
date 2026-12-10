"use client";
import { useState } from "react";

const GRUPOS = [
  ["mencion", "🙋", "Te mencionaron a ti"],
  ["pago", "💵", "Pagos"],
  ["evento", "📅", "Eventos"],
  ["llevar", "🎒", "Llevar o comprar"],
  ["decision", "🗳️", "Decisiones pendientes"],
];
const ORDEN = { alta: 0, media: 1, baja: 2 };

function fechaTexto(fecha, hora) {
  if (!fecha) return "";
  const d = new Date(`${fecha}T12:00:00`);
  if (isNaN(d)) return fecha;
  const f = d.toLocaleDateString("es-EC", { weekday: "short", day: "numeric", month: "short" });
  return hora ? `${f} · ${hora}` : f;
}

function calendarUrl(it) {
  const p = new URLSearchParams({ action: "TEMPLATE", text: it.titulo, ctz: "America/Guayaquil" });
  if (it.fecha && /^\d{4}-\d{2}-\d{2}$/.test(it.fecha)) {
    const ymd = it.fecha.replace(/-/g, "");
    if (/^\d{1,2}:\d{2}$/.test(it.hora || "")) {
      const [h, m] = it.hora.split(":").map(Number);
      const pad = (n) => String(n).padStart(2, "0");
      const fin = new Date(Date.UTC(2000, 0, 1, h + 1, m));
      const finYmd = h + 1 >= 24 ? next(it.fecha) : ymd;
      p.set("dates", `${ymd}T${pad(h)}${pad(m)}00/${finYmd}T${pad(fin.getUTCHours())}${pad(m)}00`);
    } else {
      p.set("dates", `${ymd}/${next(it.fecha)}`);
    }
  }
  const det = [it.detalle, it.evidencia && `"${it.evidencia}"`].filter(Boolean).join("\n\n");
  if (det) p.set("details", det);
  if (it.lugar) p.set("location", it.lugar);
  return `https://calendar.google.com/calendar/render?${p}`;
}

function next(fecha) {
  const d = new Date(`${fecha}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10).replace(/-/g, "");
}

function Card({ it }) {
  const [hecho, setHecho] = useState(false);
  return (
    <article className={`card u-${it.urgencia} ${hecho ? "hecho" : ""}`}>
      <div className="card-top">
        <h3>{it.titulo}</h3>
        {it.monto != null && <span className="monto">${Number(it.monto).toFixed(2)}</span>}
      </div>
      <div className="meta">
        {(it.fecha || it.fecha_incierta) && (
          <span>📅 {fechaTexto(it.fecha, it.hora)}{it.fecha_incierta && " ⚠️ fecha por confirmar"}</span>
        )}
        {it.lugar && <span>📍 {it.lugar}</span>}
        {it.responsable && <span>👤 {it.responsable}</span>}
      </div>
      {it.detalle && <p className="detalle">{it.detalle}</p>}
      {it.evidencia && <blockquote>“{it.evidencia}”</blockquote>}
      <div className="acciones">
        <a className="btn-sec" href={calendarUrl(it)} target="_blank" rel="noopener noreferrer">+ Calendario</a>
        <button className="btn-sec" onClick={() => setHecho(!hecho)}>{hecho ? "↺ Deshacer" : "✓ Hecho"}</button>
      </div>
    </article>
  );
}

export default function Board({ resumen, items = [] }) {
  if (!items.length) {
    return <p className="vacio">Nada accionable. Puedes ignorar este grupo tranquilo 😌</p>;
  }
  return (
    <div className="board">
      {resumen && <p className="resumen">{resumen}</p>}
      {GRUPOS.map(([tipo, emoji, label]) => {
        const lista = items
          .filter((i) => i.tipo === tipo)
          .sort((a, b) => (ORDEN[a.urgencia] ?? 3) - (ORDEN[b.urgencia] ?? 3));
        if (!lista.length) return null;
        return (
          <section key={tipo}>
            <h2>{emoji} {label} <span className="count">{lista.length}</span></h2>
            {lista.map((it, i) => <Card key={i} it={it} />)}
          </section>
        );
      })}
    </div>
  );
}
