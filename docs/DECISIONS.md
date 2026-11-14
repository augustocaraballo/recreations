# Bitácora de decisiones

Una entrada por decisión: fecha, qué y porqué. La más reciente va arriba y manda.
Si una corrección es una regla general, también se actualiza `DESIGN.md` en el mismo
commit. Claude lee solo las 10 entradas más recientes.

## 2026-11-14 · c2-skill-a-modo-figma: grabación de apps reales, con `--full` y tolerancia ±5 (Augusto)
*Porqué: el video graba Claude desktop y Figma, no una pieza en `?rec=1`. No hay campo
`#2A5263` que encontrar ni carpeta en `src/pieces/`, y esas apps no renderizan el color
como Chrome, que es con lo que se calibró la curva.*
- **`encode.sh --full`:** deja la pantalla completa y saca el alto de la grabación
  (3024 × 1724 → 1600 × 912). No pide la carpeta de la pieza.
- **Excepción de color para grabaciones de apps reales (Figma y Claude desktop):** se usa
  la curva de siempre y la tolerancia es **±5** en vez de ±2. Medido en Chrome en el
  último cuadro: el lienzo de Figma `#F5F5F5` sale `#FAFAFA`, el blanco sale `#FFFFFF` y el
  primary de Cardinal `#B33F76` sale `#B04279` (`#AF4178` en el póster). Sin la curva,
  el desvío llegaba a 12.
