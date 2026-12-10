"use client";

const RUIDO = [
  ["Mamá de Dani", "Buenos días papitos 🙏"],
  ["Cadena", "COMPARTAN ESTE MENSAJE A 10 GRUPOS"],
  ["Papá de Ana", "<Multimedia omitido>"],
  ["Mamá de Sofi", "Jajaja mi gorda en el recreo 🤣"],
];

export default function DemoHero() {
  return (
    <div className="demo" aria-label="Ejemplo: de un chat ruidoso a un evento claro">
      <p className="demo-label">Grupo · Padres 3ro B</p>
      <div className="demo-chat">
        {RUIDO.map(([quien, texto], i) => (
          <div key={i} className="burbuja-demo ruido">
            <b>{quien}</b>
            <span>{texto}</span>
          </div>
        ))}
        <div className="burbuja-demo clave">
          <b>Sra. Lucía</b>
          <span>el paseo se cambia al sábado, salimos a las 7:00. Aporte de $5.</span>
        </div>
      </div>
      <div className="demo-card">
        <p className="demo-tag">Evento · Esta semana</p>
        <p className="demo-titulo">Paseo a Pacoche</p>
        <p className="demo-meta">sáb · 07:00 · $5.00</p>
        <span className="demo-chip">Añadir al calendario</span>
      </div>
    </div>
  );
}
