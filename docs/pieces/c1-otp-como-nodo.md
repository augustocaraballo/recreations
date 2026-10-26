# c1-otp-como-nodo

**Caso 1** · Video (MP4) · Producto: `products/fleet.md` §1 a §4. Reusa el shell, el canvas,
los nodos y los cables de `c1-flujo-en-fleet-ui`, y las pantallas de `src/bank/` (Norte).

## Qué tiene que probar
Caption (ya escrito): "Recreación de cómo un flujo de OTP hecho por otro equipo entra como
un nodo más dentro de otro flujo."

Que un paso completo de la app, hecho y resuelto por otro equipo (con su error incluido),
se pone en el flow como un nodo más y se conecta con dos cables. Los cables son los
protagonistas del final.

## Frame
- 1040 × 676, frame normal, igual que `c1-flujo-en-fleet-ui`.
- Escala fija del canvas, la que deje ver a la vez `ScreenRegister` (a la izquierda), el
  hueco para el subflujo OTP y `ScreenEvaluation` (a la derecha), con aire. Propuesta de
  partida: ~0,75. Medir con el subflujo ya puesto: tiene que caber en el hueco sin tocar a
  sus vecinos.
- El canvas no se mueve en la toma (el pan existe, pero no se usa).

## Estado inicial
- El mismo flow de `fleet.md` §4, **sin el subflujo OTP**: `ScreenRegister` con su
  conector de salida libre (blanco) y `ScreenEvaluation` con su conector de entrada libre.
  Entre los dos, el hueco donde irá el OTP. El resto del flow sigue igual (a los lados,
  fuera de la vista o cortado por el borde).
- La vista centrada en el hueco: así el nodo nuevo cae ahí (`fleet.md`: aparece en el
  centro de lo que estás viendo).
- Nada seleccionado, sin panel, popover cerrado.

## Interacciones (Augusto graba con su cursor)
1. **Clic en el botón +** (abajo a la derecha): se abre a su lado el **popover de tipos de
   nodo**, una lista con ícono y nombre: Entrada (`SignIn`) · Salida (`SignOut`) · Screen
   (`Browser`) · Flow (`FlowArrow`) · Acción (`Lightning`) · Decisión (`ArrowsSplit` girado,
   como en el canvas). Menú de `DESIGN.md` (ítems de 32 px, radio 12, shadow-md).
2. **Clic en Flow:** el popover se cierra y aparece en el centro de la vista un **nodo
   vacío**: un recuadro con borde gray 3 punteado y "Sin seleccionar" en gray 5, del
   tamaño de una miniatura, con el título `node_07` y el ícono `FlowArrow` arriba, y sus
   dos conectores libres. Queda seleccionado (outline royal 5) y se abre el **panel de
   propiedades**.
3. **Panel de propiedades** (`fleet.md` §3.2 y §3.4): flota sobre el canvas, desde arriba
   del botón + hasta la esquina superior derecha, 320 px de ancho, con el lenguaje del
   panel lateral de `DESIGN.md` (radio 12, borde, shadow-lg, cabecera fija con X).
   - Título: "Flow", con su ícono.
   - **Flow**: un select con "Sin seleccionar". Opciones: **OTP por SMS** y **Evaluación con
     SII**, cada una con el ícono de flow y el indicador de plantilla al lado (son
     plantillas de Squad Identidad instanciadas en este espacio; el indicador se define en
     `c1-modal-instanciar`: hasta entonces, `PuzzlePiece` relleno en un chip gray 2).
   - **ID**: `node_07`, de solo lectura.
   - Botón secundario **Mapa de datos** (no hace nada).
   - **Avisos**: al inicio, uno rojo, "Elige un flow para este nodo.", y dos amarillos,
     "El nodo no tiene conexión de entrada." y "El nodo no tiene conexión de salida."
     Cada aviso con su ícono (`WarningCircle` rojo, `Warning` amarillo) y el texto en caption,
     sobre fondo red 1 o yellow 1 (los semánticos de `DESIGN.md`).
4. **Abrir el select y elegir "OTP por SMS":** el nodo vacío pasa a ser el **subflujo OTP**
   igual al de `c1-flujo-en-fleet-ui` (recuadro royal, "OTP" arriba, `ScreenOtp` y
   `ModalOtpError` dentro, conectados entre sí, y la salida del modal libre). Crece desde su
   centro y queda en el hueco. El aviso rojo desaparece; los dos amarillos siguen.
5. **Clic en una zona vacía del canvas:** se quita la selección y el panel se cierra.
6. **Arrastrar el primer cable:** desde el conector de salida de `ScreenRegister` hasta el
   conector de entrada del subflujo OTP. Mientras se arrastra, un cable sigue al cursor
   desde el conector; el conector de destino se oscurece (gray 6) al pasar encima; al
   soltar, el cable queda conectado y los dos conectores en gray 6. Si se suelta fuera de
   un conector, el cable desaparece.
