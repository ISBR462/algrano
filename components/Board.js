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

function descargarIcs(items) {
  const FECHA = /^\d{4}-\d{2}-\d{2}$/;
  const pad = (n) => String(n).padStart(2, "0");
  const utc = (d) =>
    `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`;
  const esc = (s) => String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
  const now = Date.now();
  const stamp = utc(new Date(now));
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//AlGrano//ES", "CALSCALE:GREGORIAN"];
  items.filter((it) => FECHA.test(it.fecha || "")).forEach((it, i) => {
    const [y, m, d] = it.fecha.split("-").map(Number);
    lines.push("BEGIN:VEVENT", `UID:${i}-${now}@algrano`, `DTSTAMP:${stamp}`);
    if (/^\d{1,2}:\d{2}$/.test(it.hora || "")) {
      const [h, min] = it.hora.split(":").map(Number);
      const ini = new Date(Date.UTC(y, m - 1, d, h + 5, min));
      const fin = new Date(ini.getTime() + 3600000);
      lines.push(`DTSTART:${utc(ini)}`, `DTEND:${utc(fin)}`);
    } else {
      lines.push(`DTSTART;VALUE=DATE:${it.fecha.replace(/-/g, "")}`, `DTEND;VALUE=DATE:${next(it.fecha)}`);
    }
    lines.push(`SUMMARY:${esc(it.titulo || "")}`);
    const desc = [it.detalle, it.evidencia && `"${it.evidencia}"`].filter(Boolean).join("\n\n");
    if (desc) lines.push(`DESCRIPTION:${esc(desc)}`);
    if (it.lugar) lines.push(`LOCATION:${esc(it.lugar)}`);
    lines.push("END:VEVENT");
  });
  lines.push("END:VCALENDAR");
  const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "algrano.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function Card({ it, delay }) {
  const [hecho, setHecho] = useState(false);
  const fecha = fechaTexto(it.fecha, it.hora);
  const meta = [fecha, it.lugar, it.responsable].filter(Boolean);
  const responde = (it.tipo === "mencion" || it.tipo === "decision") && it.respuesta_sugerida;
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
      {responde && (
        <div className="respuesta">
          <span>Tu respuesta</span>
          <p>{it.respuesta_sugerida}</p>
        </div>
      )}
      <div className="acciones">
        {responde && (
          <a className="chip-btn" href={`https://wa.me/?text=${encodeURIComponent(it.respuesta_sugerida)}`} target="_blank" rel="noopener noreferrer">Responder en WhatsApp</a>
        )}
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
  const conFecha = items.filter((i) => /^\d{4}-\d{2}-\d{2}$/.test(i.fecha || "")).length;
  const montos = items.filter((i) => i.tipo === "pago" && i.monto != null && i.monto !== "" && Number.isFinite(Number(i.monto)));
  const total = montos.reduce((s, i) => s + Number(i.monto), 0);

  return (
    <div className="board">
      <div className="resumen">
        <div className="resumen-num"><strong>{items.length}</strong> <span>{items.length === 1 ? "cosa importa" : "cosas importan"}</span></div>
        {resumen && <p className="resumen-txt">{resumen}</p>}
        <p className="resumen-conteo">{grupos.map((g) => `${g.corto} ${g.lista.length}`).join(" · ")}</p>
        {conFecha > 0 && (
          <button className="btn btn-sec cal-todo" onClick={() => descargarIcs(items)}>Agregar todo al calendario ({conFecha})</button>
        )}
      </div>
      {montos.length > 0 && (
        <div className="total">
          <span className="total-label">💵 Total por pagar</span>
          <span className="total-num">${total.toFixed(2)}</span>
        </div>
      )}
      {grupos.map((g) => (
        <section key={g.tipo}>
          <h2><span>{g.label}</span><span className="count">{g.lista.length}</span></h2>
          {g.lista.map((it, i) => <Card key={i} it={it} delay={n++ * 50} />)}
        </section>
      ))}
    </div>
  );
}
