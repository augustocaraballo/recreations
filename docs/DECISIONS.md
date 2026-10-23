# Bitácora de decisiones

Una entrada por decisión: fecha, qué y porqué. La más reciente va arriba y manda.
Si una corrección es una regla general, también se actualiza `DESIGN.md` en el mismo
commit. Claude lee solo las 10 entradas más recientes.

## 2026-10-23
Ronda de correcciones de la pieza 17 (manda sobre las entradas de abajo del mismo día):
- **La hoja va centrada en todas las piezas con hoja:** 32 px de azul arriba y a los dos
  lados, radio 16 solo arriba, cortada abajo (en `DESIGN.md` y `Frame`). Cambia la pieza
  15, que hay que re-exportar (es y en): pierde 32 px de ancho, gana el margen azul derecho
  y "Estado" baja a la segunda línea de filtros, junto a "Aplicar filtros". La 16 usa la
  variante suelta y no cambia. *Porqué: la hoja que se salía por la derecha cortaba el
  panel derecho; centrada, con azul a los lados, las piezas con hoja y la variante suelta
  de la 16 se leen como una serie.*
- **Panel derecho flotante** [RECREACIÓN en §3]: sobre el main, a 8 px del borde de la
  interfaz, radio 12, borde gray 3 y shadow-lg. No empuja el main: filtros y "Añadir
  columna" se quedan quietos detrás. Entra con slide desde la derecha y fundido desde 50 %,
  250 ms, ease-out (`tw-animate-css`, ya instalado); nada con `prefers-reduced-motion`.
  *Porqué: como el Sheet de shadcn; el main no salta al abrir el panel.*
- **Vista previa de la tabla con las claves de los datos, en una sola fila** [HECHO en §3]:
  `requestId`, `applicantName` / `applicantDocument`, `product`, `stage` y `state`. La
  última columna absorbe el ancho que sobra, para que el outline de Solicitante quede
  delante del panel (44 px libres). *Porqué: en la configuración no se ven los datos del
  ejecutivo, y con claves dos filas serían idénticas.*
- **Frame de la pieza 17: 1040 × 672** (video de 1600 × 1034). El panel flotante empieza
  8 px bajo el header y mide 584 px, más que su contenido (571): no hace scroll y "Eliminar
  columna" se ve entero; el borde del frame corta el final del panel. *Porqué: a 650, con
  el margen de 8 px, el borde cortaba el botón.*
- **Panel izquierdo:** header con relleno de 12 px, lista con relleno de 4 px, 6 px entre
  asa, texto y papelera, y el + junto a los tabs secundario, con borde. Numerales en gray
  5, con 2,6:1 sobre blanco y 2,3:1 sobre sky 1: Augusto lo acepta bajo 3:1. *Porqué:
  correcciones de Augusto; en `DESIGN.md` para el próximo panel izquierdo.*
- **`RequestCell` se deshizo:** las celdas vuelven a la pieza 15, porque la 17 ya no pinta
  datos. Las capturas de la 15 salieron idénticas byte a byte (es y en) antes del cambio
  del frame.

- **Pieza 17: frame normal de 1040 × 650 a ×1, panel derecho con las cards colapsadas y
  la X sin función.** El panel mide 571 px y caben 562: el borde corta solo su relleno
  inferior. Se queda a ×1 aunque el ítem #2 se vea a ~9,5 px y la cabecera a ~8,8 px en el
  sitio: el mensaje se lee por el movimiento y la selección, y a ×1,25 la tabla quedaría
  en ~166 px. Ritmo: 1,5 s quieto al inicio y ~3 s quietos con el panel abierto. *Porqué:
  aplicar la regla de video vigente y la de legibilidad a 704 px.*
- **Buscador del panel izquierdo con el placeholder "Buscar" ("Search")** [HECHO en §3].
  *Porqué: Augusto lo recuerda del producto.*
- **"Añadir columna" en una fila sobre la tabla, alineado a la derecha del main.**
  *Porqué: como última cabecera quedaba fuera de la vista, y §3 lo pone "en el header de
  la tabla".*
- **Íconos de Configuración en el sidebar: Rows, Article, FlowArrow y LockKey**
  [RECREACIÓN en §1], separados de Solicitudes y Reportes por un divisor gray 3.

