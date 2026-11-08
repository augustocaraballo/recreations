# Arquitectura

## Alcance
Prototipos de alta fidelidad para producir piezas visuales (PNG y MP4). Cada pieza es una
pantalla con **solo** las interacciones que se ven en ella. La regla de oro: no se
desarrolla nada que no se vea o no se use en una pieza.

### Fuera del alcance (no se construye)
- Backend, persistencia, `fetch`, login, permisos reales y rutas entre pantallas de la app.
  El estado vive en memoria y los datos son fixtures tipados.
- Responsive. Cada pieza vive en un frame fijo; la versión para celular solo existe si su
  spec la pide.
- Modo oscuro, temas y marcas de banco en la interfaz interna.
- Interacciones que la pieza no muestra. Si un botón se ve pero no se usa en el video, se
  dibuja y no hace nada. Ejemplos: el buscador del panel izquierdo, el menú de tres puntos,
  la papelera.
- Componentes "por si acaso" y abstracciones genéricas. Un componente compartido nace
  cuando una segunda pieza lo necesita.
- Tests unitarios, Storybook, CI, despliegue y analítica.
- Figma (code layers u otros): nada lo impide, pero no se diseña para eso.

## Stack
- **Vite + React + TypeScript estricto.** Sin Next.js: no hay rutas, SEO ni servidor, y
  Vite arranca al instante.
- **Tailwind CSS v4** con los tokens de `tokens/recreaciones-primitivos.tokens.json`
  convertidos a variables CSS en `src/system/tokens.css`. El JSON es la fuente: si cambia,
  se regenera el CSS.
- **shadcn/ui** como base de los componentes (se copian a `src/system/ui/` y se re-estilizan
  con nuestros tokens). Se usa lo que shadcn ya resuelve: estados, foco, popovers, modales.
  - **Íconos:** si un componente de shadcn trae íconos de `lucide-react`, se cambian por
    Phosphor al copiarlo y se desinstala `lucide-react`. Nunca queda en `package.json`.
  - `components.json` se escribió a mano (sin `shadcn init`) para no pisar nuestro CSS.
    `npx shadcn add <componente>` deja el archivo en `src/system/ui/`.
  - `cn()` (`src/system/lib/utils.ts`) usa `extendTailwindMerge` con nuestras escalas de
    texto, radios y sombras. Si se agrega una escala propia, se agrega también ahí.

### Dependencias permitidas
| Paquete | Para qué |
| --- | --- |
| react, react-dom, vite, typescript | La base |
| tailwindcss v4 y su plugin de Vite | Estilos |
| Lo que instale `shadcn` por cada componente (Radix, react-day-picker para el calendario, etc.) | Comportamiento de los componentes |
| @fontsource/poppins | Poppins 400 y 600 servida en local: las capturas no dependen de la red |
| @fontsource/manrope | Manrope 400, 600 y 700 de la app de Banco Norte (caso 1), en local |
| @fontsource/source-serif-4, @fontsource/ibm-plex-sans | Source Serif 4 600 (títulos) e IBM Plex Sans 400 y 600 de la app de Banco Cardinal (caso 1), en local |
| @fontsource/hanken-grotesk | Hanken Grotesk 400 y 600, la fuente del sitio, en local: los nombres de las láminas de comparación sobre el campo |
| @fontsource/m-plus-1-code | M PLUS 1 Code 400, en local: los valores en bruto y el snippet de las portadas |
| @phosphor-icons/react | Íconos (Regular) |
| @dnd-kit/core, @dnd-kit/sortable | Reordenar arrastrando |
| playwright (dev) | Capturas para revisar y exportar PNG |

Cualquier otra se pide primero.

ffmpeg no es del repo: se instala en la Mac con `brew install ffmpeg`.

## Estructura
```
CLAUDE.md
docs/
  ARCHITECTURE.md   DESIGN.md   DECISIONS.md   PLAN.md   GLOSSARY.md
  products/         backoffice.md, fleet.md, app-banco.md
  pieces/           <id>.md, una spec por pieza
tokens/             recreaciones-primitivos.tokens.json (fuente de los colores)
src/
  main.tsx          lee la URL y monta la pieza
  stage/            Frame (campo azul + hoja), índice de piezas, tecla R, modo grabación
  system/           tokens.css, ui/ (shadcn re-estilizado), componentes compartidos
  bank/             la app del banco (caso 1): tokens por banco, BankScope, Scaled, pantallas
  data/             fixtures tipados (base A2), con claves iguales en los dos idiomas
  i18n/             es.ts y en.ts: todas las cadenas visibles
  pieces/<id>/      la pieza: index.tsx y lo que solo ella usa
scripts/
  capture.ts        PNG con Playwright
  encode.sh         MP4 y póster con ffmpeg
  encode-cover.sh   MP4, póster y still de las portadas de Figma
exports/            salida, fuera de git
```

