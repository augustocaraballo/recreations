# Sistema de diseño de las recreaciones

Un solo sistema para las herramientas internas de los casos 1 y 3: Fleet UI y el
Backoffice. La referencia de estructura y claridad es Atlassian/Jira. Los tokens propios
(grises, azules, radios, Poppins) evitan que se reconozca Atlassian o shadcn.

Estos valores son la regla vigente. Cuando Augusto corrige algo general, se cambia aquí y
se registra en `DECISIONS.md`.

## Escenario
- El frame es el campo azul del sitio, **#2A5263**. Encima, la interfaz es una hoja clara
  (fondo blanco, radio 16 solo arriba, shadow-xl) **centrada**: 32 px de azul arriba y a
  los dos lados (976 px de interfaz a 1x), y cortada por el borde inferior del frame. Es la
  vista de trabajo, recortada, con el mismo lenguaje que la variante "componente suelto".
- **Variante "componente suelto"** (`frame.variant = 'loose'`): un solo componente
  ocupa el lugar de la hoja, con sus mismas reglas. Centrado en horizontal, con el margen
  superior de 32 px, radio 16 solo arriba y cortado por el borde inferior del frame (sin
  azul debajo). Sin sombra y sin el borde que lleva dentro de la interfaz. La usa una
  pieza que muestra un componente de cerca, sin la pantalla completa.
- **Variante "lámina de comparación"** (`frame.variant = 'field'`, desde
  `c1-dos-versiones-plantilla`): sin hoja. Las piezas van directo sobre el campo azul, con
  32 px de relleno, cada una sobre fondo blanco con radio 20 y sin borde. Encima de cada
  una, su nombre en **Hanken Grotesk** (la fuente del sitio, `font-site`): semibold 16
  blanco y, debajo, regular 14 blanco al 75 %. Solo para comparar pantallas, no para una
  vista de trabajo.
- Ancho de diseño único: **1040 px a 1x** para todas las piezas, para que cada componente
  se vea del mismo tamaño en todas. Se exporta a 1600 px (`deviceScaleFactor` 1600/1040) y
  en el sitio se ve a ~704 px (×0,68), el ancho de la columna del caso en desktop.
- **Ningún texto por debajo de 13 px a 1x** (label y caption). En el sitio queda en
  ~8,8 px (13 px) y ~9,5 px (14 px), por debajo de 10 px, y se acepta: las piezas se leen
  como capturas de una interfaz. La regla aplica al render, no a los valores del catálogo:
  una opción "12 px" en un select se escribe tal cual. Excepción: lo decorativo, que no
  hace falta leer, como la "Aa" de la muestra de estilo (11 px). Otra excepción: el texto
  de consola (las alertas del panel de Fleet), a 12 px en monoespaciada, porque se lee como
  bloque.
  Otra: el texto dentro de una pantalla de la app del banco mostrada a escala (una
  miniatura o un recorte, como en `c1-dos-versiones-plantilla`), que se lee como una
  captura. Lo de la pieza alrededor (nombres, encabezados) sigue con el mínimo.
- **Si el mensaje de una pieza depende de leer un texto de 13–14 px**, se encuadra más de
  cerca y se escala el componente (como la pieza 16, a ×1,5) en vez de mostrar la
  pantalla completa a ×1.
- **Excepción "panorámica" (sin usar todavía):** 1280 px, solo para piezas cuyo mensaje es
  la estructura y no el texto. La pide su spec con el porqué, y lo que haya que leer lo
  dicen el caption o una pieza de detalle a 1040. Las piezas del caso 3 son todas de 1040.

## Color
Escalas de 10 pasos (0–9). El paso 5 es el color de referencia.

