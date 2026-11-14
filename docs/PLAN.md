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
| 9 | `c1-espejo-de-variables` | PNG (desde Figma) | Compuesta por Augusto en Figma: la captura de variables de Figma + Fleet desde `/figma/c1-espejo-fleet` (réplica de la pestaña Variables con `data`). Exportada a 1600 × 732 | ✅ |
| 9b | `c1-auditoria-de-layers` | PNG | Captura real de Figma (archivo ficticio) + lado de Fleet. El archivo ya existe (TPL - Cuenta corriente + librería Multibrand Design System); falta la captura | ⏳ |
| 10 | `c1-portadas` | PNG (14) | Modo Default de la app y vista de portada (sin foto, 800 × 800, Continuar activo); `npm run covers`; suma ScreenRegister + Cardinal | 👀 |
| 11 | `portadas` (assets para Figma) | Rutas, sin export | `/portadas` (guía), un asset por URL y estado, `/sitio-cardinal` y la tabla de variables de c2 (`docs/portadas-assets.md`) | 👀 |

Las specs se escriben una a una: del caso 1 existen `pieces/base-app-banco.md`, `pieces/c1-flujo-en-fleet-ui.md`, `pieces/c1-otp-como-nodo.md`, `pieces/c1-modal-instanciar.md` y `pieces/c1-instanciar-y-cambiar-banco.md`.

## Caso 2 · Skill de modo de marca
| Orden | Pieza | Tipo | Construye | Estado |
| --- | --- | --- | --- | --- |
| 1 | `c2-skill-a-modo-figma` | MP4 (apps reales) | Grabación de Claude desktop y Figma: la skill lee `/sitio-cardinal`, entrega el JSON, se importa a `styles`, se publica la librería y la plantilla pasa a Cardinal. Sin código: `encode.sh --full`, cortes en `DECISIONS.md` (14 nov) | ✅ es |

## Video de las portadas (`npm run encode-cover`) ✅
Construido el 8 nov 2026, sobre el plan del 2 nov (con los ajustes del 8 nov en
`DECISIONS.md`). Cuatro videos: `c1-portada` y `c2-portada` (uno para los dos temas) y
`c3-portada` y `c3-portada-dark`. Originales en `exports/portadas/figma/`; salida en
`exports/portadas/video/` (MP4, póster y, en c2 y c3, still). El comando está en
`ARCHITECTURE.md`. Pendiente: copiarlos a `mi-portafolio` (otro prompt).

## Preguntas abiertas
- Versión para celular de las recreaciones: se decide después de ver las piezas en el
  sitio.
- Proporción de cada pieza en el registro del sitio: sale del alto final del frame.
- Nombre de los archivos en inglés dentro del sitio: se decide allá.