## Cómo se ve una pieza
- `npm run dev` y luego `/` muestra el índice con un enlace por pieza y por idioma.
- `/<id>` es la pieza en español; `/<id>?lang=en`, en inglés.
- `?rec=1` es el modo grabación: página blanca, solo el frame, sin índice.
- **Tecla R:** devuelve la pieza a su estado inicial, para repetir tomas.
- El frame mide 1040 px de ancho a 1x (1280 si la spec pide la excepción panorámica de
  `DESIGN.md`). El alto lo fija la spec de cada pieza.

## Exportar
| Comando | Qué hace | Salida |
| --- | --- | --- |
| `npm run shot <id>` | Captura rápida es + en a 1x para que Claude revise | `exports/_review/` |
| `npm run capture -- <id> [--lang en]` | PNG final del frame, `deviceScaleFactor: 1600/1040` (1600 px de ancho), sin metadatos | `exports/<lang>/<id>.png` |
| `npm run covers` | Las 14 portadas del caso 1 (`c1-portadas`), es y en, a 2x (1600 × 1600) | `exports/portadas/<lang>/<Screen>-<marca>.png` |
| `npm run encode -- <grabación.mov> <id> [--lang en] [--hold-start <s>] [--end <s>] [--cut <a>-<b>]… [--speed <f>]` | Recorta al frame, corrige el color, escala a 1600, MP4 y póster | `exports/<lang>/<id>.mp4` y `<id>-poster.png` |
| `npm run encode-cover -- <video> <nombre> [--poster-at <s>] [--still-at <s>]` | Portada de Figma (3040 × 1440, 30 fps): sin recorte ni curva, escala a 2560 × 1212, CRF 20 → 28 hasta entrar en el presupuesto | `exports/portadas/video/<nombre>.mp4`, `-poster.png` y `-still.png` |
| `node scripts/calibrate.ts <video>` | Mide los colores de referencia e imprime la curva de color (ver abajo) | consola |

Las opciones que empiezan con `--` van después de un `--` separador
(`npm run encode -- …`): sin él, npm se las queda y el script no las recibe.