| Escala | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| gray | #FFFFFF | #F6F7FE | #EDF0FA | #DCDFEE | #B8BDD1 | #9BA0B7 | #65697C | #515466 | #393C4C | #222432 |
| sky | #F5FBFF | #E2F3FF | #C5E7FF | #94D3FE | #63B8EF | #2B96D3 | #187DB8 | #09608E | #004567 | #002F48 |
| royal | #F8FAFF | #E9F0FF | #D3E2FF | #B2CAFE | #87ACFE | #3A64CE | #2C52B4 | #1D3E99 | #112C7A | #061B5C |
| red | #FFF8F8 | #FFEBE9 | #FFD6D2 | #FFB5AE | #FF857D | #D74745 | #B73031 | #98171E | #73020E | #4B0006 |
| orange | #FFF9F5 | #FFECE1 | #FFD8C2 | #FFB98E | #F39253 | #E67A2A | #C76410 | #A65002 | #813C00 | #5E2A00 |
| yellow | #FFFBF1 | #FEF3D7 | #FBE6B5 | #F8D787 | #F5CC62 | #F0C13E | #BC9202 | #907006 | #6A5101 | #473501 |
| green | #F2FEF5 | #DFF8E6 | #C1EECF | #96DEAF | #67C58B | #2BA162 | #0C874D | #046D3D | #02502B | #00351A |

### Roles
| Rol | Token |
| --- | --- |
| Fondo | gray 0 |
| Fondo secundario (sidebar, zonas) | gray 2 |
| Hover de fila o ítem; cabecera de tabla | gray 1 |
| Borde general | gray 3 |
| Borde fuerte, íconos inactivos, placeholder | gray 5 |
| Texto terciario | gray 6 |
| Texto secundario | gray 7 |
| Texto primario | gray 8 |
| Títulos | gray 9 |
| Botón primario | fondo sky 6, texto blanco; hover sky 7 |
| Acento sin texto (foco, indicador, selección) | sky 5 |
| Interactivos secundarios (tabs, enlaces) | royal 5; hover royal 6 |
| Selección en un configurador (outline) | sky 5, 2 px |
| Avatar | fondo royal 5, iniciales blancas |
| Acción destructiva | fondo red 6, texto blanco |
| Éxito / advertencia / error / info | green / orange / red / sky: texto paso 7 sobre fondo paso 1 |

### Badges
7 colores × 4 jerarquías. Todas las combinaciones pasan 4,5:1. En los selectores, los
colores van en este orden: azul (sky), azul oscuro (royal), gris, rojo, naranja, amarillo
y verde. Sky es el color por defecto.

Selector de color: cuadrados de 24 px con radio 4 (el de los badges), a 12 px entre sí.
El elegido lleva un anillo sky 5 de 2 px separado 2 px; los demás, al hover, el mismo
anillo en gray 4. Los anillos siguen la forma de la muestra. La muestra de estilo "Aa"
sigue siendo un círculo.

| Jerarquía | Fondo | Texto | Borde |
| --- | --- | --- | --- |
| Relleno oscuro | paso 7 (sky: paso 6, el del botón primario, 4,50:1) | blanco | — |
| Relleno claro | paso 1 | paso 8 | — |
| Outline | transparente | paso 7 | paso 5, 1 px |
| Solo texto | transparente | paso 7 | — |

Medidas: 20 px de alto, 8 px de relleno horizontal, radio 4, tipo caption (13/18, peso
regular).

Muestra de estilo: un círculo de 24 px con "Aa" de 11 px en peso regular, como los badges, centrada, y los colores de su badge
(relleno oscuro: lleno con Aa blanca; relleno claro: fondo claro con Aa oscura; outline:
solo borde; solo texto: solo la Aa).

## Tipografía
Solo Poppins, 400 y 600. Tracking 0. Sin mayúsculas sostenidas (tampoco en las
cabeceras de columna). Cifras tabulares en tablas y fechas.

| Rol | Tamaño / interlineado | Peso | Uso |
| --- | --- | --- | --- |
| heading.lg | 18 / 24 | 600 | Título de la vista |
| heading.md | 16 / 24 | 600 | Título de modal y de panel |
| heading.sm | 14 / 20 | 600 | Título de sección; nombre en una celda |
| body | 14 / 20 | 400 | Celdas, inputs, botones, menús |
| label | 13 / 18 | 600 | Cabeceras de columna, rótulos |
| caption | 13 / 18 | 400 | Ayuda bajo un campo; rótulos de pares dato/valor; badges |

## Espacio y densidad
- Ritmo: 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48. La misma relación lleva siempre el mismo
  espacio.
