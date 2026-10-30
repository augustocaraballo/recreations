# Producto: Fleet UI (caso 1)

Etiquetas:
- **[HECHO]**: lo recuerda Augusto del producto real.
- **[RECREACIÓN]**: se decidió así para la pieza, aunque el producto no fuera así.
- **Sin etiqueta**: decisión de diseño de la recreación.

Lo que se describe y no aparece en ninguna pieza es contexto: **no se construye**.

## Qué es
La herramienta interna de Datamart con la que los equipos construyen el front de las apps
que los bancos publican. Reemplazó a Quest: toma los componentes de Figma y el
desarrollador les pone la lógica encima. Una app es un **Flow**: un canvas donde cada
pantalla se conecta con la siguiente. Las pantallas de la app están en
`products/app-banco.md`.

- Comparte el sistema de diseño de las recreaciones (`DESIGN.md`) tal cual. Lo nuevo es el
  canvas (§3).
- Fleet es solo de escritorio.
- En Fleet se tutea, en todas las piezas.

## 1. Shell
Orden: header de la app · sidebar · main (cabecera de la vista, canvas y footer).

### 1.1 Header de la app
El del Backoffice con "Fleet" y el ícono Stack (se queda Stack, decisión del 29 oct 2026:
no se usa el logo real de Fleet). A la derecha, igual: avatar "AC", **el banco de la
cuenta elegida** (Banco Norte; Banco Cardinal en las piezas de Squad Cuentas) y la bandera
de Chile.

### 1.2 Sidebar
Propio de Fleet (`FleetSidebar`, `DESIGN.md` › Sidebar de Fleet; ronda 1 de
`c1-modal-instanciar`, 29 oct 2026). Mismo fondo, anchos e ítems que el del Backoffice, pero
sin título ni botón arriba. De arriba abajo:
1. **Caja de cuenta y espacio**, juntos porque son dos niveles de lo mismo (si cambias de
   cuenta, cambia el espacio): blanca, radio 8, borde gray 4 y divisor gray 3. Abierto, cada
   fila lleva ícono + nombre + chevron; colapsado, solo los íconos.
   - **Cuenta** [HECHO], ligada a un banco: fila de 44 px en blanco, `Buildings` royal 5 y
     el nombre del banco (sin bandera: la bandera de Chile queda solo en el header).
   - **Espacio** [HECHO], dentro de la cuenta: fila de 36 px en gray 1. Un espacio es **UI**
     o **Logic**, con su ícono y su color (royal para UI, verde aguamarina para Logic). En
     las piezas siempre está seleccionado un espacio UI: `PencilRuler` royal 5. Logic no se
     construye; si aparece, `Function` en aguamarina.
   - [HECHO] El espacio lleva el nombre del equipo. [RECREACIÓN] **Squad Onboarding**
     (Squad Cuentas en las piezas de Banco Cardinal).
2. **Colapsar**: doble flecha a la izquierda + "Colapsar", centrado, body gray 7, sin borde.
   Colapsado, solo la doble flecha a la derecha.
3. Un divisor gray 3.
4. **Menú del espacio**, todo en un grupo, sin divisores:
   - **Componentes** [HECHO]: screens, compuestos, basics y flows. Siempre activo: abrir un
     flow es estar dentro de Componentes.
   - [RECREACIÓN, inspirada en DecisionRules] Información · Usuarios y permisos · APIs ·
     Pruebas · Registro de actividad. Ninguno se abre.
5. Íconos (Phosphor Regular, 20 px): Componentes `SquaresFour` · Información `Info` ·
   Usuarios y permisos `UsersThree` · APIs `PlugsConnected` · Pruebas `TestTube` · Registro
   de actividad `ClockCounterClockwise`.

### 1.3 Cabecera de la vista (un flow) [HECHO]
La del Backoffice (`DESIGN.md` › Cabecera de la vista: heading.md, 8 px arriba y abajo): botón volver (`ArrowLeft`) y el título del flow, con su ícono de tipo
(`FlowArrow`, 20 px, royal 5), a la izquierda; a la
derecha, el control segmentado **Configuración / Diseño**. Diseño es el canvas. **Sin
Guardar**: Guardar vive en el footer.
- Contexto: los flows que son plantilla o instancia tienen una tercera pestaña,
  **Variables** (§5.4). Esa vista usa la cabecera **compacta** (`ViewHeader compact`, 44 px).