7. **Arrastrar el segundo cable:** desde la salida del subflujo OTP (la de `ScreenOtp`, la de
   éxito) hasta la entrada de `ScreenEvaluation`.
8. Quieto ~3 s. La tecla R vuelve al estado inicial.

Ritmo de siempre: 1,5 s quieto al inicio, ~3 s al final. Es una toma con arrastres:
`--speed` 1,15 como máximo.

## Lo que arruina la pieza (de las notas originales)
- Que el nodo del OTP se vea distinto de los demás: dentro del canvas no hay indicador de
  plantilla.
- Que algo se toque dentro del OTP.
- Que la salida de error se conecte a algo: termina dentro del OTP.
- Que las pantallas no sean las mismas de `c1-flujo-en-fleet-ui`.

## No se construye
Las demás opciones del popover (solo Flow funciona; los otros ítems se ven y no hacen
nada), Mapa de datos, borrar nodos o cables, mover nodos, editar dentro del subflujo,
colapsar el subflujo y el pan en la toma.

## Textos
| Español | Inglés |
| --- | --- |
| Entrada · Salida · Screen · Flow · Acción · Decisión (popover) | Start · End · Screen · Flow · Action · Decision |
| Sin seleccionar | Not set |
| Flow (título del panel y rótulo del select) | Flow |
| ID | ID |
| Mapa de datos | Data mapping |
| Avisos | Warnings |
| Elige un flow para este nodo. | Choose a flow for this node. |
| El nodo no tiene conexión de entrada. | This node has no incoming connection. |
| El nodo no tiene conexión de salida. | This node has no outgoing connection. |
| OTP por SMS · Evaluación con SII | SMS OTP · SII review |

`node_07` no se traduce.

## Checklist
- [ ] Estado inicial: el hueco centrado, con los dos conectores libres en blanco.
- [ ] El nodo nuevo cae en el centro de la vista, sin arrastrarlo.
- [ ] Al elegir OTP, el subflujo cabe en el hueco sin tocar a sus vecinos.
- [ ] Los cables nacen y terminan en los conectores y no cruzan nodos.
- [ ] La salida de error del OTP sigue libre al final.
- [ ] Ningún indicador de plantilla dentro del canvas (solo en el select).
- [ ] R vuelve al estado inicial.
- [ ] `npm run check` pasa; `npm run shot` en es y en.

## Ajustes de Augusto antes de construir (26 oct 2026)
Mandan sobre lo de arriba.

1. **Avisos con aspecto de consola**, como los errores de un try/catch: texto en
   monoespaciada (la del sistema, `ui-monospace`, sin dependencia nueva), 13 px, sobre su
   fila red 1 o yellow 1 con el ícono. Son mensajes del sistema: **en inglés y iguales en
   los dos idiomas**. Reemplazan los textos de la tabla de Textos:
   - `Error: node_07 has no flow selected`
   - `Warning: node_07 has no incoming connection`
   - `Warning: node_07 has no outgoing connection`
   Se actualizan en vivo: al elegir el flow se va el error; al conectar cada cable se va
   su aviso.
2. **Selección** (comportamiento de Fleet, regla general para el canvas):
   - Un nodo se selecciona con un clic y queda seleccionado, con su panel abierto.
   - Se deselecciona solo con un clic en el canvas vacío o al seleccionar otro nodo.
   - **Los cables y los conectores no cuentan**: arrastrar un cable no quita la selección
     ni cierra el panel.
   - En la toma, el paso 5 (clic en el vacío) es opcional: si el panel tapa
     `ScreenEvaluation`, Augusto puede cerrar con un clic en el vacío o arrastrar un poco el
     canvas. La toma no tiene que ser perfecta, sino real. Por eso el pan sí queda
     disponible.
3. **Nodo vacío sin borde punteado:** el mismo recuadro de una miniatura (borde gray 3,
   fondo blanco) con el ícono `Placeholder` de Phosphor en gray 4, centrado, y "Sin
   seleccionar" en gray 5 debajo.

## Ronda 1 de correcciones (Augusto, 26 oct 2026)
Manda sobre todo lo de arriba. Lo general pasa a `DESIGN.md` y `fleet.md`, con su entrada
en `DECISIONS.md`.

### Popover de añadir nodo
1. **Sin Entrada ni Salida.** Un flow siempre las tiene: no se añaden ni se borran, solo se
   mueven. El popover queda con Screen · Flow · Acción · Decisión.
2. **Íconos con el color de su nodo:** Acción en red (el del nodo), Decisión en green, Screen
   y Flow en royal 5.

### Panel de propiedades
3. **20 % más angosto** (de 320 a 256 px).
4. **Cabecera del panel = el nodo**: el ícono del nodo, el **nombre del nodo como título**
   ("OTP" después de elegirlo; antes, "Sin seleccionar" en gray 5) y, debajo del título,
   el **id en monoespaciada** (`node_07`, caption gray 7). Relleno de 8 px arriba y abajo
   (distinto del panel del caso 3, a propósito). La X a la derecha.