- Controles (botón, input, select, filtro): 32 px de alto.
- Tabla: cabecera de 36 px; filas de 52 px si una celda tiene dos líneas, 44 px si no.
- Paneles: relleno de 16 px; separación entre grupos de 24 px. Main: relleno de 24 px.

## Radios
4 badges y chips · 8 botones, inputs, selects e ítems · 12 paneles, popovers, calendario y
cards · 16 modales y la hoja.

## Elevación
Sombras de Tailwind teñidas con gray 9 (alfa), sin tokens en Figma.

| Nivel | Uso | Sombra |
| --- | --- | --- |
| 0 | Superficie | ninguna |
| 1 | Ítem arrastrándose, cards, botón flotante de fila | shadow-sm |
| 2 | Popover, calendario, menú, select abierto | shadow-md |
| 2b | Panel derecho flotante | shadow-lg |
| 3 | Modal | shadow-lg + velo gray 9 al 40 % |
| Hoja | La interfaz sobre el campo azul | shadow-xl |

## Íconos
Phosphor, peso Regular. 16 px en controles y 20 px en navegación. Color gray 7; activo, el
del texto que acompaña.

- El botón de acciones (menú de una fila, de una cabecera, de cualquier objeto) usa **tres
  puntos verticales** (`DotsThreeVertical`), en todas las interfaces de todos los casos.
- Volver: flecha a la izquierda (`ArrowLeft`) en un botón secundario de 32 × 32.
- **Un componente con nombre lleva su ícono de tipo** (`fleet.md` §2) a la izquierda del
  nombre, en todas las piezas: en el título de la cabecera de la vista, a 20 px en
  royal 5. Si es una plantilla o una instancia, el de plantilla (abajo).
- **Plantilla o instancia de plantilla: `PuzzlePiece` outline en royal 5** (`TemplateIcon`),
  **en lugar** del ícono de flow, sin fondo ni otro ícono. En todas las piezas: canvas,
  panel, select, listado y modal.

## Movimiento
- Lo que traen shadcn/Radix (popover, modal, select), sin cambios.
- Reordenar: la animación de dnd-kit.
- Expandir y colapsar una card: transición de altura de 200 ms, ease-out.
- Abrir el panel derecho: slide desde la derecha con un leve fundido, 250 ms, ease-out
  (`tw-animate-css`, como el Sheet de shadcn). Nada con `prefers-reduced-motion`.
- Nada animado que no sea parte de la interacción de la pieza.
- El cursor es el real de Augusto: no se dibuja ningún cursor.

## Componentes compartidos
Se construyen cuando una pieza los necesita. Estos son los valores de partida.

- **Header de la app:** 56 px, blanco, borde inferior gray 3. A la izquierda, logo
  ficticio + nombre del producto ("Backoffice" o "Fleet"). El logo es solo un ícono Phosphor
  en peso Bold, 24 px, royal 5, sin fondo: Tray en Backoffice, Stack en Fleet (se queda
  Stack: las recreaciones prometen marcas ficticias). A la derecha, la cuenta: avatar
  "AC", el banco **de la cuenta elegida** (Banco Norte, o Banco Cardinal si la pieza está en
  esa cuenta) y la bandera de su país (Chile).
- **Sidebar de la app:**
  - Fondo gray 2. Ancho de 232 px abierto y 56 px cerrado (solo íconos).
  - Header propio con el nombre del producto y un botón pequeño con flecha para colapsar.
  - Ítem: 32 px, radio 8, ícono de 20 px. Activo: fondo blanco, texto gray 9 600 e ícono
    royal 5. Hover: gray 3.
  - Subítem: sangría de 28 px, sin ícono, body gray 7. Activo: gray 9 600 con una barra
    royal 5 de 2 px a la izquierda.