### 1.4 Footer [HECHO]
Barra bajo el canvas, de toda la vista (la misma en Configuración y en Diseño): **Test
bench** (ícono `Play`, nunca abierto) a la izquierda; a la derecha, **DevTools** (`Code`),
el selector de ambiente (**dev**, homo, prod; se ve "dev"; abre hacia arriba), **Compilar**
(secundario) y **Guardar** (primario). Test bench y DevTools van sin borde. Relleno de 8 px
arriba y abajo y 16 a los lados.

## 2. Íconos de tipo [HECHO: cada tipo tiene su ícono y lo acompaña siempre]
| Tipo | Ícono (Phosphor) |
| --- | --- |
| Flow | `FlowArrow` |
| Screen | `Browser` |
| Compuesto | `DiamondsFour` |
| Basic | `Diamond` |
| Nodo que no es componente (contenedor, texto) | `Square` outline, gray 4 |

Los componentes van en royal 5. Compuesto y Basic cambiaron el 29 oct 2026 (antes `Rows` y
`Square`), en todas las piezas (`c1-arbol-espejo-de-layers`).

Plantilla o instancia de plantilla [HECHO, simplificado]: lleva **`PuzzlePiece` outline en
royal 5 en lugar del ícono de flow**, sin fondo ni nada más (`DESIGN.md` › Íconos). En
todas partes: listado de Componentes, select del panel de propiedades, modal y, dentro del
canvas, el título de un subflujo que es una plantilla instanciada. No hay un tipo
"Plantilla": una plantilla es un flujo que se puede compartir.

## 3. Canvas del flow [HECHO]
- **Fondo:** gris muy claro con una retícula de puntos casi imperceptible. Gray 1, puntos
  gray 3 de 1 px cada 16 px.
- **Botón +** abajo a la derecha, fijo, flotando sobre el canvas: abre a su lado un popover
  con los tipos de nodo que se añaden: Screen · Flujo · Acción · Decisión, cada ícono con el
  color de su nodo (Screen y Flujo royal 5, Acción red 7, Decisión green 7). Entrada y
  Salida no están: un flow siempre las tiene; no se añaden ni se borran, solo se mueven. Es el llamado a la acción del canvas: **degradado en diagonal**, de sky 6
  abajo a la izquierda a #40E0D0 arriba a la derecha, para no competir con Guardar.
  **Hover:** el mismo degradado, más oscuro y sutil, de #2F6BC4 (mitad entre sky 6 y
  royal 6) a #2BB8CC (mitad entre #40E0D0 y sky 5), con una transición de 150 ms.
  Aprobado (26 oct 2026); los tres colores son constantes con nombre, fuera de los tokens
  (`DESIGN.md`).
- **Panel de propiedades:** al seleccionar un nodo aparece pegado a la derecha del canvas,
  de arriba abajo (8 px de margen), y **empuja el botón +** a su izquierda, a 8 px y
  alineado por abajo con el panel, a la par del slide. Al cerrarse, el + vuelve a su
  esquina. Ver §3.4.
- **Botón del navegador de nodos** arriba a la izquierda, fijo. [RECREACIÓN] Siempre
  cerrado.
- **Zoom y pan:** el canvas se arrastra (cursor `grab`; `grabbing` mientras se arrastra) y
  todo su contenido va a la misma escala. Los cables mantienen 1,5 px en pantalla a
  cualquier zoom. El navegador, el + y el footer quedan fijos.
  - [RECREACIÓN] En las piezas, pan libre en los dos ejes, como en Fleet, con tope: el flow
    no sale del todo de la vista; se permiten como mucho 160 px de pantalla de canvas
    vacío junto al flow, en los cuatro lados. La escala inicial la fija el estado inicial
    de cada pieza, con el flow centrado en vertical y **al menos 32 px de canvas libre
    arriba y abajo** (o una vista propia, si la spec la pide).
  - [RECREACIÓN] **Zoom**, solo en las piezas que lo piden: pinch del trackpad o
    Ctrl/Cmd + rueda, con el punto bajo el cursor fijo, entre ×0,5 y ×1,5 de la escala
    inicial. R vuelve a la escala inicial.

### 3.1 Nodos
Todos claros, con un borde un paso más oscuro. Seleccionado: outline royal 5 de 2 px.