## 2026-10-22
- **En el sitio las piezas se ven a ~704 px (×0,68), no a ~800; la producción no cambia**
  (1040 px a 1x, mínimo 13 px, export a 1600). El texto de 13 px queda en ~8,8 px y el de
  14 px en ~9,5 px, y se acepta. Se quita la regla "ningún texto por debajo de 10 px en el
  sitio". Regla nueva: si el mensaje de una pieza depende de leer un texto de 13–14 px, se
  encuadra más de cerca y se escala el componente (como la pieza 16, a ×1,5) en vez de
  mostrar la pantalla completa a ×1. *Porqué: la columna de 704 en `mi-portafolio` mejora
  la lectura del caso, las piezas se leen como capturas de una interfaz y se revisó en el
  sitio con la pieza 15.*
- **Ritmo de video: 1,5 s quieto al inicio, unos 3 s quietos después de la última acción
  y más de 5 s en total.** Reemplaza el de 1 s y 2 s. La pieza 16 se recodificó desde la
  misma toma con `--hold-start 1.5 --end 5.1`: la expansión termina a los 1,6 s de la
  grabación, quedan 3,5 s quietos y el video dura 6,6 s. *Porqué: con 4 s no da tiempo de
  leer lo que se abre, y por encima de 5 s el sitio muestra la pausa.*
- **Flujo de video fijo, en `CLAUDE.md`:** Augusto graba pantalla completa en `?rec=1` y
  recorta en QuickTime; la curva de color vale para todos los videos porque no cambia ni
  el perfil de color ni el equipo; ritmo por defecto de 1 s al inicio y 2 s al final; la
  verificación de color se hace en Chrome. *Porqué: que lo aprendido en la pieza 16 se
  aplique a los videos siguientes sin depender de la conversación.*
- **MP4 con transferencia sRGB y póster sin etiquetas de color; salida exacta de 1600 ×
  1120.** Corrige el porqué de la curva: la grabación no se ve oscura en Chrome, que
  convierte su transferencia BT.709; se ve oscura en ffmpeg y en el póster. La curva lleva
  los valores a los tokens y la etiqueta sRGB hace que Chrome los muestre tal cual.
  *Porqué: en el Mac el póster no se veía del mismo color que el video. En Chrome, con
  BT.709, el campo del video se veía #305C6F y el del póster #2A5164; ahora, #2A5264 y
  #2A5164.*
- **Las opciones de npm van tras `--`**, también en `npm run capture -- <id> --lang en`.
  `exports/en/c3-backoffice-chile.png` se revisó y está en inglés. *Porqué: sin `--`, npm
  se queda con `--lang` y el script exporta en español.*
- **Corrección de color en `encode.sh` con una curva por canal**, calculada con los colores
  conocidos del frame (campo, hoja, sky 6, gray 3 y los grises 7–9 del texto) y guardada
  para todos los videos. En `ARCHITECTURE.md`, con cuándo vale y cómo se recalcula
  (`scripts/calibrate.ts`). *Porqué: macOS oscurece la grabación de pantalla y ninguna
  conversión estándar lo corrige (P3 → sRGB lo empeora); la curva sale de los colores
  conocidos del frame.*
- **`encode.sh`: `--hold-start` y `--end`** para ajustar el ritmo sin regrabar, y las
  opciones se pasan tras `--` (`npm run encode -- …`). *Porqué: la toma de la pieza 16
  empezaba sin el segundo quieto y la pausa final duraba ~5 s.*
- **Variante de Frame "componente suelto"** (en `DESIGN.md`), usada en la pieza 16: el
  panel sin hoja blanca, centrado, con el margen superior y el radio de la hoja solo
  arriba, cortado por abajo, sin borde izquierdo ni sombra. Reemplaza el panel alineado al
  borde derecho. *Porqué: el blanco de la hoja ancha parecía una pantalla vacía; el
  componente solo, con el radio y el corte de la hoja, se lee como una parte real de la
  interfaz.*
- **Pieza 16: las cards se expanden y colapsan de verdad**, con clic en la cabecera o en el
  chevron y una transición de altura corta. Es la única interacción de la pieza. Estado
  inicial: las dos cards colapsadas y el scroll arriba del todo. La cabecera de la card no
  cambia al expandir. *Porqué: el video muestra que el PM decide la presentación de cada
  dato, sin enseñar todos los campos a la vez.*
