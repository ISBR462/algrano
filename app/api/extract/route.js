import { supabase } from "@/lib/supabase";

export const maxDuration = 30;

const SCHEMA = {
  type: "OBJECT",
  properties: {
    resumen: { type: "STRING" },
    items: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          tipo: { type: "STRING", enum: ["evento", "pago", "llevar", "mencion", "decision"] },
          titulo: { type: "STRING" },
          detalle: { type: "STRING" },
          fecha: { type: "STRING" },
          hora: { type: "STRING" },
          lugar: { type: "STRING" },
          monto: { type: "NUMBER", nullable: true },
          responsable: { type: "STRING" },
          evidencia: { type: "STRING" },
          fecha_incierta: { type: "BOOLEAN" },
          urgencia: { type: "STRING", enum: ["alta", "media", "baja"] },
          respuesta_sugerida: { type: "STRING" },
        },
        required: ["tipo", "titulo", "evidencia", "fecha_incierta", "urgencia"],
      },
    },
  },
  required: ["resumen", "items"],
};

const prompt = (hoy, nombre) =>
  `Eres AlGrano. Recibes un chat de WhatsApp y extraes SOLO lo accionable. Hoy es ${hoy} (America/Guayaquil). El usuario se llama en el grupo: "${nombre}". Reglas: 1) Ignora saludos, stickers, ok, bromas, cadenas, multimedia. 2) Tipos: evento, pago (monto, a quién, hasta cuándo), llevar, mencion (dirigido a ${nombre}), decision (votación o propuesta abierta). 3) Fechas relativas se resuelven según la FECHA DEL MENSAJE donde aparecen; fecha YYYY-MM-DD, hora HH:MM. 4) Si la fecha es ambigua: fecha_incierta=true y fecha="". 5) Si algo se corrigió o canceló, usa solo la versión final. 6) Fusiona duplicados. 7) evidencia: cita textual corta (máx 15 palabras) del mensaje original; nunca inventes. 8) Omite lo que ya pasó. 9) urgencia: alta si es hoy/mañana o mención directa, media si es esta semana, baja el resto. 10) titulo: máx 8 palabras, accionable. resumen: 1 frase con cuántas cosas importan. 11) Para items tipo mencion y decision, escribe respuesta_sugerida: un mensaje corto, natural y en primera persona, listo para enviar al grupo (ej: 'Sí, yo llevo la lista de firmas el martes 👍').`;

function limpiar(chat) {
  return chat
    .split("\n")
    .filter((l) => !/omitido|omitted|eliminó|deleted|cifrados|encrypted/i.test(l))
    .join("\n")
    .replace(/\+?\d[\d\s-]{7,}\d/g, "[tel]")
    .slice(-15000);
}

const err = (msg, status = 500) => Response.json({ error: msg }, { status });

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return err("Solicitud inválida.", 400);
  }
  const chat = limpiar(String(body.chat || ""));
  const nombre = String(body.nombre || "").trim().slice(0, 60) || "yo";
  if (chat.trim().length < 20) return err("Pega un chat un poco más largo.", 400);
  if (!process.env.GEMINI_API_KEY) return err("Falta configurar GEMINI_API_KEY.");

  const hoy = new Date().toLocaleDateString("en-CA", { timeZone: "America/Guayaquil" });
  const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 25000);

  let data;
  try {
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: ctrl.signal,
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: prompt(hoy, nombre) }] },
          contents: [{ role: "user", parts: [{ text: chat }] }],
          generationConfig: { responseMimeType: "application/json", responseSchema: SCHEMA, temperature: 0.2 },
        }),
      }
    );
    if (!r.ok) return err(`La IA respondió con error (${r.status}). Intenta de nuevo.`, 502);
    const j = await r.json();
    const text = j?.candidates?.[0]?.content?.parts?.map((p) => p.text).join("") || "";
    data = JSON.parse(text);
  } catch (e) {
    return err(e.name === "AbortError" ? "La IA tardó demasiado. Intenta con un chat más corto." : "No pude leer la respuesta de la IA.", 502);
  } finally {
    clearTimeout(timer);
  }

  const items = Array.isArray(data.items) ? data.items : [];
  const resumen = data.resumen || "";
  let id = null;
  try {
    const { data: row, error } = await supabase
      .from("boards")
      .insert({ nombre, resumen, items })
      .select("id")
      .single();
    if (!error) id = row.id;
  } catch {}

  return Response.json({ resumen, items, id });
}