| Nodo | Forma | Color | Ícono |
| --- | --- | --- | --- |
| Screen | Título arriba (ícono + nombre del componente) y debajo la miniatura de la pantalla | Título sin fondo; miniatura con borde gray 3 | `Browser` |
| Decisión | Rombo (caja de 64, su diagonal), con su nombre (su id) arriba, centrado | green 1, borde green 3 | `ArrowsSplit` girado −90° desde el original: el tallo a la izquierda, donde entra el cable, y las ramas abriéndose hacia la derecha, con las puntas de flecha a la derecha, en la dirección del flow |
| Acción | Cuadrado de lado 0,75 de la diagonal del rombo (48), para que pese lo mismo que la Decisión, con su nombre arriba, centrado | red 1, borde red 3 | `Lightning` (mismo tamaño que el de la Decisión) |
| Entrada · Salida | Píldora con el texto, sin ícono | royal 1, borde royal 3, texto royal 7 | — |
| Subflujo (plantilla) | Recuadro con borde royal 5, fondo transparente, el nombre del componente arriba y sus screens dentro | royal | `PuzzlePiece` (§2) si es una plantilla; si no, `FlowArrow` |

- **La miniatura es la pantalla real** del componente de Figma (con zoom se ve con todo
  detalle): la pantalla de `app-banco.md` a escala. Casi siempre, la versión de escritorio.
- **Subflujo:** muestra todas sus screens. Tenía un botón para expandir y colapsar cuando
  eran muchas; con dos no se dibuja.
- Contexto, sin construir: la Screen seleccionada pasaba su título a una etiqueta azul con
  texto blanco.

### 3.2 Conectores
Dos círculos en cada nodo: **entrada a la izquierda, salida a la derecha**, por encima del
nodo, mitad dentro y mitad fuera. **14 px**, para atinarles, **siempre con relleno blanco**
(conectados o libres) y borde gray 5; con hover o con un cable arrastrándose sobre él,
borde gray 7. Sobre un conector, y mientras se arrastra un cable, el cursor es
`crosshair`: de ahí sale un cable. La Entrada solo tiene salida; la Salida, solo entrada.
Dos conectores nunca se tocan: las screens de un subflujo van 24 dentro de su recuadro.

### 3.3 Cables
Curvos, de 1,5 px, gray 5; presionados, gray 7. Los que salen de una Decisión llevan en el
medio una **etiqueta de condición**: rectángulo green 1 con borde green 3 y texto caption
green 8. [RECREACIÓN] Las etiquetas dicen `approved` y `rejected`: son identificadores, no
se traducen.

### 3.4 Panel de propiedades
- **Forma** (`c1-otp-como-nodo`): 256 px de ancho, con el lenguaje del panel lateral de
  `DESIGN.md` (radio 12, borde, shadow-lg), pegado a la derecha del canvas (§3).
  - **La cabecera es el nodo:** su ícono de tipo (20 px) y su id en monoespaciada (caption
    gray 7). Cuando el nodo ya corre un componente, el nombre de ese componente va encima
    del id en heading.sm (14 px), con el id 2 px más pegado, y el ícono pasa a ser el del
    componente (`PuzzlePiece` si es una plantilla). Recién creado, sin título. Relleno de
    8 arriba y abajo, distinto del panel del caso 3 a propósito. La X a la derecha cierra el
    panel (como un clic en el canvas vacío).
  - Divisor; debajo, el select a todo el ancho, con el rótulo **"Elige un componente"**
    para cualquier tipo de nodo, y el botón Mapa de datos a todo el ancho.
  - **Alertas**, rotuladas como el select (label gray 7): filas red 1 (error, `WarningCircle`) o yellow 1 (advertencia, `Warning`)
    con el texto en monoespaciada de 12 px, en inglés en los dos idiomas, como la consola.
    Se actualizan en vivo.
- **Selección:** un nodo se selecciona con un clic y queda seleccionado; se deselecciona
  con un clic en el canvas vacío, con la X o al seleccionar otro. Arrastrar un cable o
  tocar un conector no cuenta.

Contexto para los videos, por tipo de nodo:
- Screen: select de las screens del espacio · id del nodo · botón Mapa de datos (modal) ·
  lista de avisos de error o advertencia.
- Decisión: id · mapa de datos · lista de condiciones, una por cable, cada una con su
  función (code snippet o constructor).
- Acción: id y mapa de datos.