- **Pieza 16 pasa a ser video (MP4).** *Porqué: un panel largo como imagen rompe el scroll
  del caso; el video mantiene un alto fijo y lo importante se ve desde el primer segundo.*
- **Pieza 16: solo el panel, sin la columna Solicitante.** Reemplaza la entrada de la
  columna junto al panel. *Porqué: si no se recrea la interfaz completa (tabla, filtros),
  la columna sola no va.*
- **Pieza 16: frame de 1040 × 728 y panel a ×1,5**, alineado al borde visible del frame
  (no al de la hoja, que se sale 16 px) y con alto fijo: las secciones hacen scroll por
  dentro y la cabecera queda fija. *Porqué: así no se corta el relleno derecho y el primer
  fotograma muestra el título, Nombre visible y la card expandida.*
- **Panel derecho: botón X, cards colapsables y el asa en la esquina de la card.** Son del
  producto real y están en §3 de `products/backoffice.md` y en `DESIGN.md`. Reemplazan
  "sin botón de cerrar" y "el asa en la línea del rótulo Dato". *Porqué: corrección de
  Augusto; así era el producto.*
- **`encode.sh` se adelanta a la pieza 16**, el primer video. Detecta el frame con una
  máscara del color del campo y `cropdetect`, y agrega `/opt/homebrew/bin` al PATH. *Porqué:
  la 16 es ahora el primer video.*
- **Pieza 16 muestra la columna configurada junto al panel.** *Porqué: el panel solo dejaba
  600 px vacíos y el lado a lado prueba que la columna es un contenedor de datos.*
- **Pieza 16: panel entero a ×1,2** (CSS `zoom`), anclado al borde derecho de la hoja y a
  toda su altura. A su izquierda, a la misma escala, la columna Solicitante de la pieza 15
  (cabecera y 3 filas, con el outline de selección). Frame de 1040 × 1212. *Porqué:
  Augusto comparó el panel entero a ×1,2 con la sección Datos sola a ×1,5 y eligió ver el
  panel completo.*
- **Panel lateral:** fondo blanco, borde izquierdo gray 3, divisores de borde a borde y
  relleno 16 en cada sección. En `DESIGN.md`. *Porqué: corrección de Augusto en la pieza
  16; la 17 usa el mismo panel.*
- **Card de dato:** relleno 16 en los cuatro lados, el asa como ícono pequeño en la línea
  del rótulo "Dato" y los campos a todo el ancho. En `DESIGN.md`. *Porqué: con el asa
  como columna aparte, los campos perdían ancho.*
- **Diseño de la card:** rótulo "Diseño" y debajo dos selects en una fila, Color y
  Tamaño, cada uno con su rótulo. El color se escribe solo con su nombre, sin punto de
  color, y el tamaño, como "14 px". El panel no tiene botón de cerrar. *Porqué:
  decisiones de Augusto al aprobar el plan de la pieza 16.*
- **La regla de 10 px aplica al render en el sitio, no a los valores del catálogo.** El
  tamaño "12 px" de la card se queda: es un dato del producto, no texto de la pieza. En
  `DESIGN.md`. *Porqué: el catálogo describe el producto real.*
- **Si una clase nueva de Tailwind no se ve en `npm run dev`, se reinicia el servidor.**
  Con Vite 8, las clases de un archivo creado después de arrancar el servidor no
  entraron al CSS hasta que se regeneró (el build sí las tenía). *Porqué: así se vio la
  pieza 16 sin rellenos en la primera revisión.*

## 2026-10-21
- **"Backoffice" es nombre de producto:** junto y sin traducir en los dos idiomas, como
  "Fleet". En el texto corrido en inglés, el concepto genérico sí es "back office". En
  `GLOSSARY.md`. *Porqué: corrección de Augusto en la revisión de la pieza 15.*
- **Pieza 15: sidebar abierto.** *Porqué: prueba mejor la columna Solicitante (nombre +
  RUT) con el popover abierto, y el corte de Estado a la derecha es coherente con la hoja
  que se sale del frame.*
- **Pieza 15: regla del popover de fecha.** Se alinea al borde izquierdo del botón de
  fecha. La cabecera Solicitante y al menos dos filas completas de esa columna siempre se
  ven; que tape otras cabeceras es aceptable. *Porqué: la pieza prueba el vocabulario del
  cliente y el filtro de fecha a la vez.*
