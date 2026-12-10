# Diseño de AlGrano

Tema claro, regla 60/30/10, acento único bronce.

## Paleta (tokens de :root en app/globals.css)
- 60 · fondos claros: `--bg #f7f4ee` (pergamino), `--surface #fcfaf5` (marfil, tarjetas), `--line` rgba(36,34,31,.12)
- 30 · grafito `--ink #24221f`: texto de titulares y SOLO franjas (demo del hero, franja de cifras, pie). Nunca fondo general
- 10 · acento `--accent #806646` (bronce): acción principal, remate "grano", enlaces, seleccionado, monto. Sobre grafito: `--accent-light #c9a97e`
- Estados (nunca marca): urgente `--urg #a4503f`, esta semana `--sem #8a6a2c`, hecho `--ok #4f7a5a`
- Ajustes por contraste: texto de error `--urg-ink #96452f` y texto "hecho"/"tu respuesta" `--ok-ink #43694d`
- Muted `--muted #6b655c`

## Tipografía
- Titulares: Playfair 800 cursiva MAYÚSCULAS, remate "grano" en IBM Plex Sans minúscula y acento
- Títulos dentro de la app: Playfair 700 recta. Cifras: Playfair 700, lining-nums tabular-nums
- Etiquetas: sans mayúsculas 11-12px, tracking .12em, muted

## Composición
- Contenedor 1180px, padding lateral 20px móvil / 40px escritorio, corte en 960px, grid de 12 columnas
- Hero 5/7 (texto + demo animada), franja grafito de 4 cifras, herramienta 4/8 (pasos + formulario), pie grafito con marca en trazo recortada
- Móvil: vertical, texto primero. Barra fija con el primario solo si el CTA del hero no se ve
- Un solo botón primario visible por pantalla; el resto `.btn-sec` o enlace

## Movimiento
- Demo del hero: una sola vez; tarjetas con aparición escalonada. Sin animaciones infinitas salvo el shimmer de carga
- `prefers-reduced-motion`: estado final sin animar. Sin backdrop-filter ni mix-blend-mode

## Contraste (WCAG, calculado con script node)
| Par | Ratio |
|---|---|
| `--ink` / `--bg` | 14.45 |
| `--muted` / `--bg` | 5.25 |
| `--muted` / `--surface` | 5.53 |
| blanco / `--accent` | 5.38 |
| `--accent` / `--bg` | 4.90 |
| `--accent-light` / `--ink` | 7.15 |
| `--bg` / `--ink` | 14.45 |
| `--urg` / `--surface` | 5.30 |
| `--ok` / `--surface` | 4.72 |
| `--sem` / `--surface` | 4.82 |
| `--ok` / #e7efe3 → falla (4.19), usa `--ok-ink` | 5.30 |
| `--urg` / tinte 10% → falla (4.42), usa `--urg-ink` | 5.27 |