- **Cortes de la toma** (tiempos de la grabación): 10,35–20,2 (después de "Loading a
  skill"), 22,2–52,15 (quedan 2 s de "Running a command" y salta al JSON), 60,1–61,6
  (diálogo de guardado), 84,4–88 ("Publishing library") y 97,2–98,7 ("Updating assets").
  `--hold-start 1.5`, `--speed 1.4` y `--end 115.34` (3 s después del último cuadro).
  Dura 51,6 s. "Loading a skill" se ve ~1 s.
- **`--crop 12`** (Augusto, 14 nov): se veían las esquinas redondeadas de la ventana con el
  fondo de pantalla detrás. El radio mide ~40 px en la grabación y la curva, con el borde
  de 1–2 px de la ventana, sale entera con 12 px por lado. 3000 × 1700 → **1600 × 906**,
  video y póster. Revisadas las cuatro esquinas en el primer cuadro, en Figma y en el
  último, y su píxel en todo el video: nunca aparece el fondo.

## 2026-11-09 · c1-auditoria-de-layers, la compone Augusto en Figma (Augusto; manda sobre la spec original)
*Porqué: el mismo esquema que `c1-espejo-de-variables`. Las líneas entre layers y cards se
ajustan mejor a mano, y el export sale de Figma.*
- **Composición y líneas en Figma:** el panel de layers a la izquierda, Fleet a la derecha
  y las líneas de cada layer que es componente a su card. Se exporta en **SVG** desde Figma:
  es, en y mobile. Se descarta el frame de 1040 hecho en código.
- **Este repo entrega la ruta `/figma/c1-auditoria-fleet`:** el listado de Componentes
  en su pestaña Figma, solo, sin `AppShell` ni `FleetSidebar`. Va sin título ni líneas.
  - Las miniaturas van en Norte.
  - **Cards:** las cinco del árbol, con una versión cada una y **"Al día"** en todas.
    Ninguna lleva "Cambios sin traer".
  - **Versiones:** los valores los aprobó Augusto. La última de cada componente es
    anterior a la v2.1 de la plantilla en UI.
  - **FormRegister:** el form recortado de `src/figma/Screens.tsx`, en vez del ícono del
    tipo.
- **Las cards miden 736 en vez de 696:** con el badge en lugar del punto, la fecha de la
  versión necesitaba 40 px más en inglés. La hoja mide 784 × 1527.

## 2026-11-09 · c1-espejo-de-variables aprobada y c1-dos-versiones-plantilla corregida, las dos desde Figma (Augusto)
*Porqué: las dos composiciones se ajustaron a mano en Figma, así que su export sale de
allá y no de `npm run capture`.*
- **c1-espejo-de-variables: aprobada.** La composición final la armó Augusto en Figma:
  - **a la izquierda, Figma**, con su selección real en `Header / title`;
  - **a la derecha, Fleet**, capturado desde `/figma/c1-espejo-fleet`, con la misma banda
    azul en esa fila.

  Se exporta como **PNG desde Figma**: 1600 × 732, es y en del mismo tamaño, y el campo
  en #2A5263 medido en Chrome. Los archivos están en `exports/<lang>/c1-espejo-de-variables.png`.
- **c1-dos-versiones-plantilla: corregida** en Figma por Augusto.
  - **Qué cambió:** ajustes menores en el texto (una cifra mal ubicada).
  - **Formato:** se exporta como **SVG desde Figma**: viewBox de 768 × 450 en es y en, texto
    en contornos (sin fuentes), sin imágenes y campo en #2A5263. Los archivos están en
    `exports/<lang>/c1-dos-versiones-plantilla.svg` y reemplazan a los PNG de 1600 × 1077.
    Pesan ~550 KB (es) y ~500 KB (en).

## 2026-11-09 · c1-espejo-de-variables, la compone Augusto en Figma (Augusto; manda sobre las dos de abajo)
*Porqué: la composición (dos interfaces, campo, títulos y resaltado) se ajusta mejor a mano
en Figma que iterando en código.*
- **Composición en Figma:** Augusto arma Figma + Fleet lado a lado, el contorno en
  `Header / title`, el campo y los títulos, y exporta el PNG. La captura final ya no sale
  de `npm run capture`.
- **Este repo entrega solo Fleet**, en la ruta `/figma/c1-espejo-fleet` (`?lang=en`,
  `?rec=1`), para capturarla con el plugin.
  - Es una réplica de la pestaña Variables de la estrella con la colección `data`:
    encabezado, Colección y Modo, árbol de grupos y tabla. No lleva galería ni contorno.
  - **Filas:** de `Stepper / label` a `Phone / label`, las mismas de la captura de Figma
    (Augusto). Manda sobre el "hasta `BusinessRut / label`" de las entradas de abajo.
  - Mide 676 × 573, con la hoja blanca, radio 16 y alto hug. El alto lo da la tabla.
  - La columna izquierda mide 200 y la tabla 476, con columnas de 120 + 178 + 178 (en la
    estrella son 176 y 436), porque los nombres de `data` no caben. Las demás medidas son
    las de la estrella.
  - Usa marcado propio para el plugin (flex, `aria-label`, propiedades completas), no
    `VariablesPanel`, que dibuja con `<table>` y atajos de Tailwind.
- **Se descarta la lámina en código:** se revierte `c1-dos-versiones-plantilla` y se
  borran `FieldComparison`, la pieza `src/pieces/c1-espejo-de-variables/` y los textos
  "Figma" / "Fleet UI".
- **Sigue `VariablesPanel`** en `src/system/`. La estrella lo usa, y sus capturas son
  idénticas byte a byte a las de antes del cambio.
- **`src/assets/figma/variables-data.png`** va en el repo: es la fuente del lado de Figma.

## 2026-11-09 · c1-espejo-de-variables, lámina de comparación (Augusto; manda sobre la entrada de abajo)
*Porqué: "uno sobre otro" no se leía como comparación. El formato comparativo ya existe
(`c1-dos-versiones-plantilla`) y la captura nueva, sin sidebar, cabe en una hoja.*
- **Descarta "uno sobre otro" y la hoja única.**
  - Va como las piezas comparativas: campo azul, dos hojas lado a lado, título y
    subtítulo encima de cada una, y una línea divisoria al medio.
  - Se usa el componente existente; si hace falta, la excepción panorámica de 1280.
- **Izquierda:** la captura nueva de Figma, sin sidebar: solo la tabla. Título "Figma",
  subtítulo "Multibrand Design System".
- **Derecha:** Fleet en modo Banco Cardinal, sin la columna de grupos: el select de Modo
  arriba, el breadcrumb y la tabla con las mismas filas (`Stepper / label` a
  `BusinessRut / label`). Título "Fleet UI", subtítulo "Banco Cardinal".
- **Títulos y subtítulos:** son nombres propios, iguales en es y en, pero van en los
  archivos de idioma.
- **Resaltado de `Header / title`:** en Figma quedó corrido, porque se cambió la captura y
  los offsets eran de la anterior. Se mide sobre la captura nueva y se verifica con
  `npm run shot`: tiene que calzar con la fila en los dos lados.
- **Siguen vigentes de la entrada de abajo:** Default y Cardinal, las filas, el
  contorno sky 5 de 2 px y `VariablesPanel` en `src/system/`.

## 2026-11-09 · c1-espejo-de-variables, cambio de spec antes del plan (Augusto)
*Porqué: con tres modos lado a lado, la captura de Figma no se lee a 1040 px. Además, la
fila que conviene destacar es una donde los modos se ven distintos.*
- **Lado de Figma:**
  - se ven solo los modos Default y Banco Cardinal. Norte queda fuera del borde de la
    captura; no se borra con edición;
  - la captura se recorta sin la barra de macOS, las pestañas, la columna de íconos ni
    el ícono de sincronización. Quedan el sidebar de Collections/Groups y la tabla;
  - nunca se muestra por encima de su tamaño real (está a 2x).
- **Composición** (plan aprobado): uno sobre otro. Lado a lado, la captura quedaba a 0,5×
  y no se leía.
  - Figma va arriba a 1x y Fleet abajo, con los grupos bajo los grupos y la tabla bajo
    la tabla.
  - Va en la hoja de siempre, sin etiquetas "Figma" ni "Fleet UI".
  - El código de la pestaña pasa a `src/system/VariablesPanel.tsx`, compartido con la
    estrella.
- **Filas:** de `Stepper / label` a `FormRegister / BusinessRut / label`, en los dos
  lados. La captura se recorta justo después de esa fila. Fleet muestra exactamente las
  mismas filas y en el mismo orden, en modo Banco Cardinal.
- **Resaltado:** la fila destacada lleva un contorno sky 5 de 2 px y radio 4, igual en
  los dos lados. En Figma va como una capa sobre la imagen.
- **Fila destacada:** pasa a ser `Header / title` ("Registra tu empresa" / "Registre su
  empresa"), en vez de `ButtonContinue / label`.
- **Descripción del Header:** en Figma sale truncada, y es real. Fleet puede truncarla
  igual.

## 2026-11-09 · Specs al archivo de Figma armado (Augusto; reemplaza a la del 8 nov sobre las rutas `/figma`)
*Porqué: el archivo de Figma ya está armado (TPL - Cuenta corriente + librería Multibrand
Design System), y las specs y los JSON tienen que decir lo mismo que él.* Aplica a
`c1-espejo-de-variables` y `c1-auditoria-de-layers`.
- **Modo Default de `data`:** queda en español de Chile, con los textos de Norte (tú). Ya
  no va en inglés como proponía la spec.
- **Consent:** se parte en 3 variables de `data`: `text`, `link` y `textEnd`.
- **Ni `Container` ni `Body`:** los dos nodos ya no existen. Esto reemplaza el nodo `Body`
  de la entrada del 8 nov.
  - Los forms tienen ancho fijo: 480 en Desktop y Tablet, 342 en Mobile.
  - Las instancias de adentro de los forms van en FILL.
- **`SidebarBrand` vuelve y es obligatorio:** visible en Desktop y oculto (no borrado) en
  Tablet y Mobile. Esto reemplaza el "sin `SidebarBrand`" del 8 nov. El `Stepper` se ve en
  los 3 dispositivos y es responsive.
- **Foto del `SidebarBrand`:** cambia por modo con dos booleanas en `data`:
  - `photoNorte`: Default false, Norte true, Cardinal false;
  - `photoCardinal`: false, false, true.
  En Default no hay foto: queda el color primario sólido.
- **`data` suma `BusinessChecking/SidebarBrand/`:** `title`, `tagline`, `steps/1`–`4`,
  `photoNorte` y `photoCardinal`. Ahora `data` tiene 42 variables, antes 34.
  - Los textos salen de `bank.panel` y `bankCardinal.panel` en `src/i18n/es.ts`.
  - `title` es "Cuenta Corriente Pyme" en los tres modos.
  - Default lleva los textos de Norte.
- **Árbol de capas:**
  - los textos del Header se llaman `Title` y `Description`;
  - cada campo es un componente local del TPL con una instancia de la librería adentro
    (`Input` o `Checkbox`);
  - `Stepper` y los botones vienen de la librería.
  El árbol completo está en `c1-auditoria-de-layers`.

## 2026-11-08 · Rutas `/figma/<Screen>` para el archivo de Figma (Augusto)
*Porqué: capturar con el plugin las 3 pantallas, en 3 dispositivos, con las capas
nombradas y las variables vinculadas.* Detalle en `figma-archivo-design-system.md` §8.
- **Sin `SidebarBrand`:** desktop es la vista de portada de 800 × 800.
- **Tablet y mobile:** 768 y 390, con el alto según el contenido. Mobile lleva padding 24 y
  dígitos OTP de 44 × 56 con gap 8.
- **Nodo `Body`** entre `Stepper` y `Content`, en los tres dispositivos. En desktop
  centra el `Content` con `flex: 1`; `margin: auto` no sirve porque Figma no lo entiende.
- **Las piezas aprobadas no cambian:** las rutas cargan en un chunk aparte. Las 54 capturas
  de piezas y portadas se ven igual que antes.

## 2026-11-08 · Tokens DTCG de `styles` (121) y `data` (34) para Figma (Augusto)
*Porqué: los JSON son el contrato entre recreaciones y "Multibrand Design System". Figma
los importa y el código saca de ellos sus variables CSS.* Detalle en
`figma-archivo-design-system.md` §2 y §3. Reemplazan los `styles-*` del 31 oct.
- **Prueba del plugin** (`/figma/prueba-nombres`):
  - vincula por nombre de variable CSS contra el `codeSyntax` WEB, en `var(--x)` o `--x`;
  - sin variable CSS, vincula por valor;
  - nombra las capas con `aria-label`;
  - flexbox se convierte en auto layout.
  **Las rutas `/figma` no llevan valores literales.**
- **`codeSyntax`** = `var(--<ruta con guiones>)`, con las mayúsculas de la ruta. Los
  scopes son específicos, nunca `ALL_SCOPES`.
- **Asignaciones:**
  - el título va en `typography/h1`;
  - el stepper, en `palette/primary/light`;
  - la caja del checkbox, en `palette/grey/100` (gray 2 en Default);
  - textos y bordes, con los grises de hoy.
- **Tipografía sin uso en las pantallas**, para quitar empates (detalle en el doc, §2):
  - `h2` a `h6` van de 22/30 a 14/20, con la familia y el peso del título de cada banco;
  - `subtitle1`: 16/24, peso 500;
  - `caption`: 12/16, peso 400;
  - `overline`: 12/16, peso 600 y `letterSpacing` 1.
- **Ícono de Otp en las rutas `/figma`:**
  - el ícono va en `primary/main`;
  - el círculo también va en `primary/main`, con la capa al 12 % de opacidad (no un color
    con alfa). No hay variables nuevas.
- **`npm run tokens:css`** genera `src/figma/tokens.css`, en bloques `[data-mode]`. Solo
  lo usan las rutas `/figma`: las piezas aprobadas no se tocan.

## 2026-11-08 · `npm run encode-cover`, los videos de las portadas (Augusto)
*Porqué: los exports de Figma Motion no tienen el campo azul de las grabaciones ni
necesitan la curva de macOS. Un script aparte deja intactos los videos que ya pasaron por
`encode.sh`.*
- **Ajustes al plan del 2 nov:** sin `--speed` ni `--interp`, porque los tiempos de Figma
  ya están afinados. Se agrega `--still-at`. El póster es el cuadro 0 por defecto (también
  en c2, que es el fondo ocre vacío, como dice el registro de mi-portafolio). No se
  calcula el color dominante: los placeholders ya están en el registro.
- **Cuatro videos, no seis** (Augusto, 8 nov): *c1 y c2 son un solo video para los dos
  temas y no usan el color paper.* Su cuadro 0 se compara con el placeholder del registro
  (`#2A5262` y `#B0632C`), no con el paper. `c3-portada-light.mp4` se renombró
  `c3-portada.mp4`.
- **Entrada:** `exports/portadas/figma/`, en `.gitignore` de forma explícita (`exports/`
  ya lo cubría entero). Los cuatro miden 3040 × 1440 a 30 fps, sin audio y en sRGB. **Las
  duraciones no son las esperadas:** c1 dura 7,23 s (se esperaban 7,6), c2 6,53 s (7,4) y
  c3 5,30 s (5,4). Se codificaron tal cual.
- **Salida:** 2560 × 1212 con `lanczos`, H.264 `-preset slow`, 30 fps, yuv420p, sin
  audio, faststart, etiquetas sRGB como `encode.sh`. CRF desde 20, de 2 en 2 hasta entrar
  en 150 KB/s (KB = 1000 B) y 6 MB, con tope en 28: si no entra, se queda en 28 y avisa.
  Póster y still salen del MP4 codificado, como RGB sin etiquetas de color.
- **Stills, del registro de mi-portafolio** (ajustados en la QA): c1 no tiene, porque su
  póster es también su still. c2 en 6,03 s (cuadro 181), no en 6,55, y c3 en 4,0 s
  (cuadro 120), en los dos temas.

| Video | CRF | KB/s | MB | Cuadro 0 en Chrome (video / póster) | Esperado | 1.º vs último (PSNR) |
| --- | --- | --- | --- | --- | --- | --- |
| `c1-portada` | 20 | 107 | 0,77 | `#2A5262` / `#2A5262` | `#2A5262` | 44,6 dB |
| `c2-portada` | 22 | 136 | 0,89 | `#B0632C` / `#B0632C` | `#B0632C` | 80,3 dB |
| `c3-portada` | 22 | 143 | 0,76 | `#F3F4F1` / `#F3F3F1` | `#F4F4F1` | 89,0 dB |
| `c3-portada-dark` | 22 | 138 | 0,73 | `#1A1816` / `#1A1716` | `#1A1816` | idénticos |

- Medido en Chrome (Playwright, `channel: 'chrome'`), en las cuatro esquinas: el color es
  el mismo en las cuatro y la diferencia es de 1 como máximo. Los MP4 y los pósters miden
  2560 × 1212, y los pósters no traen cICP, gAMA, cHRM, sRGB ni iCCP.
- **c1 no cierra perfecto:** en el original de Figma, el cursor del último cuadro queda
  corrido unos píxeles respecto del primero. Al volver al inicio del bucle, el cursor
  da un salto chico. Lo demás es idéntico.

## 2026-11-07 · c1-instanciar-y-cambiar-banco, re-corte, `--speed 1.25` e inicio de 0,75 s (Augusto)
*Porqué: el video se sentía lento frente al resto del caso (todo el caso 1 va a 1,25×), y
las grabaciones originales (.mov) ya no estaban, así que no se pudo pasar por `encode.sh`.*
- **Se re-cortaron los MP4 ya codificados**, no las grabaciones: ffmpeg directo, sin
  recorte de campo ni curva de color (ya venían aplicados). 1600 × 1040, 30 fps, yuv420p,
  sin audio, faststart, las mismas etiquetas sRGB y **CRF 16 sin tope de bitrate**, para
  compensar la segunda compresión. Los anteriores quedan en `exports/_backup-2026-11-07/`.
- **Tiempos, sobre el MP4 anterior:** se toma la toma desde la primera acción hasta que
  termina el cambio a Cardinal (es 0,20–8,90 s; en 1,45–10,50 s), se acelera 1,25× y se
  rodea de 0,75 s quietos al inicio y 3 s al final, sin acelerar.
- **Inicio de 0,75 s, no 1,5 s** (Augusto, 7 nov): *el quieto del inicio se sentía
  largo.* Excepción al ritmo por defecto solo para esta pieza. Se recodificó desde el MP4
  del 30 oct (el respaldo), con todo igual salvo el inicio: así sigue siendo una sola
  recompresión. Recortar sin recodificar no era posible: el MP4 de 1,5 s no tiene un
  cuadro clave en 0,75 s. El póster es el mismo cuadro, pero no idéntico byte a byte (ruido
  de x264: PSNR de 60 dB en es y 53 dB en en).
- **Corte del select abierto:** se quita parte del tramo en que el cursor queda quieto
  sobre Banco Cardinal (es 7,40–8,20 s; en 9,30–9,73 s). En el MP4 nuevo se ve 0,60 s
  quieto (es) y 0,63 s (en). El select sigue abierto más tiempo mientras el cursor baja
  hasta Cardinal: ese tramo no se corta, porque el cursor saltaría.
- **No se cortó la pausa de Variables:** el tramo de 1,5–3,8 s (es) no es una sola pausa.
  Incluye el clic en el ícono de abrir y un recorrido del cursor hasta Variables, y sus
  quietos duran 0,63 y 0,83 s (ya menos de 1 s). `freezedetect` no ve el cursor, que es
  chico: los tramos se miden con la diferencia entre cuadros (`tblend` + `signalstats`
  YMAX).
- **Resultado:** es 10,1 s, 444 KB (44 KB/s); en 10,6 s, 552 KB (51 KB/s). Dentro del
  presupuesto. PSNR del último cuadro nuevo contra el anterior: 45 dB. El texto más chico
  (hex de Por defecto y miniaturas de la galería), comparado lado a lado, no muestra
  pérdida visible.
- **Verificado en Chrome 157** (Playwright, `channel: 'chrome'`): campo #2A5264 en el
  video y #2A5164 en el póster, hoja #FFFFFF y sky 6 #177CB7 en el botón Guardar/Save, en
  es y en. Pósters de 1600 × 1040, sin etiquetas de color (solo IHDR, pHYs, IDAT, IEND),
  con Cardinal aplicado.

## 2026-11-01 · Assets de las portadas para Figma (Augusto)
Spec: `docs/portadas-assets.md` (v2, movida desde la carpeta CV). Rutas propias
`/portadas`, `/portadas/<id>?rec=1&state=<estado>` y `/sitio-cardinal`, fuera de
`src/pieces/` (código en `src/portadas/`). Sin cambios en las piezas exportadas: las 28
capturas de `shot` y las 12 de `covers` son idénticas byte a byte antes y después
(`c1-modal-instanciar` (es) salió distinta una vez y en tres repeticiones fue idéntica).
- **Idioma:** todo lo de bancos va solo en español, también con `?lang=en`; los datos,
  siempre en inglés. `lang=en` solo existe en `c1-selector-cerrado` y `-abierto`. Por eso
  hay un archivo de textos solo en español, `src/i18n/portadas-es.ts`: excepción a "toda
  cadena en es y en". La guía enlaza `/c1-portadas` solo en español.
- **Variables de la portada c2:** 8 filas con los nombres de `figma-archivo-design-system.md`.
  El radio del botón es `button/borderRadius`, no `shape/buttonRadius`. El valor flotante
  del radio es "4px".
- **ScreenRegister + Cardinal** se suma a `covers.ts`: `npm run covers` exporta 14 PNG.
- **Dependencia:** `@fontsource/m-plus-1-code` (latin y latin-ext, 400) para los valores y
  el snippet, aprobada.
- **Selector de modo dibujado estático** (no el `Select` de Radix): el plugin captura un
  estado a la vez y un select abierto de verdad bloquea la página. Mismas clases.
- **c3-tabla con anchos de columna fijos**, medidos en la pieza (784,75 px): si no, vaciar
  la fila de a41f-90c2 movía las columnas entre estados.
- 🟡 **Textos del sitio de Cardinal:** las bajadas de los productos destacados, los enlaces
  de cada columna del pie, "Síganos" y "© 2026 Banco Cardinal".
- 🟡 **Diseño del sitio:** barra de segmentos y pie en brand 9, banner en brand 1 con la foto
  a la derecha (60 %), accesos rápidos en tarjetas con el ícono sobre brand 1 y productos
  destacados sobre brand 0. Íconos: Bank, HandCoins, CreditCard, Car, Receipt y MapPin.
  Redes con los logos de Phosphor, sin enlace.
- 🟡 **c2-encargo:** 560 px, radio 20, borde gray 3, Hanken Grotesk 16 y un caret (`#caret`)
  en los dos estados; enviar es un círculo de 32 con `ArrowUp`.
- 🟡 **c3-snippet:** 15/24, relleno 20 × 24, radio 12. Los valores flotantes, 15/24 con una
  muestra de color de 16 px y radio 3. Cursor de 17 × 24.
- 🟡 **Marco del navegador:** barra de 44 px en gray 2, tres puntos gray 4 y la barra de
  dirección blanca de 560 px.

## 2026-10-31 · Portadas del caso 1: modo Default y vista de portada (Augusto)
Pieza `c1-portadas` (no se publica en el sitio como pieza: son portadas). Sin cambios en
ninguna pieza exportada: 13 de 14 capturas idénticas byte a byte antes y después;
`c1-flujo-en-fleet-ui` (es) ya variaba entre corridas sin estos cambios.
- **Modo Default en la app del banco** (`app-banco.md` §8): sky, sky 5 en el botón,
  Poppins, radios 8 · 8 · 12, fondo blanco. *Porqué: los valores de Default de
  `figma-archivo-design-system.md`; el botón queda en sky 5 aunque dé ~3,4:1, por la
  decisión del 19 oct.* No entra en `banks`: el select de Variables y `Record<BankId>` de
  `fleet.ts` no cambian.
- **Textos de Default = los de Norte (tú, +56); texto neutro 🟡 donde Norte dice su
  nombre:** «Autorizo la [consulta de los antecedentes tributarios] de mi empresa en el
  SII.» / «I authorize [access to my business's tax records] from the SII.»
- **Vista de portada:** la pantalla sin la columna de la foto, 800 × 800, con Continuar
  activo en el color del banco (`CoverContext`). *Porqué: la portada necesita un cuadrado
  y una pantalla que invite a avanzar.*
- **Export:** `npm run covers` → `exports/portadas/<lang>/<Screen>-<marca>.png`, a 2x
  (1600 × 1600), es y en: `ScreenRegister` (default, norte), `ScreenOtp` (norte,
  cardinal), `ScreenEvaluation` (cardinal, default).

## 2026-10-31 · Colección `styles` como era en Datamart (Augusto)
En `figma-archivo-design-system.md` §1 y `tokens/figma/styles-*.tokens.json`. Sin cambios
en `src/` ni en las piezas; no se regraba la pestaña Variables de
c1-instanciar-y-cambiar-banco.
- **`styles` sigue el tema de MUI; `data` es solo texto.** Todo lo demás (colores,
  fuentes, radios, pesos, alturas) va a `styles`. Variables sueltas (`divider`), grupos
  por tipo (`palette`, `typography`, `shape`) y grupos por componente (`button`, `input`,
  y `card` como recreación 🟡), cada uno con su propio `borderRadius`. Ninguna variable
  apunta a otra. 32 variables, las mismas llaves en los tres modos. *Porqué: así era en
  Datamart.*
- **Las 10 llaves de la pestaña grabada van primero, con el mismo orden y valores;** lo
  nuevo va después de `shape`. *Porqué: que el video sea una vista parcial correcta del
  archivo.* Por lo mismo, el tamaño y peso del título no entran (irían en
  `typography/h1`).
- **Radios de Cardinal: 4 · 4 · 4, no 0.** *Porqué: 0 contradice lo grabado
  (`shape/borderRadius` y `buttonRadius` en 4), `bank.css` y `app-banco.md` §7.1.*

## 2026-10-30 · Videos del caso 1 codificados (es y en)
Tomas de Augusto, con el ritmo de siempre: 1,5 s quietos al inicio (el `--hold-start`
descuenta lo que la toma ya trae quieto, a su velocidad) y ~3 s quietos desde que termina
la última acción (`freezedetect`), sin cortes.
- **c1-arbol-espejo-de-layers**, `--speed 1.25` (Augusto, antes 1,15): es `--hold-start
  0.65 --end 7.67` (7,1 s); en `--hold-start 0.46 --end 8.83` (7,8 s).
- **c1-flujo-en-fleet-ui**, `--speed 1.25` (Augusto, antes 1,15): es `--hold-start 0.18
  --end 12.35` (10,4 s); en `--hold-start 0.27 --end 12.08` (10,4 s). Sin `--cut`: la
  pausa entre arrastres dura ~1,4–1,8 s y el cursor no para, así que un corte lo haría
  saltar.
- **`encode.sh` lee la grabación solo hasta `--end`.** *Porqué: con `--speed`, los cuadros
  posteriores al `--end` caían antes del final del MP4 y entraban. En
  c1-arbol-espejo-de-layers (es) se colaba en el póster un contorno de foco del último
  cuadro de la grabación.* De las otras tomas, ninguna tiene cuadros después de su
  `--end`, así que no cambian.
- **c1-instanciar-y-cambiar-banco**, sin acelerar (la pieza principal): es `--hold-start 0.16
  --end 11.65`; en `--hold-start 0.72 --end 12.64`. Las columnas de la tabla no se mueven
  al pasar a Cardinal, verificado en los cuadros.
- **c1-modal-instanciar**, `--speed 1.25`, tomas nuevas de Augusto (30 oct): es
  `--hold-start 0.35 --end 17.77` (15,2 s); en `--hold-start 0.6 --end 17.25` (15,0 s). El
  loading queda en ~1,6 s. Verificado en los cuadros: clic en v2.0 y el Markdown pasa a
  "Cambios en v2.0" / "Changes in v2.0"; el póster muestra la card nueva arriba.
- **c1-otp-como-nodo**, `--speed 1.15`: es `--hold-start 0.84 --end 25.24`; en
  `--hold-start 0 --end 25.05` (la toma ya trae 1,7 s quietos). La toma termina con un
  zoom out al flow entero; el quieto cuenta desde que el zoom se detiene.
- Verificado en Chrome 156: campo #2A5264 en el video y #2A5164 en el póster, hoja
  #FFFFFF y sky 6 #177CB7 (±1 del token) en los 10; MP4 y póster de 1600 × 1040; pósters
  sin etiquetas de color, con el resultado de la última acción.

## 2026-10-30 · c1-instanciar-y-cambiar-banco, bug de la tabla de Variables (Augusto)
- **Columnas fijas (`table-layout: fixed` y `colgroup`): Nombre 171, Valor 132 y Por
  defecto 132.** *Porqué: al pasar de Banco Norte a Banco Cardinal, la tabla recalculaba
  los anchos y Valor y Por defecto se movían en horizontal.* 132 = el valor más largo de
  los tres modos ("Source Serif 4", 105 px) + 24 de relleno. Medido en Chrome: la x de
  cada encabezado y de su primera celda es la misma en Norte, Cardinal y Default, en es
  y en en.

## 2026-10-29 · c1-arbol-espejo-de-layers, ronda 1 (Augusto; manda sobre el plan; aprobada)
En `DESIGN.md` (Lista de ítems a todo el ancho): la variante de árbol en una vista de
herramienta.
- **Árbol a 13 px (caption), con sangría de 12 por nivel y 240 px de ancho** (antes body,
  16 y 264). *Porqué: agrandar la pantalla del visualizador para que se noten los
  contornos del nodo elegido y del hover; además, es una vista de herramienta en paneles,
  que ya va a 13 px.* Medido en Poppins:
  `ButtonContinue` mide 101,7 px y, en el nivel 4, necesita 238,7. No cabe en 232 ni
  con la sangría de 12.
- **La mitad del aire alrededor de la pantalla:** 12 px a cada lado (antes 24). La pantalla
  pasa de 320 × 200 (×0,25) a **368 × 230 (×0,2875)**, un 15 % más grande. *Porqué: lo
  mismo, que el contorno de un botón de 48 px (14 px a esta escala) se lea en el video.*

## 2026-10-29 · c1-arbol-espejo-de-layers, plan (Augusto; manda sobre la spec original)
En la spec y en `fleet.md` §2.
- **Árbol de 264 px y panel de propiedades de 288 px**; el visualizador queda en 368 y la
  pantalla en 320 × 200 (×0,25). *Porqué: medido en Poppins (el plan había medido con la
  fuente de reserva y daba 248), `ButtonContinue` en el nivel 4 necesita 262 con la
  sangría de 16 y los rellenos de la lista de árbol.* El panel no crece: "Consulta la
  empresa por su RUT" (207 px) y su versión en inglés pasan a dos líneas, porque el texto
  de la card tiene 193.
- **Ids en el orden del árbol**, `node_01` a `node_16`; `ButtonContinue` es `node_15` (la
  spec decía `node_14`).
- **Íconos de tipo: Compuesto `DiamondsFour` y Basic `Diamond`**, en todas las piezas
  (`typeIcons` de `ComponentList`). Cambia el paso 1 del modal de `c1-modal-instanciar`;
  sus capturas iniciales no cambian.
- **La pantalla del banco lleva `data-node`** con el nombre de cada layer, para medir el
  contorno de cada nodo. No cambia ningún píxel: las capturas de todas las piezas son
  idénticas byte a byte.

## 2026-10-29 · c1-dos-versiones-plantilla, rediseño en Figma (Augusto; manda sobre la entrada de abajo)
- **Excepción de frame sin hoja para láminas de comparación** (variante `field`, en
  `DESIGN.md`): los recortes van directo sobre el campo azul, con 32 px de relleno.
  *Porqué: una lámina compara pantallas, no es una vista de trabajo; la hoja agregaba un
  marco que no contaba nada.*
- **Cada recorte en blanco, radio 20, sin borde ni stepper**: el form de 480 más 30 de aire
  a cada lado (x 130–670, y 79–754 de la pantalla). El formulario de Norte, centrado en
  vertical. *Porqué: el stepper repetía lo mismo en los dos lados; sin él, el bloque crece.*
- **Escala final ×116/135 (≈0,859), recortes de 464 × 580 y frame de 1040 × 700.** *Porqué:
  respetar el 32 de relleno y el 48 de gap del diseño de Augusto y, con eso, agrandar el
  texto todo lo que deja el ancho (nombres de las cards a 12 px a 1x, ~8,2 en el sitio). El
  alto sube lo que pide el form de Cardinal con el mismo aire arriba y abajo.* Llegó tras
  dos correcciones: el primer recorte dejaba 24 px de aire a la izquierda y 56 a la
  derecha, y al igualarlo a ×0,8 el gap quedaba en 112.
- **Nombres en Hanken Grotesk, la fuente del sitio:** el producto en semibold 16 blanco y el
  banco en regular 14 blanco al 75 %. Se instala `@fontsource/hanken-grotesk`. *Porqué:
  sobre el campo, el nombre se lee como parte del sitio y no de la interfaz.*

## 2026-10-29 · c1-dos-versiones-plantilla (Augusto; manda sobre la spec original)
- **Solo el paso 3, elegir qué contratar**, en dos recortes lado a lado: `ScreenTerminals`
  (Banco Cardinal · Terminales para comercios) y `ScreenOffer` (Banco Norte · Cuenta
  corriente para empresas). Se quitan Registro y Evaluación. *Porqué: la marca tapaba la
  comparación, y el caso ya muestra el reúso en la pieza estrella.*
- **Recorte al stepper y al bloque del formulario**, sin panel de marca ni foto, a ×0,75
  (456 × 540 cada uno); frame de 1040 × 648. *Porqué: con las pantallas completas (×0,36,
  frame de 394) el texto quedaba demasiado chico. El nombre del producto ya va en el
  título de cada lado.*
- **Excepción a los 13 px: texto dentro de una pantalla recortada** (regla general, en
  `DESIGN.md`). Aquí los nombres de las cards quedan en 10,5 px a 1x. *Porqué: se lee como
  una captura de la app del banco, no como la interfaz de la pieza.*

## 2026-10-29 · c1-instanciar-y-cambiar-banco, ronda 1 (Augusto; manda sobre el plan)
Rediseño de Augusto en Figma (spec, "Ronda 1 de correcciones"), aprobado el 29 oct. En
`DESIGN.md`: variantes compactas del control segmentado y de la cabecera (los defaults no
cambian) y tres reglas generales: vista de herramienta en paneles, grupos al estilo Figma y
editor de Markdown. En `fleet.md` §5.3 y §5.4.
- **Fondo de la vista blanco** (antes gray 1) y **texto de la vista a 13 px**; títulos de
  grupo y labels en semibold. *Porqué: es una herramienta densa, como la ventana de Figma.*
- **`ViewHeader` y control segmentado compactos** (variante `compact`): 44 px de cabecera y
  segmentos de 28 px. *Porqué: Variables necesita el alto.* Las demás piezas quedan
  idénticas, comparadas píxel a píxel.
- **Sin barras de scroll**: lo que no cabe queda cortado por el footer. *Porqué: una barra
  distrae en la toma y le quita ancho a la galería.*
- **Variables en tres paneles blancos de borde a borde**, separados por divisores gray 3:
  grupos 176 · tabla 436 · galería 308. Sin cards ni relleno exterior. *Porqué: se lee como
  la ventana de variables de Figma.* Reemplaza el reparto 176 / 400 / 284 del plan.
- **Sin breadcrumb ni control de vista**: la galería está siempre visible. *Porqué: Augusto
  no recuerda cómo era, y no se inventa.* La galería lleva
  arriba dispositivo y tamaño (no se usan); el nombre va **arriba** de la miniatura
  (caption gray 8), con borde gray 3 y radio 6. Dos columnas de 138 px (12 de relleno y 8
  entre ellas), el ancho de "ModalEvaluationError".
- **Tabla como la de Figma:** encabezado sin fondo en caption gray 6 (**"Por defecto"**,
  antes "Valor por defecto"); grupos con aire arriba, la ruta en gray 6 regular y el último
  nivel en gray 9 semibold; variables con sangría, 32 px y sin líneas; Por defecto con el
  hex en gray 5 y la muestra en su color. *Porqué: así es Figma, de donde vienen las
  variables; el gris marca la referencia que no se edita.* En `typography`, las variables
  conservan el nombre dentro del grupo (`h1/fontFamily`), para no repetir "fontFamily".
- **Configuración:** los pares en una sola fila, con Plantilla de origen; la Descripción es
  un **editor de Markdown en dos paneles iguales**, el texto en crudo (monoespaciada, solo
  lectura) y el render, cortados por el footer. *Porqué: así era la herramienta real.*

## 2026-10-29 · c1-instanciar-y-cambiar-banco, plan (Augusto)
Solo para esta pieza; `DESIGN.md` no cambia.
- **Variables reparte el ancho según el contenido, no 50/50:** columna de grupos de 176,
  tabla de 400 y galería de 284 (2 columnas de 138), con 16 de relleno y 16 / 12 entre
  ellas. *Porqué: medido en Poppins, a 50/50 (328 cada una) no caben la tabla (~425 px:
  "body1/fontFamily" y "Valor por defecto") ni el nombre más largo de la galería
  ("ModalEvaluationError", 137,5 px a 13 px) sin bajar de 13 px.*
- **Celdas de 8 px a los lados y filas de 32 px, solo en esta tabla.** Frame de 676: se ve
  hasta `typography`, y `shape` queda bajo el pliegue (los radios se ven en la galería).
- **Default** aparece en el select de modo como opción normal, pero elegirlo no cambia
  nada (no se construye, y no tiene valores).
- **Fondo de la vista del flow: gray 1.**
- Consecuencia de las medidas: la card de Colección y Modo lleva 8 px de relleno (no 12),
  para que "Banco Cardinal" quepa en el select sin cortarse.

## 2026-10-29 · c1-modal-instanciar, ronda 2: el modal (Augusto; manda sobre la ronda 1)
En `DESIGN.md` (Modal por pasos, Badge de versión) y `fleet.md` §5.2. El `DialogContent` gana opciones
(`centered`, `width`, `height`, `animateSize`); el default, el del `TabsModal` del caso 3, no
cambia.
- **Ancho por paso:** 600 en los pasos 1 y 2 y el loading; 760 × 560 en el paso 3 (el alto lo
  pone el frame: 58 px de aire arriba y abajo, no el largo del Markdown). **El cambio de
  ancho y alto se anima**, 200 ms, ease-out. *Porqué: en el video tiene que leerse como el
  mismo modal que crece.* El contenido va ya a su tamaño final y el modal lo recorta
  mientras crece, para que el texto no se reacomode durante la animación.
- **Centrado de verdad en el frame** (no en la hoja), también mientras cambia de tamaño.
- **Título en heading.sm; nombres de opción en semibold.**
- **Paso 1 en dos columnas** (tipos 2 × 2, divisor, las dos de plantilla), con **Cancelar**,
  que cierra el modal.
- **Paso 3:** sin la cabecera de plantilla arriba; versiones a la izquierda, con **"Latest"**
  en verde junto a la más nueva; a la derecha, un contenedor con la plantilla fija arriba y
  **solo el Markdown con scroll**, con la barra visible (scrollbar de WebKit con estilo, que
  macOS no oculta).

## 2026-10-29 · c1-modal-instanciar, ronda 1 (Augusto; rediseño del listado en Figma)
En `DESIGN.md` (Header de la app, Sidebar de Fleet, Badge de versión, Card de componente)
y `fleet.md` §1.1, §1.2 y §5. Nada del Backoffice ni del caso 3 cambia.
- **Sidebar de Fleet propio** (`FleetSidebar`): sin título ni botón arriba; la caja de
  cuenta y espacio con jerarquía (cuenta 44 px en blanco, espacio 36 px en gray 1, **borde
  gray 4**, un paso más oscuro que las demás cajas, y divisor gray 3), **Colapsar** debajo,
  un divisor y el menú en un solo grupo. *Porqué: se lee que el espacio vive dentro de la
  cuenta, y Colapsar no compite con el menú.* Vale
  también colapsado: cambian `c1-flujo-en-fleet-ui` y `c1-otp-como-nodo` (revisadas).
- **Cabecera del listado:** control segmentado UI · Figma y Crear componente con `Plus`, a
  12 px; sin pestañas; los filtros 16 px bajo el título.
- **Card de componente:** franja de arriba con nombre y fechas (borde inferior gray 3,
  Augusto lo revisa); miniatura grande de borde a borde con `ArrowsOut`; versiones sobre
  gray 1 en filas de 40 px con botones secundarios de 32 × 32; las que caben (hasta 3) y
  "Ver más". Miniatura de **304 × 190** (la spec decía ~288): es el alto mínimo para tres
  versiones y "Ver más" sin que la columna crezca más que la imagen.
- **Badge de versión en azul** (sky 1, texto sky 7), también en el paso 3 del modal, por
  consistencia.
- **Datos de versiones** más realistas (spec, ronda 1 §11).
- **El header muestra el banco de la cuenta** (Banco Cardinal en esta pieza).
- **Logo: se queda Stack**, porque las recreaciones prometen marcas ficticias.
- Del plan aprobado sigue vigente: **"Ordenar por: Última actualización" en estilo normal**
  (blanco), no en el de valor aplicado, que lo volvería azul. Y dos arreglos de base: una
  fecha sin hora se lee como hora local (antes salía un día antes) y el `AppShell` lleva
  `min-h-0`, para que una lista larga haga scroll dentro del main en vez de estirar la hoja
  (las demás piezas quedan idénticas, comparadas píxel a píxel).

## 2026-10-26 · c1-otp-como-nodo, ronda 2 (Augusto; manda sobre la ronda 1)
En `DESIGN.md` (Íconos) y `fleet.md` §2, §3, §3.1, §3.4, §4 y §5.
- **Ícono de plantilla: solo `PuzzlePiece` outline royal 5**, en lugar del de flow, sin
  fondo ni doble ícono, en todas las piezas. *Porqué: el doble ícono se entendía en la
  empresa, que tenía demasiados tipos de ícono, pero para quien mira la pieza se ve
  recargado.* Sigue sin haber un tipo "Plantilla": se añade un Flujo y se elige cuál.
- **"Flow" es "Flujo" en español** en la interfaz de Fleet (popover, panel, modal); en
  inglés sigue "Flow".
- **El componente se llama "OTP por SMS"** ("SMS OTP") en todas partes, también en el
  título del subflujo de `c1-flujo-en-fleet-ui`. El nombre del subflujo sale de los
  textos, no de los datos.
- **Cabecera del panel:** recién creado, solo el ícono, el id y la X; con el componente
  elegido, su nombre en heading.sm (14 px) y el id 2 px más pegado.
- **Rótulo del select: "Elige un componente"**, para cualquier tipo de nodo.
- **"Alertas" con el estilo del rótulo** (label, gray 7), no como título de sección.

## 2026-10-26 · c1-otp-como-nodo, ronda 1 (Augusto)
En `DESIGN.md` (13 px mínimo, Íconos, Componentes) y `fleet.md` §2, §3, §3.1, §3.2 y §3.4.
- **Popover del + sin Entrada ni Salida**, con cada ícono en el color de su nodo.
  *Porqué: un flow siempre las tiene; no se añaden ni se borran, solo se mueven.*
- **Panel de propiedades de 256 px** (antes 320), con **la cabecera como el nodo**: ícono,
  nombre (o "Sin seleccionar" en gray 5) e id en monoespaciada, con 8 px arriba y abajo.
  El select y Mapa de datos van a todo el ancho; el par "ID" se quita.
- **"Avisos" pasa a "Alertas"**, con el texto a **12 px** en monoespaciada: excepción a los
  13 px mínimos, porque es texto de consola y se lee como bloque.
- **El panel va de arriba abajo y empuja el + a su izquierda**, alineado por abajo.
- **Indicador de plantilla: doble ícono** (`PuzzlePiece` + flow, royal 5 sobre royal 1),
  que reemplaza al de flow, **también dentro del canvas**. Reemplaza al chip gris y a la
  regla "en el canvas no se muestra".
- **Conectores de 14 px** (antes 12) y **cursor `crosshair`** sobre ellos y al arrastrar un
  cable. *Porqué: atinarles.* Consecuencia: la entrada del OTP y la de `ScreenOtp` casi se
  tocaban, así que las screens del OTP van 24 dentro del recuadro (antes 16), que crece a
  576, y lo que sigue se corre 16. Cambia también `c1-flujo-en-fleet-ui`.
- **Zoom** (pinch o Ctrl/Cmd + rueda, ×0,5–×1,5, punto bajo el cursor fijo), solo en esta
  pieza. *Porqué: acercarse para conectar cada cable.* Era un cambio acotado al canvas.
- **La X del panel cierra el panel**, como el clic en el vacío.

## 2026-10-26 · Botón + del canvas aprobado (Augusto)
- **El degradado del + (sky 6 → #40E0D0) y su hover (#2F6BC4 → #2BB8CC, 150 ms) dejan de
  ser prueba.** En `DESIGN.md` (Botón + del canvas) y `fleet.md` §3. Los tres colores
  siguen fuera de los tokens, como constantes con nombre: solo los usa este botón.

## 2026-10-26 · 14 y 17 re-exportadas por el lote del shell (es y en)
Tomas nuevas de Augusto, con las reglas de siempre: 1,5 s quietos al inicio (el
`--hold-start` descuenta lo que la toma ya trae quieto, a su velocidad), más de 5 s.
- **14:** `--speed 1.25` y 3 s quietos desde el clic en royal. es `--hold-start 1.15 --end
  10.32` (9,8 s); en `--hold-start 0.99 --end 11.09` (10,5 s).
- **17:** `--speed 1.15` (arrastre) y 2 s quietos desde que el cursor se detiene. es
  `--hold-start 1.49 --end 8.65` (9,2 s); en `--hold-start 0.66 --end 8.49` (8,2 s).
- Verificado en Chrome 155: campo, hoja y sky 6 (Guardar en la 14, el switch en la 17) a ±1
  del token en el MP4 y el póster; 1600 × 860 y 1600 × 1034, como antes (el ratio no
  cambia); pósters sin etiquetas de color, con la cabecera nueva y, en la 17, el título.
- Copia de los exports anteriores en `exports/_backup-2026-10-26/` (fuera de git).

## 2026-10-26 · Lote de ajustes del shell y del canvas (Augusto)
En `DESIGN.md` (Cabecera de la vista) y `fleet.md` §1.3, §1.4, §3 y §3.2.
- **Cabecera de la vista: título en heading.md** (antes heading.lg), **8 px arriba y abajo**
  (antes 12) y **botón volver en todas**; nace `ViewHeader`. "Etapas y estados" gana el
  botón volver.
- **Footer de Fleet con 8 px arriba y abajo** (antes 12).
- **Conectores siempre blancos**, conectados o libres; hover o cable encima: borde gray 7.
- **Botón + con degradado** de sky 6 a #40E0D0, en diagonal. *Porqué: competía con
  Guardar.* #40E0D0 es una prueba: constante con nombre, no token. Hover: de #2F6BC4 a
  #2BB8CC (más oscuro y sutil), 150 ms; también constantes de prueba.
- **`c3-tres-paneles`: título "Solicitudes" sobre los filtros, y los filtros hacen wrap**,
  como en `c3-backoffice-chile` (`backoffice.md` §2).
- Consecuencia en `c1-flujo-en-fleet-ui`: el canvas gana 16 px de alto y, con la regla de
  32 px libres arriba y abajo, el zoom pasa de 0,915 a ≈0,95.

## 2026-10-26 · base-app-banco (Cardinal), ronda 1 (Augusto)
Solo Cardinal; Norte no cambia (en `app-banco.md` §1 y §7.1).
- **Título de pantalla de 28 / 36** (antes 24 / 32), en Source Serif 4. El tamaño del
  título pasa a ser un token por banco; Norte sigue en 24 / 32.
- **Radios de 4 px, no 0**, en inputs, botón, cards, avisos y modales; `radius-mark`
  (cuadrito del checkbox y segmentos del stepper) de 2. Los círculos siguen redondos.
  *Porqué: Cardinal sigue siendo el banco más sobrio, pero no 100 % puntiagudo.*
- **Botones de 40 px** (Norte sigue en 48). El alto del botón pasa a ser un token por banco.

## 2026-10-25 · c1-flujo-en-fleet-ui, ronda 3 (Augusto; manda sobre la ronda 2)
- **Zoom 0,915** (antes 1,047), con el frame de 1040 × 676: la escala sale del alto, con el
  flow centrado y **al menos 32 px de canvas libre arriba y abajo**; la Entrada a 24 px del
  borde izquierdo (en `fleet.md` §3). *Porqué: el recuadro del subflujo OTP tocaba los
  bordes de arriba y de abajo.* Con 32 px exactos da 0,915, no 0,94: manda la regla.
- **Estado final: la Salida, `ScreenConfirmation` y el cable del rechazo llegando, sin el
  modal.** *Porqué: con zoom, la Salida y el modal no entran juntos; la rama ya se vio en el
  arrastre del medio.*
- **Cuenta (`Buildings`) en royal 5**, como el espacio. *Porqué: decisión de Augusto.*
- **Ícono de la Decisión girado −90° desde el original**: tallo a la izquierda, puntas de
  flecha a la derecha, verificado en una captura ampliada. *Porqué: en la ronda 2 quedó al
  revés del flow (+90°).*

## 2026-10-25 · c1-flujo-en-fleet-ui, ronda 2 (Augusto; manda sobre la ronda 1)
- **Frame de 1040 × 676**, como `c3-backoffice-chile` (export 1600 × 1040). **Más zoom
  (1,047)**: la escala sale del estado inicial (la Entrada junto al borde izquierdo y el
  borde derecho cortando `ModalOtpError` por la mitad). *Porqué: las miniaturas tienen que
  leerse como pantallas en el sitio.*
- **Pan libre en los dos ejes**, con tope a 160 px de canvas vacío junto al flow (en
  `fleet.md` §3). *Porqué: así se arrastra en Fleet; el tope evita perder el flow.*
- **Ícono del título de la vista en royal 5** (en `DESIGN.md`). *Porqué: decisión de
  Augusto.*
- **Decisión con nombre (`EvaluationDecision`) e ícono apuntando a la derecha; Acción de 48
  (0,75 de la diagonal del rombo)**, con el mismo ícono de 24 (en `fleet.md` §3.1).
  *Porqué: el ícono sigue la dirección del flow y los dos nodos pesan lo mismo.*
- **La Salida entre las dos filas**, y fuera la opción `bendAt` de los cables. *Porqué: el
  cable del rechazo se veía como una escuadra; ahora los dos que llegan a la Salida son S
  suaves.*
- **Caja de cuenta y espacio con borde royal 3.** *Porqué: royal 1 solo no se distinguía del
  gray 2 del sidebar.*

## 2026-10-25 · c1-flujo-en-fleet-ui, ronda 1 (Augusto)
- **La pieza pasa a video, con frame normal de 1040** y pan horizontal del canvas, con tope
  en los dos extremos. Escala fija de la Entrada a la Decisión (0,626) y alto de 600. Se
  deja la excepción panorámica (el soporte de `width` en Frame y capture.ts se queda).
  *Porqué: en el sitio, el PNG panorámico se veía a ×0,23 y las miniaturas (~55 px) no se
  entendían como pantallas.*
- **Cables a 1,5 px en pantalla**, con el grosor dividido por la escala. *Porqué: a escala
  quedaban de ~0,6 px y se perdían en la retícula. `vector-effect: non-scaling-stroke` no
  sirve: Chrome no cuenta el `transform` CSS de un ancestro HTML.*
- **Un componente con nombre lleva su ícono de tipo** (en `DESIGN.md`): el título del flow
  con `FlowArrow`. *Porqué: el tipo acompaña siempre al componente (`fleet.md` §2).*
- **Test bench con `Play`** y **el select de ambiente abre hacia arriba** (en `DESIGN.md`
  y `fleet.md`). *Porqué: el footer está abajo de todo y se reusa en los videos que siguen.*
- **Cuenta y espacio en una sola caja royal 1** en el sidebar; cuenta con `Buildings` (sin
  bandera) y espacio UI con `PencilRuler` (en `fleet.md` §1.2). *Porqué: son dos niveles
  de lo mismo y se veían como dos cosas sueltas; la bandera queda solo en el header.*

## 2026-10-25 · base-app-banco, ronda 2 (Augusto; manda sobre la ronda 1)
Reglas generales de la app del banco (también en `products/app-banco.md`):
- **Bloque de contenido centrado** en vertical y en horizontal bajo el stepper, en todas
  las pantallas, con un ancho máximo de 480 px; por dentro, a la izquierda (salvo OTP,
  confirmación y modales). Los 120 px del main quedan como mínimo. *Porqué: decisión de
  Augusto; las pantallas se veían cargadas arriba y vacías abajo.*
- **Cada checkbox en su propia caja** gray 1 (radio 12, relleno 16), a 8 px. Reemplaza la
  caja que los agrupaba. *Porqué: decisión de Augusto.*
- **Cada checkbox enlaza su política**: parte del texto en `primary`, subrayada; no abre
  nada. *Porqué: el consentimiento siempre remite a una política, que pone el sitio del
  banco.*
- **Sin logo del banco** en la app ni sombra sobre la foto. *Porqué: la app va embebida en
  el sitio del banco, que ya muestra su logo.*

En `base-app-banco`, además: el panel muestra **la lista numerada de los 4 pasos en todas
las pantallas** (ya no cambia por paso, y se quita el texto de la confirmación). La foto
toma el alto que deja el texto (455 px) y se reencuadra al 65 %. *Porqué: el bloque verde
crece y la foto se recorta menos; con el texto igual en todas, la foto ya no salta.*

## 2026-10-25 · base-app-banco, ronda 1 (Augusto)
Reglas generales de la app del banco (también en `products/app-banco.md`):
- **Fondo siempre blanco** (`page` = blanco en todos los bancos). *Porqué: la marca no
  debe pintar el fondo del contenido.*
- **Sin header del banco.** *Porqué: la app va embebida en el sitio del
  banco, que ya tiene su header.*
- **Panel de marca a la derecha** (480 px), foto de alto fijo, título en title y la ayuda
  del paso en un bloque aparte. *Porqué: decisión de Augusto; el alto fijo evita que la
  foto salte cuando la ayuda cambia de largo.*
- **Main con 120 px a los lados** y campos uno debajo del otro. *Porqué: los campos eran
  demasiado anchos.*
- **Label flotante** dentro del campo, sube al borde con foco o valor. Se hace solo con CSS
  (`:placeholder-shown` con un placeholder de un espacio). *Porqué: decisión de Augusto.*
- **Checkboxes agrupados** en una caja gray 1, radio 12, relleno 16. **Botón** con 24 px
  a los lados (antes 32). *Porqué: decisión de Augusto.*
- **Stepper pendiente en gray 3** (gray 2 no se veía) e **íconos de los modales en
  naranja**. *Porqué: ni el rechazo es error del usuario ni el bloqueo es definitivo.*

## 2026-10-25
- **La app del banco vive en `src/bank/`**, no en `src/system/` ni en `src/pieces/`.
  *Porqué: la usan cuatro piezas del caso 1 (canvas, galería, cambio de banco, dos
  versiones), así que no es de una pieza; y no es la interfaz interna, así que no va con
  los componentes de Fleet y del Backoffice.*
- **La marca entra por tokens bajo `[data-bank='<banco>']`** (`src/bank/bank.css`): cada
  banco define las mismas `--bank-*` y Tailwind las expone con `@theme inline`
  (`bg-primary`, `rounded-control`, `font-bank-title`…). `BankScope` es el único lugar que
  elige el banco. *Porqué: cambiar de banco es cambiar un atributo, sin props de color;
  fuera de un `BankScope` esos nombres no valen nada, así que los tokens de Fleet no se
  tocan. La escala de texto lleva prefijo (`text-bank-body`) porque `text-body` ya mide
  14 px en la interfaz interna.*
- **`Scaled` mide el tamaño ya escalado** (200 de ancho → 200 × 125) y, a escala, la
  pantalla va con `pointer-events: none` e `inert`. *Porqué: `transform` no cambia el
  espacio que ocupa la caja, y el canvas se descuadraría; en el canvas el clic es del nodo.*
- **`Frame` tiene una variante `'bare'`**: sin campo azul ni hoja, crece con su contenido y
  conserva `data-frame`. *Porqué: la revisión de `base-app-banco` muestra pantallas de 1280
  que no caben en el frame de 1040 y no se exporta; `data-frame` deja que `npm run shot`
  la capture igual.*

## 2026-10-24
- **17: los 2 s quietos cuentan desde que el cursor se detiene**, no desde que entra el
  panel (desde el panel quedan ~3 s; los primeros ~0,8 s el cursor aún se mueve). Se
  queda con `--end 7.36` (es) y `--end 7.81` (en). *Porqué: decisión de Augusto; adelantar
  el `--end` congelaría el cursor a medio camino.*

Corrección de `--speed` (manda sobre las entradas de abajo):
- **`encode.sh` perdía el último cuadro de la toma con `--speed`**: `setpts` acorta
  también su duración (1/60 s → 1/75 s) y `fps=30` redondeaba el final hacia abajo. En la
  14 ese cuadro es el clic en royal: el video en español terminaba con otp en gris. Ahora
  el `tpad` que alarga el último cuadro va antes de `fps`, en la misma línea de tiempo que
  los cortes y la velocidad. Regenerados 14, 17 y 18 (es y en) con los mismos factores:
  royal en el segundo 7,50 (es) y 8,50 (en), con 3,0 s quietos y el póster en royal. En
  la 17 y la 18 el último cuadro solo movía el cursor; su última acción ya estaba
  completa. *Porqué: corrección de Augusto; el corte se calcula sobre la línea de tiempo
  en que se aplica, y se corrige el script, no la grabación.*
- **Verificación nueva** (en `CLAUDE.md`): confirmar mirando los cuadros que la última
  acción se ve completa antes del quieto final.

Videos del caso 3 acelerados (manda sobre las entradas de abajo):
- **`encode.sh --speed <f>`**: acelera la toma hasta su último cuadro; el `--hold-start`
  y el quieto final conservan su duración. Máximo 1,4× y un factor menor si hay un
  arrastre. En `ARCHITECTURE.md` y `CLAUDE.md`. *Porqué: los videos se sentían lentos; se
  acelera la acción sin tocar los quietos, para no perder el ritmo de lectura.*
- **Factores**, con los recortes de antes:
  - 18: `--speed 1.25`. es 18,0 → 15,2 s; en 17,7 → 15,0 s.
  - 14: `--speed 1.25`. es 12,0 → 10,5 s; en 13,3 → 11,5 s.
  - 17: `--speed 1.15` (menor por el arrastre) y **2 s quietos al final**, no 3: es
    `--end 7.36`, en `--end 7.81` (último cuadro + 2 s). es 9,9 → 8,2 s; en 9,95 → 8,2 s.
    *Porqué: después de que entra el panel ya se entendió todo.*
  - 16: sin cambios.

## 2026-10-23
Cierre del caso 3 (manda sobre las entradas de abajo):
- **18 es: un segundo menos al final**, `--hold-start 1.5 --end 16.45`: 18,0 s, con
  2,1 s quietos después de Guardar (antes, 19,0 s y 3,0 s). *Porqué: corrección de
  Augusto; se detenía mucho.*
- **La 15 se re-exportó con las reglas nuevas** (es y en, 1600 × 1040): hoja centrada,
  badges en regular con 8 px de relleno, estilos de §6, Estado como badge y en la segunda
  línea de filtros, y "Esperando al cliente" cortado por el borde. *Porqué: aprobada por
  Augusto en `_review`.*
- **Se aceptan las tomas con sus detalles humanos** (el indicador de Bloq Mayús en la 18,
  el hover al inicio de la 17 y la 14, el cursor que pasa por otros colores en la 14).
  Reemplaza "las tomas de la 18 no sirven". *Porqué: el cursor real con algún tropiezo se
  ve más honesto que una animación perfecta.*
- **18 en baja de 20,9 a 17,7 s** con `--cut`, la opción nueva de `encode.sh` (en
  `ARCHITECTURE.md` y `CLAUDE.md`): `--hold-start 0.6 --end 20.25 --cut 7.00-8.00 --cut
  11.20-12.38 --cut 12.96-13.36 --cut 14.16-14.72`. Save cae en el segundo 14,07 y quedan
  3,07 s quietos con Risk visible. *Porqué: recortar el final dejaba ~0,8 s después de
  Save. Un solo corte de ~2 s sobre el desplegable dejaba las opciones visibles 0,25 s y
  el cursor saltaba; los cortes en tramos quietos (dos dentro del desplegable, que sigue
  ~1 s a la vista con el cursor bajando hasta Risk, y dos pausas sin cambios) no se ven.*

Videos del caso 3 (manda sobre las entradas de abajo):
- **Codificados en Chrome a ±2 del token** (campo #2A5264 en video y #2A5164 en póster,
  hoja #FFFFFF, sky 6 de #177CB7 a #1A7CB8), con pósters sin etiquetas de color y del
  tamaño exacto del MP4. Ritmo: `--hold-start` y `--end` por toma, con 1,5 s quietos al
  inicio y ~3 s al final:
  - 17: es `--hold-start 1.5 --end 8.4`; en `--hold-start 1.15 --end 8.8`.
  - 14: es `--hold-start 1.5 --end 10.5`; en `--hold-start 1.5 --end 11.8`.
  - 16 en: `--hold-start 0.35 --end 6.5` (3,5 s al final, como la toma en español).
  - 18: es `--hold-start 1.5 --end 17.45`; en `--hold-start 0.6 --end 20.25`.
- **`encode.sh` redondea el alto al par más cercano**, no hacia abajo: la 17 (672 px)
  salía de 1600 × 1032 y estiraba la imagen; ahora sale de 1600 × 1034, como dice su
  entrada. Las demás no cambian (860, 840 y 1120 son exactos). En `ARCHITECTURE.md`.
  *Porqué: si algo no cuadra, se corrige el script.*
- **Las tomas de la 18 no sirven**: en las dos se ve, bajo el input, el indicador de Bloq
  Mayús de macOS (~0,3 s en es y ~0,2 s en en). Hay que regrabarlas escribiendo la "R"
  con Shift. *Porqué: es un elemento del sistema, no de la interfaz.*

- **Muestras de color de 24 × 24** (no 28), con el mismo radio 4 y los mismos anillos.
  *Porqué: corrección de Augusto.*

Corrección final de la pieza 14 (manda sobre las entradas de abajo):
- **Anillo de hover de las muestras de color en gray 4**, un tono más oscuro que gray 3.
  *Porqué: corrección de Augusto.*
- **Muestras cuadradas de 28 px con radio 4** (antes, círculos de 24 px); los anillos de
  hover y de seleccionado siguen la forma. Los círculos "Aa" de la lista no cambian. En
  `DESIGN.md` y en §4. *Porqué: corrección de Augusto; 28 px dan más área de clic y caben
  las 7 en el panel (268 de 288 px).*

Ajuste de la pieza 14 (aprobada, sin grabar; manda sobre las entradas de abajo):
- **Hover en las muestras de color**: el anillo del seleccionado (2 px, separado 2 px), en
  **gray 3**; el seleccionado sigue en sky 5. En `DESIGN.md` (Selector de color).
  *Porqué: corrección de Augusto. Se pidió gray 2, pero en una captura a 704 px de ancho
  (`deviceScaleFactor` 704/1040) no se veía alrededor de Naranja; gray 3 sí.*

Ajuste de la pieza 17 (aprobada, sin grabar; manda sobre las entradas de abajo):
- **El + junto a Filtros / Columnas es el de las pestañas de la 18**: 24 × 24, secundario,
  centrado en la fila de 40 (8 px sobre la línea), en `TabAddButton` (`src/system/Tab.tsx`).
  Sigue a la derecha del panel. Regla general en `DESIGN.md`: todo + junto a tabs es este
  botón. Las capturas de la 18 salieron idénticas tras el cambio. *Porqué: corrección de
  Augusto.*

Cierre de la pieza 18 (manda sobre las entradas de abajo):
- **Última actualización en la cabecera de datos**, después de Fecha de creación:
  `updatedAt` 2025-03-14T11:26:52, solo en `a41f-90c2` [RECREACIÓN en §5 y §6, y en el
  glosario: Last updated]. *Porqué: corrección de Augusto; la base A2 no tenía el dato y
  Augusto aprobó el valor propuesto.*
- **Modal anclado arriba, frame de 1040 × 546 y rótulos Nombre · Tipo sobre las cards**:
  aprobados.

Primera ronda de correcciones de la pieza 18 (manda sobre las entradas de abajo):
- **Botón de acciones con tres puntos verticales**, en todas las interfaces de todos los
  casos. En `DESIGN.md` (Íconos y botón de fila). *Porqué: corrección de Augusto.*
- **Botón volver** (secundario, flecha a la izquierda) a la izquierda del nombre y el RUT,
  sin función. En `DESIGN.md`. *Porqué: corrección de Augusto.*
- **+ de las pestañas de 24 × 24**, centrado en la fila de 40: 8 px de aire sobre la línea
  (antes, 32 × 32 con 4 px). En `DESIGN.md`. *Porqué: corrección de Augusto; más chico se
  despega de la línea sin moverse de la fila.*
- **X del modal en la esquina**, sin función; **cabecera con borde inferior gray 3** y body
  con scroll. Reemplaza "sin la X". En `DESIGN.md`. *Porqué: corrección de Augusto.*
- **Cada pestaña es una card**; sin la columna API. Si el tipo es API, un bloque gray 1
  dentro de la card con el rótulo API, el select ("Sin seleccionar") y la ayuda "La
  pestaña muestra la vista que entrega esta API." [RECREACIÓN en §5 y en el glosario].
  Quedan los rótulos de columna Nombre · Tipo sobre las cards. En `DESIGN.md`. *Porqué:
  corrección de Augusto.*
- **Anillo de foco solo con teclado.** Radix abre el select en pointerdown sin enfocarlo, y
  Chrome le pasaba el `focus-visible` del input en que se escribió antes; tras elegir con
  el mouse, el foco ya no vuelve al select (con teclado, sí). En `DESIGN.md` (Campos).
  *Porqué: corrección de Augusto.*
- **Modal a 48 px del borde superior de la hoja**, no centrado. *Porqué: centrado, saltaba
  al crecer y quedaba en medio píxel (y = 77,5).*
- **Caption nuevo**: "Recreación del modal de pestañas. Riesgo se conecta a la API que
  entrega su vista, y al guardar la pestaña activa no cambia."
- **Frame de 1040 × 546** (video de 1600 × 840): el modal con Riesgo completo mide 439 px
  y quedan 27 px antes del corte.

Pieza 18 (manda sobre las entradas de abajo):
- **Pieza 18 a ×1, sin zoom, con el sidebar abierto** (Detalle activo), las escalas y los
  componentes de la 14 y la 17. Nota de §1 actualizada. *Porqué: es el mismo software.*
- **Ritmo**: 1,5 s quieto al inicio y ~3 s quietos al final con Riesgo visible; ~10 s en
  total. Storyboard de la spec ajustado. *Porqué: la regla de video vigente.*
- **Cabecera de datos con rótulos**: nombre en heading.lg y RUT debajo; pares N° de
  solicitud · Etapa · Estado · Fecha de creación; tres puntos a la derecha. Sin título
  "Detalle": el sidebar ya lo marca. En `DESIGN.md`. *Porqué: decisión de Augusto.*
- **Estado como badge con los estilos de §6**, también en la tabla de la 15 (que se
  re-exporta). La 17 no cambia: su tabla muestra la clave `state`, no datos. §2 actualizada.
  *Porqué: consistencia, decisión de Augusto.*
- **Modal de 560 px, sin la X**, cabecera de columnas Nombre · Tipo · API una sola vez,
  select API con "Sin seleccionar" e input nuevo sin placeholder. Fundido + escala leve de
  shadcn con CSS (`tw-animate-css`); nada con `prefers-reduced-motion`. En `DESIGN.md`.
  *Porqué: decisiones de Augusto.*
- **`ui/dialog.tsx` y `ui/select.tsx` escritos a mano** sobre `radix-ui` (ya instalado):
  `shadcn add` importó `cn` de un paquete npm llamado `cn`, lo instaló y usó lucide. Se
  desinstaló `cn`; `lucide-react` nunca llegó a `package.json`. *Porqué: sin dependencias
  nuevas y con nuestros tokens y Phosphor.*
- **`Tab` pasa a `src/system/`** (de la 17). Las capturas de la 17 (es y en) salieron
  idénticas byte a byte antes y después.
- **El frame recorta con `overflow-clip`**, no `overflow-hidden`. *Porqué: al enfocar el
  input nuevo, el navegador desplazaba el frame 16 px (la hoja se pasa 16 px del borde) y
  la hoja perdía la mitad del margen azul. Las capturas de la 14, 15, 16 y 17 salieron
  idénticas.*
- **Frame de 1040 × 494** (video de 1600 × 760): la card termina a 472 px y quedan 22 px
  antes del corte.

Tercera ronda de la pieza 14 (manda sobre las entradas de abajo):
- **Sin divisor entre Etapas y Estados**: los separan los subtítulos (16 px sobre
  Estados). *Porqué: corrección de Augusto.*
- **La lista lleva 8 px a los lados** y los subtítulos se alinean con el título de la vista
  (16 px del borde del main). *Porqué: corrección de Augusto.*
- **Fondo de selección y de hover con radio 8**, el de los ítems de la 17. *Porqué:
  corrección de Augusto ("un radio pequeño"); el 8 es el de los ítems del sistema.*
- **"Aa" a 11 px en peso regular**, igual que los badges que representa (no semibold).
  *Porqué: corrección de Augusto.*
- **Cabecera de la vista con 12 px arriba y abajo y 16 a los lados.** *Porqué: corrección
  de Augusto.*
- **Sidebar abierto en la 14**, como en la 15, con Etapas y estados activo; sigue
  colapsado en la 17. Nota de §1 actualizada. Con el panel abierto, a la lista le quedan
  408 px (392 de fila). *Porqué: corrección de Augusto.*
- **Frame de 1040 × 559** (video de 1600 × 860): la última sección del panel termina a
  548 px y quedan 11 px antes del corte.
- Todo lo anterior va en `DESIGN.md` (lista, cabecera y muestra de estilo).

Segunda ronda de la pieza 14 (manda sobre las entradas de abajo):
- **Pieza 14 a ×1, sin zoom**, con el sidebar, el header de la app, las tipografías y los
  rellenos de la 17; la lista en body, como las celdas de la tabla. *Porqué: es el mismo
  software y con zoom parecía otro; el mensaje (el cambio de color y de forma) se ve
  aunque el texto quede chico a 704.*
- **Panel derecho igual al de la 17** (radio, borde, sombra y 8 px de margen), pero
  empieza 8 px bajo la cabecera de la vista y es hermano de la lista. Reemplaza el panel
  sin radio ni sombra. En `DESIGN.md`. *Porqué: el mismo componente en las dos vistas.*
- **Sin selección al inicio y sin panel**; al hacer clic en un ítem el panel entra con la
  animación de la 17 y la lista se angosta a la par: el hueco del panel crece de 0 a
  336 px en 250 ms, ease-out (`panel-open` en `theme.css`), y el panel va pegado a su
  borde izquierdo, así que se desliza. Sin animación con `prefers-reduced-motion`.
- **Las muestras de jerarquía no se escalan**: en la cuadrícula de 2 × 2 caben a 13 px
  (la más ancha, "Relleno oscuro", mide 111 px en un botón de 139). *Porqué: escalarlas
  solo bajaría su lectura; queda a decisión de Augusto.*
- **Subtítulos "Etapas" y "Estados"** (Stages · Statuses, agregados al glosario) en label
  gray 7, además del divisor. **Chevron en gray 5. Relleno izquierdo de las filas de 12.**
  En `DESIGN.md`. *Porqué: correcciones de Augusto.*
- **"Aa" de la muestra de estilo a 10 px**, excepción a la regla de 13 px por ser
  decorativa. En `DESIGN.md`. *Porqué: corrección de Augusto.*
- **heading.lg pasa de 20/28 a 18/24**: el título de la vista más pequeño. Cambia también
  "Solicitudes" en la 15, que se re-exporta. En `DESIGN.md` y `theme.css`. *Porqué:
  corrección de Augusto, con la misma jerarquía en todas las vistas.*
- **Registro empieza expandido** (OTP visible desde el primer cuadro).
- **Estilos de §6 [RECREACIÓN]: todas las etapas y los estados en relleno claro**, con sus
  colores; OTP sigue en gris + solo texto. Cambian la 15 (Registro y Firma) y la 14. La
  17 no: muestra claves, no badges. *Porqué: corrección de Augusto.*
- **Storyboard**: 1,5 s quieto sin selección → clic en OTP (entra el panel) → clic en
  relleno oscuro (el badge y el círculo se llenan de gris) → clic en royal → ~3 s
  quieto. Reemplaza los de abajo.
- **Frame de 1040 × 572** (video de 1600 × 880): la última sección del panel termina a
  556 px y quedan 16 px antes del corte.

Ronda de correcciones de la pieza 14 (manda sobre las entradas de abajo):
- **Storyboard nuevo e interactivo**: quieto 1,5 s con Evaluación seleccionada y Registro
  colapsado → chevron de Registro (aparece OTP) → clic en OTP (el panel muestra otp) →
  clic en **naranja** → clic en **relleno oscuro** → ~3 s quieto. Primero el color y
  después la jerarquía. Reemplaza el estado inicial gris + relleno oscuro de Evaluación,
  que conserva su estilo de §6. *Porqué: desde gris + solo texto, el naranja cambia solo
  el color de la Aa y del texto (un tono cálido frente al gris, sin choque con ningún otro
  ítem), y el relleno oscuro después llena el badge: los dos cambios se ven. En el orden
  anterior, gris + relleno claro desaparecía sobre el fondo gray 1.*
- **Cabecera de la vista a todo el ancho, con borde inferior gray 3**, y el main sin
  relleno propio: la cabecera lleva 16. Configuración / Diseño va junto a Guardar, a la
  derecha. En `DESIGN.md`. *Porqué: corrección de Augusto.*
- **Lista a todo el ancho y panel al lado, como hermano, no flotando.** Reemplaza el panel
  16 px bajo la cabecera. En `DESIGN.md`. *Porqué: corrección de Augusto; así era la
  vista.*
- **Chevron en las etapas con subetapas**, a la izquierda: a la derecha si está
  colapsada y hacia abajo si está expandida. *Porqué: corrección de Augusto.*
- **Estados en la lista**, tras un divisor y sin subestados, con estilos [RECREACIÓN] en
  §6: activa sky + relleno claro, en_espera amarillo + outline, rechazada rojo + relleno
  claro, finalizada verde + relleno oscuro. Se quita "estados en el árbol" de "No puede
  aparecer". *Porqué: corrección de Augusto; los estilos variados muestran las cuatro
  jerarquías.*
- **La lista muestra solo la clave, y el título del panel también.** *Porqué: corrección
  de Augusto; el nombre visible lo muestra el badge.*
- **Badges en peso regular (caption) y con 8 px de relleno horizontal**, en todas las
  piezas. Cambia la 15, que ya estaba por re-exportar. En `DESIGN.md`. *Porqué: corrección
  de Augusto.*
- **Vista previa de borde a borde del panel**, sin relleno ni radio propios. *Porqué:
  corrección de Augusto.*
- **Orden de los colores: sky, royal, gris, rojo, naranja, amarillo y verde; sky es el
  color por defecto, y el relleno oscuro sky usa sky 6** (#187DB8, 4,50:1 con blanco).
  En `DESIGN.md`. *Porqué: corrección de Augusto.*
- **Muestra de estilo "Aa" al final de cada fila**, que cambia en el mismo render que el
  panel. En `DESIGN.md`. *Porqué: corrección de Augusto.*
- **Frame de 1040 × 689** (video de 1600 × 1060): la última sección del panel termina a
  675 px y quedan 14 px antes del corte.

Plan de la pieza 14 (manda sobre las entradas de abajo):
- **Pieza 14 pasa a video (MP4, ~7 s)**: quieto 1,5 s con Evaluación seleccionada → clic
  en Relleno claro (~2,5 s) → clic en amarillo (~4 s) → ~3 s quieto. *Porqué: el mensaje
  son dos clics y su resultado; la imagen fija no los muestra.*
- **Estado inicial de Evaluación: gris + relleno oscuro** [RECREACIÓN]. El estilo de §6
  (amarillo + relleno claro) es el final del video. *Porqué: el video termina en el estilo
  guardado, así que el inicial tenía que ser otro.*
- **Panel derecho bajo la cabecera de la vista** [RECREACIÓN, en `DESIGN.md`]: 16 px bajo
  la cabecera, 8 px a la derecha y abajo, para que se vea Guardar. *Porqué: a 8 px del
  header de la app tapaba Guardar.*
- **Pieza 14 a ×1,25, frame de 1040 × 741** (video de 1600 × 1140). El texto de 13 px se
  ve a ~11 px en el sitio y los badges a 16,9 px de alto. *Porqué: a ×1 no se
  distinguían outline y solo texto; a ×1,5 el árbol y el panel casi se tocaban. El alto es
  el del panel medido más 15 px de su margen inferior.*
- **Vista previa sin título; badges de muestra con el nombre de su jerarquía**, en una
  cuadrícula de 2 × 2 y en el color elegido. *Porqué: decisión de Augusto al aprobar el
  plan.*
- **`SidePanel` y `ConfiguratorSidebar` compartidos** (`src/system/`): el contenedor del
  panel derecho sale de `ColumnPanel` y el sidebar colapsado del configurador de la 17.
  Las capturas de la 16 y la 17 (es, en y la 17 con el panel abierto) salieron idénticas
  byte a byte antes y después. *Porqué: la 14 es la segunda pieza que los usa.*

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
