"use client";
import { useState } from "react";

const GRUPOS = [
  ["mencion", "🙋", "Te mencionaron a ti", "#a78bfa"],
  ["pago", "💵", "Pagos", "#3ecf8e"],
  ["evento", "📅", "Eventos", "#60a5fa"],
  ["llevar", "🎒", "Llevar o comprar", "#fb923c"],
  ["decision", "🗳️", "Decisiones pendientes", "#f472b6"],
];
const ORDEN = { alta: 0, media: 1, baja: 2 };

function fechaTexto(fecha, hora) {
  if (!fecha) return "";
  const d = new Date(`${fecha}T12:00:00`);
  if (isNaN(d)) return fecha;
  const f = d.toLocaleDateString("es-EC", { weekday: "short", day: "numeric", month: "short" }).replace(/[.,]/g, "");
  return hora ? `${f} · ${hora}` : f;
}

function next(fecha) {
  const d = new Date(`${fecha}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10).replace(/-/g, "");
}

function calendarUrl(it) {
  const p = new URLSearchParams({ action: "TEMPLATE", text: it.titulo, ctz: "America/Guayaquil" });
  if (it.fecha && /^\d{4}-\d{2}-\d{2}$/.test(it.fecha)) {
    const ymd = it.fecha.replace(/-/g, "");
    if (/^\d{1,2}:\d{2}$/.test(it.hora || "")) {
      const [h, m] = it.hora.split(":").map(Number);
      const pad = (n) => String(n).padStart(2, "0");
      const finYmd = h + 1 >= 24 ? next(it.fecha) : ymd;
      p.set("dates", `${ymd}T${pad(h)}${pad(m)}00/${finYmd}T${pad((h + 1) % 24)}${pad(m)}00`);
    } else {
      p.set("dates", `${ymd}/${next(it.fecha)}`);
    }
  }
  const det = [it.detalle, it.evidencia && `"${it.evidencia}"`].filter(Boolean).join("\n\n");
  if (det) p.set("details", det);
  if (it.lugar) p.set("location", it.lugar);
  return `https://calendar.google.com/calendar/render?${p}`;
}

function Card({ it, color, delay }) {
  const [hecho, setHecho] = useState(false);
  return (
    <article className={`card ${hecho ? "hecho" : ""}`} style={{ "--c": color, animationDelay: `${delay}ms` }}>
      <div className="card-top">
        <div className="card-head">
          {it.urgencia === "alta" && <span className="badge urgente">🔥 Urgente</span>}
          {it.urgencia === "media" && <span className="badge semana">Esta semana</span>}
          <h3>{it.titulo}</h3>
        </div>
        {it.monto != null && <span className="monto">${Number(it.monto).toFixed(2)}</span>}
      </div>
      <div className="meta">
        {(it.fecha || it.fecha_incierta) && (
          <span className="chip">🗓 {fechaTexto(it.fecha, it.hora) || "Fecha"}{it.fecha_incierta && " ⚠️ por confirmar"}</span>
        )}
        {it.lugar && <span className="chip">📍 {it.lugar}</span>}
        {it.responsable && <span className="chip">👤 {it.responsable}</span>}
      </div>
      {it.detalle && <p className="detalle">{it.detalle}</p>}
      {it.evidencia && (
        <div className="burbuja">
          <span>Del chat:</span>
          <p>{it.evidencia}</p>
        </div>
      )}
      <div className="acciones">
        <a className="chip-btn" href={calendarUrl(it)} target="_blank" rel="noopener noreferrer">+ Calendario</a>
        <button className="chip-btn done-btn" onClick={() => setHecho(!hecho)}>
          {hecho ? <><span className="check">✓</span> Hecho</> : "✓ Hecho"}
        </button>
      </div>
    </article>
  );
}

export default function Board({ resumen, items = [] }) {
  if (!items.length) {
    return <p className="vacio">Nada accionable. Puedes ignorar este grupo tranquilo 😌</p>;
  }
  const grupos = GRUPOS.map(([tipo, emoji, label, color]) => ({
    tipo, emoji, label, color,
    lista: items.filter((i) => i.tipo === tipo).sort((a, b) => (ORDEN[a.urgencia] ?? 3) - (ORDEN[b.urgencia] ?? 3)),
  })).filter((g) => g.lista.length);
  let n = 0;

  return (
    <div className="board">
      <div className="resumen">
        <div className="resumen-num"><strong>{items.length}</strong> {items.length === 1 ? "cosa importa" : "cosas importan"}</div>
        {resumen && <p className="resumen-txt">{resumen}</p>}
        <div className="resumen-chips">
          {grupos.map((g) => (
            <span key={g.tipo} className="chip" style={{ "--c": g.color }}>{g.emoji} {g.lista.length}</span>
          ))}
        </div>
      </div>
      {grupos.map((g) => (
        <section key={g.tipo} style={{ "--c": g.color }}>
          <h2>
            <span className="ico">{g.emoji}</span>
            {g.label}
            <span className="count">{g.lista.length}</span>
          </h2>
          {g.lista.map((it, i) => <Card key={i} it={it} color={g.color} delay={n++ * 70} />)}
        </section>
      ))}
    </div>
  );
}