**Videos.** Augusto graba con su cursor real (macOS, Cmd+Shift+5 en Chrome, pantalla
completa, en `?rec=1`) y recorta en QuickTime. `encode.sh` detecta el frame en el primer
cuadro (el campo #2A5263 sobre la página blanca del modo grabación), recorta a ese
rectángulo y exporta con las especificaciones del sitio:

- H.264, 30 fps, sin audio, `yuv420p`, `-movflags +faststart`;
- 1600 px de ancho, ≤ 150 KB por segundo y ≤ 6 MB;
- el póster es el último cuadro, en PNG.

Opciones de ritmo, para ajustar una toma sin regrabar:
- `--hold-start <s>`: repite el primer cuadro `<s>` segundos al inicio.
- `--end <s>`: corta la grabación en el segundo `<s>` (de la grabación, sin contar el
  hold). Sirve para acortar la pausa final. macOS no graba cuadros mientras la pantalla
  está quieta, así que el script repite el último cuadro hasta completar la duración.
- `--cut <a>-<b>`: quita los segundos `<a>` a `<b>` de la grabación (sus tiempos, como
  `--end`) y junta lo que queda. Se repite para varios cortes:
  `--cut 7.00-8.00 --cut 11.20-12.38`. El último cuadro antes del corte dura hasta el
  primero después, así que un corte en un tramo quieto no se nota. Conviene cortar donde
  el cursor está quieto: en medio de un movimiento, el cursor salta. Para encontrar esos
  tramos, `ffprobe -show_entries frame=pts_time` lista los cuadros; los huecos entre
  ellos son pantalla quieta.
- `--speed <f>`: reproduce la toma `<f>` veces más rápido, desde el inicio hasta el
  último cuadro de la grabación (el último cambio en pantalla, cursor incluido). El quieto
  final (de ese cuadro al `--end`) y el `--hold-start` conservan su duración, así que el
  `--end` se sigue midiendo igual: último cuadro + la pausa que se quiere. Las
  transiciones de la interfaz también se aceleran. **No pasar de 1,4×** (el script avisa);
  si la toma tiene un arrastre, un factor menor, porque es la acción que más cuesta seguir.

Ritmo por defecto: 1,5 s quieto al inicio, unos 3 s quietos después de la última acción
y más de 5 s en total, para que el sitio muestre el botón de pausa. Para el `--end`: el
segundo en que termina la última acción en la grabación (se ve con
`ffmpeg -i <grabación> -vf freezedetect=n=0.001:d=0.2 -f null -`) más esos ~3 s.

**Color.** La grabación de pantalla de macOS guarda valores más oscuros que los tokens
(el campo #2A5263 llega como #224554) y los etiqueta con la transferencia BT.709. Chrome
convierte esa transferencia al mostrar el video, pero ffmpeg no, y el póster sale oscuro.
Ninguna conversión estándar de ffmpeg reproduce lo que hace Chrome. Por eso `encode.sh`:
1. aplica una curva por canal (`CURVES`, con `curves=interp=pchip`) que lleva los valores
   medidos de colores conocidos del frame a sus tokens: el campo, la hoja, sky 6 del
   switch, el gray 3 de un divisor y los grises 7, 8 y 9 del texto;
2. etiqueta el MP4 con la transferencia **sRGB**, para que Chrome muestre esos valores tal
   cual (con BT.709 los aclara: el campo se veía #305C6F);
3. escribe el póster **sin etiquetas de color** (ni cICP, ni gAMA, ni cHRM), como los PNG
   de `capture.ts`: sin etiquetas se lee como sRGB.

Verificado en Chrome 155 (22 oct 2026): el campo se ve #2A5264 en el video y #2A5164 en el
póster. Los colores planos quedan a ±2 del token; el texto y las líneas finas, a unos
pocos puntos, por el antialias y el submuestreo de croma.

**Tamaño.** El MP4 y el póster miden exactamente 1600 × (1600 / 1040 × el alto del frame),
con el alto leído de `frame` en `src/pieces/<id>/index.tsx` y redondeado al par más
cercano (yuv420p): 1600 × 1120 para 728 y 1600 × 1034 para 672 (1033,8).

- **Vale para** la pantalla y el perfil de color con que se midió: la Mac de Augusto, su
  pantalla integrada y el perfil por defecto, grabando con Cmd+Shift+5 en Chrome (22 oct
  2026). Augusto no va a cambiar ni el perfil ni el equipo: la curva vale para todos los
  videos.
- **Se recalcula** si cambia la pantalla, el perfil de color, la herramienta de grabación
  o la versión de macOS, o si un color medido se aleja más de 2 del token:
  1. Grabar unos segundos de `c3-panel-de-columna?rec=1` tal como abre (cards colapsadas,
     scroll arriba). Las zonas que mide el script son lugares de ese primer cuadro.
  2. `node scripts/calibrate.ts <grabación.mov>`: imprime lo medido contra cada token y
     la línea `CURVES=…`.
  3. Pegar esa línea en `scripts/encode.sh`, codificar y verificar con
     `node scripts/calibrate.ts exports/es/c3-panel-de-columna.mp4` (lee los valores del
     archivo) y, a ojo o con una captura, en Chrome junto al póster.
  4. Si la hoja no da #FFFFFF tras la compresión, adelantar el punto blanco: el último
     punto antes de `1.0000/1.0000` pasa a `0.9843/1.0000`, como en la curva actual.

**Nombres.** El archivo se llama como el id de la pieza: `<id>.png`, `<id>.mp4`,
`<id>-poster.png` y, si existe, `<id>-mobile…`. El idioma es la carpeta (`exports/es/`,
`exports/en/`). Cómo se llama el inglés en el sitio se decide allá.

Los archivos de `exports/` se copian a mano al repo del sitio:
- imágenes y pósters en `visuals/assets/case-N/`;
- videos en `public/media/case-N/`.

## Verificación
- `npm run check` = `tsc --noEmit` + `vite build`. Tiene que pasar antes de cada commit.
- Claude revisa su captura de `npm run shot` contra la checklist de la spec antes de
  entregar. Una captura por iteración, no más.

## Git
- Una sola rama: **main**. Aquí nada se publica, así que no hace falta una rama de trabajo.
- Un commit por pieza aprobada y uno por cada ronda de correcciones.
- `exports/` y `node_modules/` van en `.gitignore`.