- **Logo ficticio: solo el ícono del producto**, Phosphor Bold de 24 px en royal 5, sin
  cuadrado ni relleno. Tray en Backoffice, Stack en Fleet. En `DESIGN.md`. Reemplaza al
  cuadrado royal 5 con el ícono en blanco. *Porqué: corrección de Augusto
  en la revisión de la pieza 15.*
- **Botón primario más claro:** sky 6 pasa de #0073A9 a #187DB8, el tono más claro que pasa
  4,5:1 con blanco (4,50:1). Sky 7 (hover) pasa de #035B87 a #09608E, a medio camino entre
  sky 6 y sky 8 en OKLCH, para que la escala siga pareja (6,83:1 con blanco; 6,01:1 sobre
  sky 1). Cambiado en el JSON de tokens y en `DESIGN.md`. *Porqué: corrección de Augusto en
  la revisión de la pieza 15.*
- **Ancho de diseño único de 1040 px** (antes 800), exportado a 1600. Label y caption pasan
  a 13/18 y la regla es "ningún texto por debajo de 10 px en el sitio", en lugar de "texto
  mínimo de 14 px a 1x". Las alturas de las specs de c3 se reescalaron ×1,3 (siguen siendo
  provisionales) y el escalado de la pieza 16, de ×1,5 a ×1,95. Se documenta la excepción
  "panorámica" de 1280 px, sin usarla. *Porqué: las interfaces enterprise se usan a
  1280–1440 y comprimirlas a 800 las hace ver falsas; un solo ancho mantiene el sistema
  consistente entre piezas.*
- **TypeScript 7 y Vite 8.** Son las versiones que instaló npm en el scaffold. Si algo raro
  falla (un error de tipos que no tiene sentido, un plugin que no carga), lo primero que se
  sospecha es la versión. *Porqué: las dos son recientes y es posible que todavía no todo el
  ecosistema esté al día con ellas.*
- **Valores de partida.** Los valores de DESIGN.md que no se han visto renderizados (alto
  de cada frame, margen de la hoja, switch, control segmentado, foco de los campos, escala
  ×1,5 de la pieza 16) son una propuesta. Augusto los valida en la primera revisión de cada
  pieza. *Porqué: el sistema se definió por escrito, sin Figma.*
- **Repo aparte, Vite y una sola rama (main).** *Porqué: no hay rutas, SEO ni servidor. Vite
  arranca al instante y ahorra a Claude leer la documentación de Next. Nada se publica, así
  que no hace falta una rama de trabajo.*
- **Español e inglés desde el día uno**, con las cadenas en `src/i18n/` y el glosario.
  *Porqué: traducir el MDX y los diagramas es barato; volver a abrir las recreaciones cada
  vez que cambie el MDX, no.*
- **"Estado", nunca "Situación"**, en la columna y en el filtro. *Porqué: es el nombre por
  defecto y la palabra que usan los PM.*
- **Pieza 17: el arrastre ocurre en el panel izquierdo**, no en la cabecera de la tabla.
  *Porqué: en el MVP no se arrastraban las cabeceras.*
- **Pieza 17 selecciona Solicitante**, la misma columna de la pieza 16. *Porqué: la 17 da
  el contexto y la 16 el detalle; se leen como una secuencia.*
- **Pieza 18: la pestaña nueva es "Riesgo", tipo API.** *Porqué: Riesgo y Firma eran las
  pestañas que solían ser API, y así se ve el select de APIs.*
- **Filtros sin botón propio; un "Aplicar filtros" para todos.** *Porqué: así funcionaba el
  producto real.*
- **Sin filtro de producto.** *Porqué: hay flujos en que el solicitante no elige producto.*

## 2026-10-19
- **Chile y Banco Norte**; el documento de la empresa es el RUT. *Porqué: el caso 3 muestra
  un cliente concreto con su país.*
- **Poppins, Phosphor y tokens propios**, con Atlassian/Jira como referencia de estructura.
  *Porqué: que no se reconozca shadcn ni Atlassian.*
- **El cursor es el de Augusto**: los videos se graban a mano, no con animaciones
  programadas. *Porqué: realismo.*