- **Sidebar de Fleet** (`FleetSidebar`, solo Fleet; el del Backoffice no cambia). Mismo
  fondo, anchos e ítems, pero sin título ni botón arriba. De arriba abajo:
  - **Caja de cuenta y espacio:** blanca, radio 8, **borde gray 4** (un paso más oscuro que las demás cajas) y divisor
    gray 3. Fila de
    cuenta de 44 px en blanco; fila de espacio de 36 px en gray 1 (el espacio vive dentro de
    la cuenta). Cada una: ícono royal 5 de 20 px, nombre en body gray 9 y chevron gray 7.
  - **Colapsar:** `CaretDoubleLeft` + "Colapsar", centrado, body gray 7, sin borde.
    Colapsado, solo `CaretDoubleRight`.
  - Un divisor gray 3 y el menú, todo en un grupo (sin divisores dentro).
  - Colapsado (56 px): la misma caja con los dos íconos (cuenta más alta, espacio en
    gray 1), el botón de expandir, el divisor y los íconos del menú.
- **Botón:**
  - Primario: sky 6.
  - Secundario: blanco con borde gray 3.
  - Destructivo: red 6.
  - Todos de 32 px, radio 8 y tipo body.
- **Botón de filtro:**
  - 32 px, borde gray 3, radio 8, body gray 8 y caret.
  - Con valor aplicado: fondo royal 1, borde royal 3, texto royal 7 y el valor resumido.
- **Botón + del canvas (Fleet):** círculo de 40 px, abajo a la derecha, shadow-md, ícono
  blanco de 20 px. Degradado en diagonal de sky 6 (abajo a la izquierda) a #40E0D0 (arriba
  a la derecha); hover, de #2F6BC4 a #2BB8CC, con fundido de 150 ms. **Aprobado**
  (26 oct 2026). Los tres colores quedan como constantes con nombre, fuera de la escala:
  solo los usa este botón.
- **Popover / menú:** radio 12, shadow-md, ítems de 32 px.
- **Panel de propiedades de Fleet:** el panel lateral a 256 px, con la cabecera del nodo y
  el botón + empujado a su izquierda (`fleet.md` §3 y §3.4).
- **Tabla:**
  - Cabecera: 36 px, fondo gray 1, label gray 7 y borde inferior gray 3.
  - Filas: separadas por borde gray 3; hover gray 1.
  - Celda de dos líneas: principal en heading.sm gray 9, secundaria en body gray 7.
- **Botón de fila (tres puntos verticales):** 32 × 32, blanco, borde gray 3, radio 8, ícono gray 7 y
  shadow-sm. Aparece al hover, fijo a la derecha. Nunca primario ni azul.