## 4. El flow de las piezas
- Título: **Cuenta corriente para empresas**. Cuenta: Banco Norte. Espacio: Squad Onboarding.
- De izquierda a derecha:
  1. Entrada
  2. `ScreenRegister`
  3. Subflujo **OTP por SMS** (plantilla de otro equipo; así se llama en todas partes): `ScreenOtp` y `ModalOtpError`. La salida
     de error termina dentro del subflujo.
  4. `ScreenEvaluation`
  5. Decisión, con dos cables:
     - `approved` → `ScreenOffer` → `ScreenDocuments` → Acción **`ElectronicSignature`**
       [HECHO: la firma biométrica la hacía un proveedor externo, fuera de Fleet] →
       `ScreenConfirmation` → Salida.
     - `rejected` → `ModalEvaluationError` → la misma Salida.
  - La Decisión se llama **`EvaluationDecision`**.
  - La Salida va **entre las dos filas**, a la derecha de `ScreenConfirmation`: los dos
    cables que llegan a ella son curvas en S suaves, sin cruzar nodos.

## 5. Componentes y plantillas [HECHO en `c1-modal-instanciar`, aprobada el 29 oct 2026]
Lo que la pieza estrella (`c1-instanciar-y-cambiar-banco`) reusa tal cual. Medidas y
colores en `DESIGN.md` (Card de componente, Badge de versión, Modal por pasos); datos en
`src/data/fleet.ts`.

### 5.1 Listado de Componentes (`ComponentList`, `src/system/`)
- Vista de primer nivel, sin botón volver. "Componentes" (heading.lg) a la izquierda; a la
  derecha, el control segmentado **UI · Figma** (UI activo) y, a 12 px, **Crear componente**
  (primario, con `Plus`). Sin pestañas.
- 16 px debajo, los filtros (no se abren): buscador "Buscar componente" con lupa · Tipo ·
  Ordenar por: Última actualización (en estilo normal, blanco).
- Las cards de componente, a 12 px entre sí, de la última actualización a la más vieja; la
  lista hace scroll dentro del main si no cabe. Cada card: franja con el ícono de tipo (o
  `TemplateIcon` si es una instancia de plantilla) + nombre y "Creado … · Actualizado …";
  debajo, la miniatura de la última versión (304 × 190, la pantalla de `src/bank/` en el
  banco de la card) con `ArrowsOut`, y las versiones: badge azul, punto de estado (green 5
  Publicada, yellow 5 Pendiente), "Actualizado 12 mar 2025, 10:05", abrir y tres puntos.
  Hasta 3, y "Ver más" si hay más. Las cards no tienen acciones; nada de esto se abre.
- Una instancia recién creada llega arriba, con su propio versionado desde **v1.0**
  (Pendiente) y los valores del banco que la publicó (Norte), no los de la cuenta.
- El header de la app muestra el banco de la cuenta, y el sidebar abierto la cuenta y el
  espacio (§1.1 y §1.2).

### 5.2 Modal Crear componente (`CreateComponentModal`, en la pieza)
Modal por pasos, **centrado en el frame**, que cambia de tamaño animado entre pasos.
Título en heading.sm; sin selects: todo son cards con ícono y nombre en semibold; la
elegida, con el outline de selección. Continuar está deshabilitado hasta elegir.
1. **Crear componente** (600 px): Screen · Compuesto · Basic · Flujo en 2 × 2, un divisor y
   Crear plantilla · Instanciar plantilla (puzzle, nombre y descripción). Cancelar y
   Continuar. Solo Instanciar plantilla avanza.
2. **Elige una plantilla** (600 px): buscador a todo el ancho (no funciona) y las
   plantillas publicadas en una columna: puzzle, nombre y "Banco Norte · Squad …", **sin
   descripción**. Volver y Continuar.
3. **Elige una versión** (760 × 560): a la izquierda (220 px), las versiones de la más nueva
   a la más vieja, con "Latest" junto a la más nueva y la fecha debajo; la más nueva viene
   elegida. A la derecha, un contenedor con la plantilla fija arriba y **el Markdown de la
   versión elegida**, lo único que hace scroll. Volver y Continuar.
4. **Loading** (600 px): sin título de paso, sin botones y sin X; nada lo cierra. Spinner
   royal 5, "Instanciando plantilla" y "Estamos generando los componentes de la plantilla
   en tu espacio." Dura 2 s y se cierra solo.

### 5.3 Configuración de un flow [HECHO en `c1-instanciar-y-cambiar-banco`, aprobada el 29 oct 2026]
Basada en la pestaña de configuración de DecisionRules. Fondo blanco, texto a 13 px, sin
scroll (lo que no cabe queda cortado por el footer). Una columna de cards, sin interacción:
- **Card de datos:** "Nombre" + input (320 × 32). Debajo, una sola fila de pares
  dato/valor: Versión (badge) · Estado (punto + "Pendiente") · Creado · Actualizado ·
  Plantilla de origen ("Banco Norte · Squad Onboarding · v2.0"). Tres puntos arriba a la
  derecha, 32 × 32; no se abren.
