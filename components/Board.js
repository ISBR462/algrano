"use client";
import { useState } from "react";

const GRUPOS = [
  ["mencion", "Te mencionaron", "Menciones"],
  ["pago", "Pagos", "Pagos"],
  ["evento", "Eventos", "Eventos"],
  ["llevar", "Llevar o comprar", "Llevar"],
  ["decision", "Decisiones pendientes", "Decisiones"],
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

function Card({ it, delay }) {
  const [hecho, setHecho] = useState(false);
  const fecha = fechaTexto(it.fecha, it.hora);
  const meta = [fecha, it.lugar, it.responsable].filter(Boolean);
  return (
    <article className={`card ${it.urgencia === "alta" ? "urgente" : ""} ${hecho ? "hecho" : ""}`} style={{ animationDelay: `${delay}ms` }}>
      <div className="card-top">
        <div className="card-head">
          {it.urgencia === "alta" && <span className="badge b-urg">Urgente</span>}
          {it.urgencia === "media" && <span className="badge b-sem">Esta semana</span>}
          <h3>{it.titulo}</h3>
        </div>
        {it.monto != null && <span className="monto">${Number(it.monto).toFixed(2)}</span>}
      </div>
      {(meta.length > 0 || it.fecha_incierta) && (
        <p className="meta">
          {meta.join(" · ")}
          {it.fecha_incierta && <span className="incierta">{meta.length ? " · " : ""}Fecha por confirmar</span>}
        </p>
      )}
      {it.detalle && <p className="detalle">{it.detalle}</p>}
      {it.evidencia && (
        <div className="burbuja">
          <span>Del chat</span>
          <p>{it.evidencia}</p>
        </div>
      )}
      <div className="acciones">
        <a className="chip-btn" href={calendarUrl(it)} target="_blank" rel="noopener noreferrer">Añadir al calendario</a>
        <button className={`chip-btn ${hecho ? "on" : ""}`} onClick={() => setHecho(!hecho)} aria-pressed={hecho}>
          {hecho ? <span className="pop">✓ Hecho</span> : "Hecho"}
        </button>
      </div>
    </article>
  );
}

export default function Board({ resumen, items = [] }) {
  if (!items.length) {
    return <p className="vacio">Nada accionable. Puedes ignorar este grupo tranquilo.</p>;
  }
  const grupos = GRUPOS.map(([tipo, label, corto]) => ({
    tipo, label, corto,
    lista: items.filter((i) => i.tipo === tipo).sort((a, b) => (ORDEN[a.urgencia] ?? 3) - (ORDEN[b.urgencia] ?? 3)),
  })).filter((g) => g.lista.length);
  let n = 0;

  return (
    <div className="board">
      <div className="resumen">
        <div className="resumen-num"><strong>{items.length}</strong> <span>{items.length === 1 ? "cosa importa" : "cosas importan"}</span></div>
        {resumen && <p className="resumen-txt">{resumen}</p>}
        <p className="resumen-conteo">{grupos.map((g) => `${g.corto} ${g.lista.length}`).join(" · ")}</p>
      </div>
      {grupos.map((g) => (
        <section key={g.tipo}>
          <h2><span>{g.label}</span><span className="count">{g.lista.length}</span></h2>
          {g.lista.map((it, i) => <Card key={i} it={it} delay={n++ * 50} />)}
        </section>
      ))}
    </div>
  );
}
