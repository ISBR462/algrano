# Diseño de AlGrano

Tema oscuro y acento #3ecf8e fijos (requisito del hackathon).

## Paleta (tokens de :root)
Regla 60/30/10.
- 60 · fondos neutros oscuros: `--bg #0c0d0c`, `--card #141614`, `--elev #1a1d1a`, `--input #0f110f`
- 30 · texto y superficies: `--text #ecefe9`, `--muted #9ba39c`, `--line` / `--line2` (blanco 8% / 16%), `--bubble #1f2c34`
- 10 · acento `--accent #3ecf8e`: solo acción principal, remate del título ("grano"), monto y "hecho"
- Estados (nunca decorativos): rojo arcilla `--urg #d9776a` (urgente/error), ámbar `--sem #d6b26a` (incierto)

## Tipografía
- Titulares: Playfair cursiva en mayúsculas, con remate en IBM Plex Sans minúscula color acento
- Etiquetas: mayúsculas, tracking .12em, 12px, color muted
- Cifras: Playfair con `tabular-nums` y `lining-nums`
- `h1 { text-wrap: balance }`, `.sub { text-wrap: pretty }`

## Reglas
- Un solo botón primario por pantalla; el resto es `.btn-sec`
- Hover del primario: `brightness(1.08)`, sin cambiar de color
- Nada centrado por costumbre: todo a la izquierda, salvo el texto de botones de ancho completo

## Composición
- Escritorio (>= 960px): rejilla 5/12 · 7/12. Izquierda sticky con titular, cifras y pie. Derecha con formulario y resultado
- Móvil: una columna vertical de 600px máximo; el pie va al final

## Contraste (WCAG)
| Par | Ratio |
|---|---|
| `--text` sobre `--bg` | 16.77 |
| `--muted` sobre `--bg` | 7.52 |
| Texto del botón (#04130b) sobre #3ecf8e | 9.54 |
| Acento sobre `--bg` | 9.75 |

Todos superan 4.5 (AA texto normal); no hizo falta ajustar nada.
