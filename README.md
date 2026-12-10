# AlGrano

Los grupos de WhatsApp tienen cientos de mensajes al día y lo importante se pierde. **AlGrano** recibe el chat pegado (o el `.txt` exportado) y devuelve solo lo accionable: pagos, fechas, cosas que llevar, menciones a ti y decisiones pendientes, cada una con la cita del mensaje original, un botón para añadirla a Google Calendar y un link para compartir el tablero.

Hecho para Supabase Builder Day Manta.

## Cómo funciona

1. Pegas el chat y dices cómo te llaman en el grupo.
2. `/api/extract` limpia el texto (quita multimedia y enmascara teléfonos) y le pide a Gemini un JSON estructurado.
3. Las tareas extraídas se guardan en **Supabase Database** (tabla `boards`) y el tablero se puede compartir en `/b/<id>`.

El chat original no se guarda, solo las tareas extraídas.

## Supabase

Ejecuta `supabase.sql` en el SQL Editor. Crea la tabla `boards` con RLS activado y políticas que permiten a `anon` insertar y leer.

## Correr local

```bash
cp .env.example .env.local   # completa las claves
npm install
npm run dev
```

Variables: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `GEMINI_API_KEY`, `GEMINI_MODEL` (por defecto `gemini-3.5-flash-lite`).

Stack: Next.js 15 (App Router), Supabase, Gemini y Vercel.
