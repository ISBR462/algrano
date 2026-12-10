"use client";
import { useEffect, useRef, useState } from "react";
import Board from "@/components/Board";
import DemoHero from "@/components/DemoHero";
import Footer from "@/components/Footer";
import { sampleChat } from "@/lib/sample";
import { sampleResult } from "@/lib/sampleResult";

export default function Home() {
  const [nombre, setNombre] = useState("");
  const [chat, setChat] = useState("");
  const [loading, setLoading] = useState(false);
  const [paso, setPaso] = useState(0);
  const [error, setError] = useState("");
  const [res, setRes] = useState(null);
  const [copiado, setCopiado] = useState(false);
  const [recientes, setRecientes] = useState([]);
  const [heroCtaVisible, setHeroCtaVisible] = useState(true);
  const heroCta = useRef(null);

  const lineas = chat ? chat.split("\n").filter((l) => l.trim()).length : 0;
  const pasos = [
    `Leyendo ${lineas} mensajes`,
    "Ignorando stickers y cadenas",
    "Encontrando lo importante",
    "Casi listo",
  ];

  useEffect(() => {
    if (!loading) return;
    setPaso(0);
    const t = setInterval(() => setPaso((p) => Math.min(p + 1, 3)), 1200);
    return () => clearInterval(t);
  }, [loading]);

  useEffect(() => {
    try {
      const l = JSON.parse(localStorage.getItem("algrano:recientes") || "[]");
      if (Array.isArray(l)) setRecientes(l);
    } catch {}
  }, []);

  useEffect(() => {
    const el = heroCta.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setHeroCtaVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  function guardarReciente(j) {
    try {
      const prev = JSON.parse(localStorage.getItem("algrano:recientes") || "[]");
      const l = [
        { id: j.id, resumen: j.resumen, n: (j.items || []).length, fecha: new Date().toISOString() },
        ...(Array.isArray(prev) ? prev : []).filter((x) => x.id !== j.id),
      ].slice(0, 5);
      localStorage.setItem("algrano:recientes", JSON.stringify(l));
      setRecientes(l);
    } catch {}
  }

  async function run(c = chat, n = nombre, esEjemplo = false) {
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
      if (j.id && !esEjemplo) guardarReciente(j);
      setTimeout(() => document.getElementById("resultado")?.scrollIntoView({ behavior: "smooth" }), 50);
    } catch (e) {
      if (esEjemplo) setRes(sampleResult());
      else setError(e.message || "No se pudo conectar. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  }

  function ejemplo() {
    const c = sampleChat();
    setChat(c);
    setNombre("Isra");
    run(c, "Isra", true);
  }

  function ejemploDesdeHero() {
    ejemplo();
    document.getElementById("herramienta")?.scrollIntoView({ behavior: "smooth" });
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

  const hayTexto = !!chat.trim();

  return (
    <>
      <main>
        <section className="hero">
          <div className="contenedor hero-grid">
            <div className="hero-texto">
              <p className="marca-hero"><span className="t-serif">Al</span><span className="t-sans">grano</span></p>
              <p className="label">Para grupos que se organizan por WhatsApp</p>
              <h1 className="hero-titulo">El chat ya pasó.<br />Lo importante <em>queda.</em></h1>
              <p className="sub">No es otro resumen. AlGrano convierte conversaciones en pagos, decisiones, fechas y respuestas que sí puedes resolver.</p>
              <button ref={heroCta} className="btn" onClick={ejemploDesdeHero} disabled={loading}>Probar con un chat de ejemplo</button>
              <a className="link" href="#herramienta">o pega tu propio chat ↓</a>
            </div>
            <div className="hero-demo"><DemoHero /></div>
          </div>
        </section>

        <section className="franja" aria-label="En cifras">
          <div className="contenedor franja-grid">
            <div><b>5</b><span>formas de actuar</span></div>
            <div><b>0</b><span>chats guardados</span></div>
            <div><b>1 toque</b><span>para resolver</span></div>
            <div><b>~5 s</b><span>para entenderlo</span></div>
          </div>
        </section>

        <section id="herramienta" className="herramienta">
          <div className="contenedor herramienta-grid">
            <div className="herr-intro">
              <p className="label">No es un resumen</p>
              <h2 className="h-seccion">Es una lista para avanzar.</h2>
              <ol className="pasos">
                <li><b>01</b><span>Detecta compromisos aunque aparezcan entre cientos de mensajes.</span></li>
                <li><b>02</b><span>Conserva la cita original para que sepas de dónde salió cada pendiente.</span></li>
                <li><b>03</b><span>Te deja responder, pagar o agendar sin volver a buscar en el chat.</span></li>
              </ol>
            </div>

            <div className="herr-main">
              <div className="panel">
                <p className="panel-titulo">Prueba con tu grupo</p>
                <p className="panel-bajada">Pega una exportación de WhatsApp y recibe un tablero accionable.</p>
                <label>¿Cómo te llaman en el grupo?
                  <input value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Ej: Isra, Mamá de Sofi" />
                </label>
                <label>Pega el chat
                  <textarea value={chat} onChange={(e) => setChat(e.target.value)} rows={6}
                    placeholder="WhatsApp → grupo → ⋮ → Más → Exportar chat → Sin archivos" />
                </label>
                <div className="row">
                  <label className="file">Subir .txt
                    <input type="file" accept=".txt,text/plain" onChange={archivo} hidden />
                  </label>
                  <span className="lineas">{lineas} líneas</span>
                </div>
                <button className={hayTexto ? "btn" : "btn btn-sec"} onClick={() => run()} disabled={loading || !hayTexto}>
                  {loading ? "Leyendo el grupo…" : "Ir al grano →"}
                </button>
                {hayTexto && (
                  <button className="link" onClick={ejemplo} disabled={loading}>Probar con un chat de ejemplo</button>
                )}
                <p className="privacidad">Tu chat no se guarda. Solo guardamos las tareas extraídas.</p>
              </div>

              {recientes.length > 0 && (
                <section className="recientes">
                  <p className="label">Tus tableros recientes</p>
                  {recientes.map((r) => (
                    <a key={r.id} href={`/b/${r.id}`} className="reciente">
                      <span>{(r.resumen || "").length > 60 ? r.resumen.slice(0, 60).trim() + "…" : r.resumen}</span>
                      <small>{r.n} pendientes</small>
                    </a>
                  ))}
                </section>
              )}

              {error && <p className="error">{error}</p>}

              {loading && (
                <div className="loading">
                  <p className="paso-txt" key={paso}>{pasos[paso]}</p>
                  <div className="bar"><i style={{ width: `${((paso + 1) / 4) * 100}%` }} /></div>
                  {[0, 1, 2].map((i) => <div key={i} className="skeleton" />)}
                </div>
              )}

              {res && (
                <div id="resultado">
                  {res.ejemplo && <p className="aviso-ejemplo">Resultado de ejemplo precargado.</p>}
                  <Board resumen={res.resumen} items={res.items} />
                  {res.id && (
                    <button className="btn btn-sec share" onClick={compartir}>
                      {copiado ? "✓ Link copiado" : "Compartir este tablero"}
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {!hayTexto && !res && !loading && !heroCtaVisible && (
        <div className="barra-movil">
          <button className="btn" onClick={ejemplo}>Probar con un chat de ejemplo</button>
        </div>
      )}

      <Footer />
    </>
  );
}