- **Descripción:** editor de Markdown en dos paneles iguales (`DESIGN.md` › Editor de
  Markdown): el Markdown de la versión de origen en crudo, solo lectura, y su render.

### 5.4 Pestaña Variables [HECHO en `c1-instanciar-y-cambiar-banco`, aprobada el 29 oct 2026]
Espejo de la ventana de variables de Figma, con una sola columna de valor. Tres paneles de
borde a borde (`DESIGN.md` › Vista de herramienta en paneles): grupos **176** · tabla
**436** · galería **308** (en el frame de 1040 con el sidebar colapsado).
- **Grupos:** "Colección" (`styles`) y "Modo" (Default · Banco Norte · Banco Cardinal), selects
  de 32 px con el rótulo en label gray 7; un divisor a todo el ancho y el árbol suelto:
  Todas (activo, sky 1) · palette abierto (primary, background, text) · typography · shape.
  Solo el modo funciona; Default se puede elegir pero no cambia nada (no tiene valores).
- **Tabla** (`DESIGN.md` › Grupos al estilo Figma): Nombre · Valor · Por defecto. Colores con
  su muestra de 16 px junto al hex, fuentes por nombre y radios en px. Valor en gray 9 (lo
  que el equipo podría editar); Por defecto, la referencia de Figma, con el hex en gray 5 y
  la muestra en su color. Sin cambios, coinciden. Las variables se nombran dentro de su
  grupo (`main`, `h1/fontFamily`).
- **Galería:** arriba, dispositivo (desktop · tablet · móvil) y tamaño (varias `GridFour` ·
  una `Square`), compactos y sin uso. Debajo, las 8 pantallas de `app-banco.md` §4 en dos
  columnas de 138 px, con el nombre arriba en caption gray 8 y la miniatura con borde gray 3
  y radio 6. Sin breadcrumb ni control de vista: la galería está siempre visible.
- **Cambiar el modo** cambia los valores de la tabla y el banco de la galería en el mismo
  render. Datos: `styleGroups` en `src/data/fleet.ts` (nombres al estilo MUI, sin traducir).

## 6. Textos en inglés
| Español | Inglés |
| --- | --- |
| Cuenta corriente para empresas (título del flow) | Business checking account |
| Componentes | Components |
| Espacio · Información · Usuarios y permisos · APIs · Pruebas · Registro de actividad | Space · Info · Users & permissions · APIs · Tests · Activity log |
| Colapsar | Collapse |
| Crear componente · Buscar componente · Tipo · Ordenar por: Última actualización · Ver más | Create component · Search components · Type · Sort by: Last updated · Show more |
| Creado … · Actualizado … | Created … · Updated … |
| Elige una plantilla · Buscar plantilla · Elige una versión · Latest | Choose a template · Search templates · Choose a version · Latest |
| Screen · Compuesto · Basic · Flujo | Screen · Composite · Basic · Flow |
| Crear plantilla · Desde un archivo de Figma · Instanciar plantilla · Publicada por otro espacio | Create template · From a Figma file · Instantiate template · Published by another space |
| Cancelar · Volver · Continuar | Cancel · Back · Continue |
| Instanciando plantilla · Estamos generando los componentes de la plantilla en tu espacio. | Instantiating template · We're generating the template's components in your space. |
| Configuración / Diseño / Variables | Settings / Design / Variables |
| Nombre · Versión · Estado · Creado · Actualizado · Plantilla de origen · Descripción | Name · Version · Status · Created · Updated · Source template · Description |
| Publicada · Pendiente | Published · Pending |
| Colección · Modo · Todas | Collection · Mode · All |
| Nombre · Valor · Por defecto (tabla de variables) | Name · Value · Default |
| Test bench · DevTools · Compilar · Guardar | Test bench · DevTools · Compile · Save |
| Entrada · Salida | Start · End |
| Flujo (tipo de nodo) | Flow |
| OTP por SMS (subflujo) | SMS OTP |

No se traducen: Fleet, Banco Norte, Squad Onboarding, dev / homo / prod, los nombres de
componentes y nodos, el modo Default y los nombres de colecciones, grupos y variables.
