function iso(d) {
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

// dia: 0=dom ... 6=sab. usarHoy: si hoy es ese dia, devuelve hoy.
function proximo(dia, usarHoy) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  let diff = (dia - d.getDay() + 7) % 7;
  if (diff === 0 && !usarHoy) diff = 7;
  d.setDate(d.getDate() + diff);
  return iso(d);
}

export function sampleResult() {
  const sabado = proximo(6);
  const lunes = proximo(1);
  const martes = proximo(2);
  const jueves = proximo(4, true);
  const base = { detalle: "", fecha: "", hora: "", lugar: "", monto: null, responsable: "", fecha_incierta: false };
  return {
    id: null,
    ejemplo: true,
    resumen: "De 21 mensajes, solo 6 cosas importan: un pago, dos eventos, materiales y una mención para ti.",
    items: [
      { ...base, tipo: "mencion", titulo: "Llevar la lista de firmas a la reunión", fecha: martes, hora: "18:00", lugar: "Aula 3", urgencia: "alta",
        evidencia: "@Isra usted quedó en traer la lista de firmas para la reunión",
        respuesta_sugerida: "Sí, yo llevo la lista de firmas el martes 👍" },
      { ...base, tipo: "pago", titulo: "Pagar $5 del bus a la Sra. Lucía", monto: 5, fecha: jueves, responsable: "Sra. Lucía", urgencia: "alta",
        evidencia: "Cada niño debe aportar $5 para el bus, me los entregan a mí hasta el jueves" },
      { ...base, tipo: "evento", titulo: "Paseo a Pacoche", fecha: sabado, hora: "07:00", lugar: "Salida desde el colegio", urgencia: "media",
        detalle: "Se cambió del viernes al sábado.",
        evidencia: "el paseo a Pacoche se cambia al sábado, salimos a las 7:00 desde el colegio" },
      { ...base, tipo: "evento", titulo: "Reunión de padres", fecha: martes, hora: "18:00", lugar: "Aula 3", urgencia: "media",
        evidencia: "reunión de padres el martes a las 18:00 en el aula 3" },
      { ...base, tipo: "llevar", titulo: "Cartulina azul, tijeras y goma", fecha: lunes, urgencia: "media",
        detalle: "Para el proyecto de ciencias.",
        evidencia: "deben traer cartulina azul, tijeras y goma para el proyecto de ciencias" },
      { ...base, tipo: "decision", titulo: "Votar amigo secreto de $10", urgencia: "baja",
        evidencia: "Propongo amigo secreto de $10 para fin de año, ¿votamos?",
        respuesta_sugerida: "Sí, me apunto al amigo secreto de $10 🎁" },
    ],
  };
}
