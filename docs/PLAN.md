# Plan

El orden está pensado para aprender y corregir pieza por pieza: cada una construye algo
que reutilizan las siguientes, y cada corrección queda en `DESIGN.md` para las que vienen.

Estados: ⏳ pendiente · 🔨 en curso · 👀 en revisión de Augusto · ✅ aprobada y exportada.

## Fase 0 · Base
| Paso | Qué | Estado |
| --- | --- | --- |
| 0.1 | Scaffold: Vite, TS, Tailwind v4, shadcn, Poppins, Phosphor, dnd-kit | ✅ |
| 0.2 | `tokens.css` desde el JSON; `Frame` (campo azul + hoja); índice; `?lang`, `?rec=1` y tecla R | ✅ |
| 0.3 | `scripts/capture.ts` y `npm run shot` | ✅ |
| 0.4 | `scripts/encode.sh` y `scripts/calibrate.ts` (probados con la primera grabación real, de la pieza 16) | ✅ |

## Fase 1 · Caso 3
| Orden | Pieza | Tipo | Construye | Estado |
| --- | --- | --- | --- | --- |
| 1 | `c3-backoffice-chile` (15) | PNG | Header, sidebar, filtros, popover de fecha, tabla, badges, base A2, i18n | ✅ |
| 2 | `c3-panel-de-columna` (16) | MP4 | Panel derecho con scroll, cards colapsables, campos, switch, primer video | ✅ es y en |
| 3 | `c3-tres-paneles` (17) | MP4 | Panel izquierdo reordenable, outline, panel derecho flotante, hoja centrada | ✅ es y en |
| 4 | `c3-estilos-de-etapa` (14) | MP4 | Control segmentado, árbol, selector de jerarquía y color, `SidePanel` compartido | ✅ es y en |
| 5 | `c3-pestanas-del-detalle` (18) | MP4 | Cabecera del detalle, `Tab` compartido, Dialog y Select | Codificada · regrabar (es y en): indicador de Bloq Mayús |

### Tareas pendientes
Exportación:
- Regrabar la 18 (es y en) sin Bloq Mayús: la "R" con Shift. Las tomas del 23 oct
  muestran el indicador de macOS bajo el input durante ~0,2–0,3 s.
- Re-exportar la 15 (es y en): frame centrado, badges en peso regular, estilos nuevos de
  §6 y Estado como badge. Antes, revisar con Augusto que "Estado" baje a la segunda línea de filtros.

## Fase 2 · Caso 1 (Fleet UI)
Pendiente. Primero se definen las piezas por preguntas y se escribe
`docs/products/fleet.md`.

## Preguntas abiertas
- Versión para celular de las recreaciones: se decide después de ver las piezas en el
  sitio.
- Proporción de cada pieza en el registro del sitio: sale del alto final del frame.
- Nombre de los archivos en inglés dentro del sitio: se decide allá.
