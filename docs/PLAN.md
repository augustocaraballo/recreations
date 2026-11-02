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
| 1 | `c3-backoffice-chile` (15) | PNG | Header, sidebar, filtros, popover de fecha, tabla, badges, base A2, i18n | ✅ es y en |
| 2 | `c3-panel-de-columna` (16) | MP4 | Panel derecho con scroll, cards colapsables, campos, switch, primer video | ✅ es y en |
| 3 | `c3-tres-paneles` (17) | MP4 | Panel izquierdo reordenable, outline, panel derecho flotante, hoja centrada | ✅ es y en |
| 4 | `c3-estilos-de-etapa` (14) | MP4 | Control segmentado, árbol, selector de jerarquía y color, `SidePanel` compartido | ✅ es y en |
| 5 | `c3-pestanas-del-detalle` (18) | MP4 | Cabecera del detalle, `Tab` compartido, Dialog y Select | ✅ es y en |

### Tareas pendientes
- Ninguna pieza exportada quedó distinta de su export: `c3-estilos-de-etapa` y
  `c3-tres-paneles` se re-exportaron el 26 oct (es y en) con el lote del shell.
- Copiar `exports/` a `mi-portafolio` (imágenes y pósters en `visuals/assets/case-3/`,
  videos en `public/media/case-3/`).

## Fase 2 · Caso 1 (Fleet UI)
Productos: `products/fleet.md` y `products/app-banco.md`. El orden va de las bases a las
piezas que las reusan.

| Orden | Pieza | Tipo | Construye | Estado |
| --- | --- | --- | --- | --- |
| 1 | `base-app-banco` (A4, Norte) | Base, sin export | Tokens por banco, Manrope, las 8 pantallas de la app a tamaño real y a escala | ✅ (Norte) |
| 2 | `c1-flujo-en-fleet-ui` | MP4 | Shell de Fleet, canvas, nodos, conectores y cables; pan libre en los dos ejes | ✅ |
| 3 | `base-app-banco` (Cardinal) | Base | Tokens de Cardinal, Source Serif 4 e IBM Plex Sans, textos de usted y la app de contacto (2 pantallas). Se adelanta para las miniaturas del listado | ✅ |
| 4 | `c1-otp-como-nodo` | MP4 | Añadir un nodo, abrir un subflujo, conectar cables | ✅ |
| 5 | `c1-modal-instanciar` | MP4 | Listado de Componentes compartido, sidebar propio de Fleet y modal de Crear componente en 4 pasos: tipo, plantilla, versión con su Markdown y loading | ✅ |
| 6 | `c1-instanciar-y-cambiar-banco` | MP4 | Arranca después del loading del modal: listado con lo instanciado, Configuración y Variables (tabla, galería y selector de modo) | ✅ |
| 7 | `c1-dos-versiones-plantilla` | PNG | El paso de oferta en dos apps: dos recortes sobre el campo | ✅ |
| 8 | `c1-arbol-espejo-de-layers` | MP4 | Editor: árbol de nodos, visualizador con contorno y hover cruzado, panel de propiedades; íconos de Compuesto y Basic | ✅ |
| 9 | `c1-auditoria-de-layers`, `c1-espejo-de-variables` | PNG | Captura real de Figma (archivo ficticio) + lado de Fleet | ⏳ |
| 10 | `c1-portadas` | PNG (14) | Modo Default de la app y vista de portada (sin foto, 800 × 800, Continuar activo); `npm run covers`; suma ScreenRegister + Cardinal | 👀 |
| 11 | `portadas` (assets para Figma) | Rutas, sin export | `/portadas` (guía), un asset por URL y estado, `/sitio-cardinal` y la tabla de variables de c2 (`docs/portadas-assets.md`) | 👀 |

Las specs se escriben una a una: del caso 1 existen `pieces/base-app-banco.md`, `pieces/c1-flujo-en-fleet-ui.md`, `pieces/c1-otp-como-nodo.md`, `pieces/c1-modal-instanciar.md` y `pieces/c1-instanciar-y-cambiar-banco.md`.

## Pendiente · Video de las portadas (`npm run encode-cover`)
⏳ Se construye cuando existan los exports de Figma Motion (2560 × 1440). Plan aprobado por
Augusto (2 nov 2026); no hay código todavía.

**Por qué un comando aparte.** `encode.sh` está fijo a 1600 px de ancho (el alto sale del
`frame` de una pieza de `src/pieces/`), recorta buscando el campo azul y aplica la curva de
color de las grabaciones de macOS. Un export de Figma no tiene ese campo ni necesita esa
curva. Además, su `--speed` supone el quieto sin cuadros del final de una grabación de
macOS. Un script propio, `scripts/encode-cover.sh`, evita que los videos ya codificados
cambien por accidente.

**Comando:** `npm run encode-cover -- <video> <nombre> [--speed f] [--interp] [--poster-at s]`

1. **Entrada:** los originales de Figma van en `exports/portadas/figma/` (fuera de git,
   porque `exports/` ya está en `.gitignore`). `ffprobe` comprueba que midan 2560 × 1440.
   Sin recorte, sin curva y sin escalar.
2. **Velocidad:** acepta de 0,5 a 1,4.
   - Por defecto repite cuadros: estira los tiempos y `fps=30` repite los que faltan.
   - Con `--interp`, `minterpolate` con compensación de movimiento a 30 fps.
   - **Primera prueba, a 0,85:** `<nombre>-repetir.mp4` y `<nombre>-interpolar.mp4` para
     que Augusto los compare a ojo. Si el export viene a 60 fps, la diferencia será
     mínima, y se le avisa.
3. **Salida:** H.264, 30 fps, sin audio, `yuv420p`, `-movflags +faststart`, etiquetado
   como sRGB, como los videos actuales.
4. **Presupuesto de mi-portafolio** (≤ 150 KB/s y ≤ 6 MB): parte de CRF 20 y, si se pasa,
   sube de 2 en 2 hasta que entre. Se informa el CRF final y los KB/s.
5. **Póster:** PNG de 2560 × 1440 sin etiquetas de color. Por defecto, el cuadro 1; con
   `--poster-at <s>`, el cuadro de ese segundo. En `c2-portada` el cuadro 1 es el fondo
   vacío, así que ahí el póster va cerca de los 5,5 s. El **color dominante** (en hex)
   sale del histograma del póster elegido.
6. **Salida en** `exports/portadas/video/<nombre>.mp4` y `<nombre>-poster.png`. Nombres:
   `c1-portada`, `c2-portada` y `c3-portada`.
7. Al terminar: documentar el comando en `ARCHITECTURE.md` y commit `feat:`.

Falta de Augusto: la ruta y el nombre de cada export.

## Preguntas abiertas
- Versión para celular de las recreaciones: se decide después de ver las piezas en el
  sitio.
- Proporción de cada pieza en el registro del sitio: sale del alto final del frame.
- Nombre de los archivos en inglés dentro del sitio: se decide allá.
