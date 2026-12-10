const ACCIONES = [
  ["PAGO", "Bus escolar", "$5 · jueves"],
  ["DECISIÓN", "Votación del uniforme", "2 respuestas faltan"],
  ["MENCIÓN", "Te preguntaron por Sofi", "Respuesta preparada"],
];

export default function DemoHero() {
  return (
    <section className="demo" aria-label="Ejemplo de tablero AlGrano">
      <header className="demo-topbar">
        <div>
          <p className="demo-kicker">Tablero de ejemplo</p>
          <p className="demo-grupo">Padres · 3ro B</p>
        </div>
        <span className="demo-mensajes">21 mensajes</span>
      </header>

      <div className="demo-main">
        <aside className="demo-indice" aria-hidden="true">
          <span>01</span><i /><span>02</span><i /><span>03</span>
        </aside>
        <div className="demo-contenido">
          <p className="demo-transforma"><span>CHAT SIN FILTRO</span><b>→</b><strong>4 PRÓXIMOS PASOS</strong></p>
          <article className="demo-focus">
            <div className="demo-focus-top"><span>EVENTO · ESTA SEMANA</span><span>01 / 04</span></div>
            <h2>Salida a Pacoche</h2>
            <p className="demo-dato">Sábado · 07:00 · aporte $5</p>
            <p className="demo-cita"><b>DEL CHAT</b> “El paseo se cambia al sábado.”</p>
            <span className="demo-accion">Añadir al calendario</span>
          </article>
          <div className="demo-acciones">
            {ACCIONES.map(([tipo, titulo, dato]) => (
              <article className="demo-item" key={tipo}>
                <span>{tipo}</span><b>{titulo}</b><small>{dato}</small>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