- **Ítem de lista reordenable:**
  - 32 px, radio 8.
  - Asa de seis puntos en gray 5, visible al hover.
  - Seleccionado: fondo sky 1, texto gray 9.
  - Posición (#1, #2…) en gray 5. Da 2,6:1 sobre blanco y 2,3:1 sobre sky 1, bajo 3:1:
    aceptado, porque la posición es secundaria a la clave.
  - 6 px entre asa, texto y papelera.
- **Panel izquierdo del configurador:** header (buscador y tabs) con relleno de 12 px;
  lista con relleno de 4 px. El botón + junto a los tabs es el de las pestañas (24 × 24),
  alineado a la derecha del panel.
- **Selección en un configurador:** outline sky 5 de 2 px alrededor de la cabecera y las
  celdas de la columna (o del elemento).
- **Campos (input, select):** 32 px, borde gray 3, radio 8, body gray 8. Rótulo encima en
  label gray 7. Foco: anillo sky 5, solo con teclado (`focus-visible`): elegir con el mouse
  no deja el campo marcado. Un select pegado al borde inferior (como el del footer de
  Fleet) abre hacia arriba (`side="top"`).
- **Switch:** activo sky 6, inactivo gray 4.
- **Control segmentado:** contenedor gray 2, radio 8. Segmento activo: blanco, shadow-sm,
  texto gray 9 600. Variante **compacta** (`compact`): 28 px de alto y texto de 13 px, para
  la cabecera compacta o una barra dentro de un panel. Con ícono, el segmento lleva solo
  el ícono (16 px) y el nombre va como `aria-label`.
- **Card:** blanca, borde gray 3, radio 12, relleno 16.
- **Badge de versión** (v1.4, v2.0…): siempre en azul, fondo sky 1 y texto sky 7, en el
  listado y en el modal. La versión más nueva lleva al lado un badge **"Latest"** en
  verde (green 1, texto green 7): la última subida, no un estado.
- **Card de componente (listado de Fleet):** blanca, borde gray 3, radio 12, sin relleno
  propio ni acciones. Franja de arriba con relleno 16 y borde inferior gray 3: ícono de
  tipo + nombre en heading.sm y las fechas en caption gray 7. Cuerpo en dos columnas: la
  miniatura de borde a borde a la izquierda (304 × 190, sin marco; el radio es el de la
  card) con un botón secundario de 32 × 32 `ArrowsOut` abajo a la derecha, a 8 px; a la
  derecha, las versiones sobre gray 1 con relleno 12: filas blancas de 40 px, radio 8,
  8 px entre filas (badge de versión · punto de estado de 8 px · fecha en caption gray 7 ·
  abrir y tres puntos, secundarios de 32 × 32 a 8 px). Se ven las que caben junto a la
  miniatura (hasta 3) y "Ver más" en body royal 5 si hay más.
- **Card reordenable y colapsable (dato de una columna):** relleno 16 en los cuatro lados.
  Fila de arriba: asa de 16 px gray 5 en la esquina superior izquierda, la clave en
  heading.sm gray 9 y un chevron gray 7 a la derecha (abajo si está colapsada, arriba si
  está expandida). La fila entera es el botón que expande y colapsa, y no cambia al
  expandir. Expandida, los campos van debajo, a todo el ancho.
- **Panel lateral (panel derecho):** 320 px, fondo blanco, borde gray 3, radio 12 y
  shadow-lg. **Flota sobre el main** a 8 px del borde de la interfaz (arriba, a la derecha
  y abajo), sin empujarlo: el main no cambia de ancho. Entra deslizándose de derecha a
  izquierda con un leve fundido (desde 50 %), 250 ms, ease-out; con
  `prefers-reduced-motion`, sin animación. En una vista con cabecera propia (Etapas y
  estados), es el mismo panel (radio, borde, sombra y 8 px de margen), pero empieza 8 px
  bajo esa cabecera y es hermano del contenido: al abrirse, su hueco crece de 0 a 336 px
  en los mismos 250 ms, así que el contenido se angosta a la par mientras el panel entra
  deslizándose con el fundido. Cabecera fija con el título en heading.md y un botón X (32 × 32, ícono de 16 px gray 7,
  hover gray 1) a la derecha. Debajo, secciones con relleno 16 y divisores gray 3 de borde
  a borde, que hacen scroll si no caben. Títulos de sección en heading.sm.
- **Cabecera de la vista (configurador)** (`ViewHeader`): a todo el ancho del main, relleno
  de 8 arriba y abajo y 16 a los lados, y borde inferior gray 3; el main no lleva relleno
  propio. A la izquierda, el botón volver (`ArrowLeft`, secundario de 32 × 32) y, a 12 px,
  el título en heading.md (con su ícono de tipo, si lo tiene); a la derecha, el control
  segmentado y el botón primario, a 8 px. En todas las cabeceras de vista.
  Variante **compacta** (`compact`, desde `c1-instanciar-y-cambiar-banco`): volver de
  28 × 28 y control segmentado compacto, 44 px en total; para una vista que necesita el
  alto. El default no cambia.
- **Vista de herramienta en paneles** (como Variables de Fleet): paneles blancos de borde a
  borde, de alto completo entre la cabecera de la vista y el footer, separados por
  divisores gray 3. Sin cards ni relleno exterior; cada panel lleva su propio relleno. Texto
  de la vista a 13 px (caption; rótulos y títulos de grupo en semibold). Sin barras de
  scroll: lo que no cabe queda cortado por el footer.
- **Grupos al estilo Figma (tabla de variables):** encabezado sin fondo en caption gray 6
  con borde inferior gray 3. Cada grupo es una fila con aire arriba: la ruta en gray 6
  regular y el último nivel en gray 9 semibold ("palette / " gris, "primary" oscuro); un
  grupo de un solo nivel va entero en gray 9 semibold. Las filas, con sangría, de 32 px y
  sin líneas entre ellas.
- **Editor de Markdown:** dos paneles iguales lado a lado, cada uno con borde gray 3 y
  radio 8: a la izquierda el texto en crudo (monoespaciada, con su sintaxis) y a la derecha
  el render (`VersionNotes`).
- **Lista de ítems a todo el ancho (árbol):** la lista lleva 8 px a los lados; filas de
  32 px en body (como las celdas de la tabla), con relleno 12 a la izquierda y 16 a la
  derecha y radio 8 (como los ítems de la 17): el fondo sky 1 del seleccionado y el gray 1
  del hover ocupan toda la fila. Chevron gray 5 de 16 px a la izquierda (derecha si está
  colapsada, abajo si está expandida), en una columna que reservan todas las filas.
  Subítems con sangría de 28 px. Cada grupo lleva un subtítulo en label gray 7, alineado
  con el título de la vista, sin divisor entre grupos.
  **En una vista de herramienta en paneles** (como el árbol de nodos del editor de Fleet,
  desde `c1-arbol-espejo-de-layers`): filas de 28 px, texto a 13 px (caption) y sangría de
  12 por nivel, para que un árbol profundo quepa en un panel angosto.
- **Modal:** radio 16, shadow-lg, velo gray 9 al 40 % sobre la hoja (no sobre el campo
  azul). 48 px bajo el borde superior de la hoja y centrado en horizontal: crece hacia
  abajo sin saltar y cae en píxeles enteros.
  - Cabecera fija con borde inferior gray 3 (12 arriba y abajo, 24 a la izquierda y 12 a
    la derecha): título en heading.md, una acción del contenido (como "Añadir pestaña") y
    la X en la esquina (32 × 32, ícono de 16 px gray 7, hover gray 1, como el panel).
  - Body con relleno 24 que hace scroll si no cabe. Acciones abajo a la derecha, a 8 px,
    con 24 de relleno.
  - Abre y cierra con fundido y escala leve (`zoom-in-95`, 200 ms, como el Dialog de
    shadcn), sin retraso; nada con `prefers-reduced-motion`. No mueve el foco al abrir ni
    lo devuelve al cerrar, para que no aparezca un anillo en la toma.
  - **Modal por pasos** (variante, `centered` + `animateSize` en `DialogContent`; el
    default no cambia): **centrado en el frame**, en horizontal y en vertical, y su ancho y
    alto se animan entre pasos (200 ms, ease-out), para que se lea como el mismo modal que
    crece. El alto medido se redondea a par para caer en píxeles enteros. Título en
    heading.sm; nombres de opción en semibold, descripciones en caption gray 7. Si un paso
    tiene un contenido largo, el modal toma un alto fijo y solo ese contenido hace scroll,
    con la barra visible.
- **Card de un ítem editable (modal):** card de radio 12, borde gray 3 y relleno 16, con
  8 px entre cards. Arriba, la fila: asa gray 5, campos y papelera. Un bloque hijo, si
  hay, va 12 px debajo, alineado con el primer campo: fondo gray 1, radio 8, relleno 12,
  rótulo en label gray 7, el campo y una ayuda en caption gray 7, a 4 px.
- **Pestañas:** fila con borde inferior gray 3 y 16 px entre pestañas (`Tab`). Pestaña de
  40 px en body gray 7; activa en royal 5 600 con un indicador de 2 px sobre el borde. Un
  + secundario de 24 × 24 a la derecha de la última, centrado en la fila: 8 px de aire
  sobre la línea. **Todo + junto a tabs es este botón** (`TabAddButton`), en todas las
  piezas.
- **Pares dato/valor:** rótulo en caption gray 7 sobre el valor en body gray 9, a 4 px. En
  una fila, 32 px entre pares; en una grilla, 16 px entre filas y 24 entre columnas.
- **Cabecera de datos (detalle):** botón volver y, a 12 px, el nombre en heading.lg con el
  RUT debajo en body gray 7; 16 px debajo, los pares en una fila, alineados con el botón
  volver; el botón de acciones (secundario, 32 × 32) a la derecha. 24 px hasta las pestañas y 24 de las pestañas al contenido.