5. Divisor. Debajo: el select **Flow** a todo el ancho y el botón **Mapa de datos** a todo el
   ancho, debajo del select. El par "ID" se quita (el id ya está en la cabecera).
6. **"Avisos" pasa a "Alertas"** ("Alerts" en inglés).
7. **Texto de las alertas a 12 px** (antes 13), en monoespaciada. Excepción aceptada por
   Augusto a la regla de 13 px mínimo: es texto de consola, se lee como bloque.
8. **Posición: el panel se alinea abajo con el botón +, y lo empuja a la izquierda.** El
   panel va pegado a la derecha del canvas, desde 8 px bajo el borde superior hasta abajo;
   con el panel abierto, el botón + queda a su izquierda, alineado por abajo con el panel.
   Al cerrarse el panel, el + vuelve a su esquina.

### Indicador de plantilla (regla general, reemplaza la del chip gris)
9. **Doble ícono**: en un mismo contenedor royal 1 (radio 4), `PuzzlePiece` **outline** en
   royal 5 a la **izquierda** y el ícono de flow en royal 5 a la derecha. **Reemplaza** al
   ícono de flow donde la cosa sea una plantilla o una instancia (es cambiar un ícono por
   otro).
10. **También dentro del canvas** (cambia lo de "en el canvas no se muestra"): el título de
    un subflujo que es una plantilla instanciada lleva el doble ícono en vez del de flow.
    Aplica al OTP de esta pieza y al de `c1-flujo-en-fleet-ui`. En el select del panel,
    las opciones también lo llevan.

### Conectores y cables (afecta a `c1-flujo-en-fleet-ui`)
11. **Conectores de 14 px** (antes 12), para atinarles. Revisar que no tapen los nodos
    chicos (la Decisión, la Acción, la Entrada y la Salida); si hace falta, alargar unos
    píxeles los cables cortos para que respire.
12. **Cursor sobre un conector: `crosshair`** (no `grab`), para que se entienda que de ahí
    sale un cable. Mientras se arrastra un cable, también `crosshair`.
13. **Zoom del canvas (a evaluar por costo):** pinch del trackpad y Ctrl/Cmd + rueda, con
    el punto bajo el cursor fijo, entre ×0,5 y ×1,5 de la escala inicial. Así en la toma se
    acerca para conectar cada cable y se vuelve a alejar. Si cuesta más que un cambio
    acotado al canvas (que ya escala con un solo transform), avisar antes y quedarse solo
    con los conectores de 14 px. R vuelve también a la escala inicial.

## Ronda 2 de correcciones (Augusto, 26 oct 2026)
Manda sobre la ronda 1. Lo general a `DESIGN.md`, `fleet.md` y `DECISIONS.md`.

### Indicador de plantilla: un solo ícono (reemplaza el doble ícono de la ronda 1, punto 9)
1. **Sin doble ícono y sin fondo.** Un flow lleva su ícono de flow; **una plantilla (o una
   instancia de plantilla) lleva solo `PuzzlePiece` outline en royal 5**, en lugar del de
   flow. Regla general, en todas las piezas (canvas, panel, select, listado, modal y la
   estrella). Motivo: el doble ícono era entendible en la empresa, que tenía demasiados
   tipos de ícono, pero para alguien que mira la pieza se ve recargado.
2. **El popover sigue sin un tipo "Plantilla"**: se añade un **Flujo**, y en el select se
   elige qué flujo es; las opciones que son plantillas llevan el ícono de puzzle. Así se
   respeta la decisión del caso: una plantilla no es una entidad nueva, es un flujo que se
   puede compartir. Al elegir "OTP por SMS", el nodo y la cabecera del panel pasan al ícono
   de puzzle.

### Nombres
3. **"Flow" se traduce como "Flujo" en español** en toda la interfaz de Fleet (popover,
   panel, lista de tipos del modal de Crear componente). En inglés sigue "Flow".
4. **El componente se llama "OTP por SMS" en todas partes**: título del subflujo en el canvas
   (aquí y en `c1-flujo-en-fleet-ui`), cabecera del panel y select. ("SMS OTP" en inglés.)

### Panel
5. **Nodo recién creado:** la cabecera muestra solo el ícono del tipo, el id `node_07` y la
   X. Sin "Sin seleccionar" ni título.
6. **Con el flujo elegido:** título "OTP por SMS" en **14 px** (heading.sm, antes 16) y el id
   debajo, **2 px más pegado** que ahora.
7. **El rótulo del select dice "Elige un componente"** ("Choose a component"), igual para
   cualquier tipo de nodo.
8. **"Alertas" con el mismo tamaño que ese rótulo** (label, 13/18, 600), no como título de
   sección.
