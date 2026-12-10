"use client";
import { useState } from "react";
import Board from "@/components/Board";
import { sampleChat } from "@/lib/sample";

export default function Home() {
  const [nombre, setNombre] = useState("");
  const [chat, setChat] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [res, setRes] = useState(null);
  const [copiado, setCopiado] = useState(false);

  const lineas = chat ? chat.split("\n").filter((l) => l.trim()).length : 0;

  async function run(c = chat, n = nombre) {
    setLoading(true);
    setError("");
    setRes(null);
    setCopiado(false);
    try {
      const r = await fetch("/api/extract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat: c, nombre: n }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Algo falló.");
      setRes(j);
      setTimeout(() => document.getElementById("resultado")?.scrollIntoView({ behavior: "smooth" }), 50);
    } catch (e) {
      setError(e.message || "No se pudo conectar. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  }

  function ejemplo() {
    const c = sampleChat();
    setChat(c);
    setNombre("Isra");
    run(c, "Isra");
  }

  async function archivo(e) {
    const file = e.target.files?.[0];
    if (file) setChat(await file.text());
  }

  async function compartir() {
    const url = `${window.location.origin}/b/${res.id}`;
    try {
      if (navigator.share) await navigator.share({ title: "AlGrano", url });
      else {
        await navigator.clipboard.writeText(url);
        setCopiado(true);
      }
    } catch {}
  }

  return (
    <main className="wrap">
      <header>
        <h1>Al<span>Grano</span></h1>
        <p className="sub">Tu grupo tuvo cientos de mensajes. Solo unos pocos importaban.</p>
      </header>

      <button className="btn-demo" onClick={ejemplo} disabled={loading}>✨ Probar con un chat de ejemplo</button>

      <div className="form">
        <label>¿Cómo te llaman en el grupo?
          <input value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Ej: Isra, Mamá de Sofi" />
        </label>
        <label>Pega el chat
          <textarea value={chat} onChange={(e) => setChat(e.target.value)} rows={7}
            placeholder="WhatsApp → grupo → ⋮ → Más → Exportar chat → Sin archivos" />
        </label>
        <div className="row">
          <label className="file">📎 Subir .txt
            <input type="file" accept=".txt,text/plain" onChange={archivo} hidden />
          </label>
          <span className="lineas">{lineas} líneas</span>
        </div>
        <button className="btn" onClick={() => run()} disabled={loading || !chat.trim()}>
          {loading ? "Leyendo el grupo…" : "Ir al grano →"}
        </button>
        <p className="privacidad">🔒 Tu chat no se guarda. Solo guardamos las tareas extraídas.</p>
      </div>

      {error && <p className="error">{error}</p>}

      {loading && (
        <div className="skeletons">
          {[0, 1, 2].map((i) => <div key={i} className="skeleton" />)}
        </div>
      )}

      {res && (
        <div id="resultado">
          <Board resumen={res.resumen} items={res.items} />
          {res.id && (
            <button className="btn share" onClick={compartir}>
              {copiado ? "✓ Link copiado" : "🔗 Compartir este tablero"}
            </button>
          )}
        </div>
      )}
    </main>
  );
}
