function f(d) {
  return `${d.getDate()}/${d.getMonth() + 1}/${String(d.getFullYear()).slice(2)}`;
}

export function sampleChat() {
  const hoy = new Date();
  const ayer = new Date(hoy);
  ayer.setDate(hoy.getDate() - 1);
  const a = f(ayer);
  const h = f(hoy);
  return [
    `${a}, 07:02 - Mamá de Sofi: Buenos días papitos 🌞🙏`,
    `${a}, 07:05 - Papá de Mateo: Buenos días a todos 🙏🙏`,
    `${a}, 07:20 - Sra. Lucía: Estimados padres, el paseo a Pacoche será el viernes. Cada niño debe aportar $5 para el bus, me los entregan a mí hasta el jueves.`,
    `${a}, 07:22 - Mamá de Sofi: <Multimedia omitido>`,
    `${a}, 07:23 - Abuela de Joaquín: Qué lindo 😍😍`,
    `${a}, 08:10 - Papá de Mateo: ⚠️ COMPARTAN ESTE MENSAJE A 10 GRUPOS O WHATSAPP SERÁ DE PAGO ⚠️`,
    `${a}, 08:15 - Mamá de Valentina: Ok`,
    `${a}, 09:40 - Miss Andrea: Para el lunes los niños deben traer cartulina azul, tijeras y goma para el proyecto de ciencias.`,
    `${a}, 09:41 - Mamá de Sofi: 👍`,
    `${a}, 12:30 - Mamá de Valentina: <Multimedia omitido>`,
    `${a}, 12:31 - Mamá de Valentina: Jajaja mi gorda en el recreo 🤣`,
    `${a}, 19:00 - Papá de Mateo: Propongo amigo secreto de $10 para fin de año, ¿votamos? Respondan sí o no`,
    `${a}, 19:05 - Abuela de Joaquín: Sí 🙋‍♀️`,
    `${a}, 19:06 - Mamá de Sofi: Bendiciones a todos 🙏🙏🙏`,
    `${h}, 06:50 - Sra. Lucía: CORRECCIÓN: el paseo a Pacoche se cambia al sábado, salimos a las 7:00 desde el colegio. El aporte de $5 sigue igual.`,
    `${h}, 06:52 - Mamá de Valentina: Gracias Sra. Lucía 🙏`,
    `${h}, 07:30 - Miss Andrea: Recuerden la reunión de padres el martes a las 18:00 en el aula 3. Es importante su asistencia.`,
    `${h}, 07:31 - Papá de Mateo: Ahí estaremos 👍`,
    `${h}, 08:05 - Sra. Lucía: @Isra usted quedó en traer la lista de firmas para la reunión, no se olvide por fa`,
    `${h}, 08:06 - Mamá de Sofi: <Multimedia omitido>`,
    `${h}, 08:07 - Abuela de Joaquín: Feliz día a todos 🌻`,
  ].join("\n");
}
