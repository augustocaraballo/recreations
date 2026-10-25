# c1-flujo-en-fleet-ui

**Caso 1** · PNG · Producto: `products/fleet.md` §1, §2, §3 y §4; `products/app-banco.md`
(las pantallas, ya construidas en `src/bank/`)

## Qué tiene que probar
Caption (ya escrito): "Recreación de una aplicación en Fleet UI. Cada nodo es una pantalla y
las conexiones son lo que hace el usuario para pasar de una pantalla a otra."

Que una app en Fleet es un canvas: la topología, los cables y la bifurcación de la
Decisión. El contenido de las pantallas no tiene que leerse. Es la primera vez que el
lector ve Fleet: todavía no sabe qué es una plantilla, y así debe ser.

## Frame
- **Excepción panorámica de `DESIGN.md`: 1280 px a 1x**, la primera pieza que la usa. Su
  mensaje es la estructura, no el texto. Se exporta a 1600 (`deviceScaleFactor`
  1600/1280).
- Hoja centrada, como siempre. **El footer tiene que verse completo**: el alto del frame
  se mide para que la hoja se corte por debajo del footer, no encima.
- Alto por medir con el canvas construido. Propuesta de partida: 720 px.

## Legibilidad
- Header, sidebar, cabecera de la vista y footer: las reglas de siempre (13 px mínimo).
- **El canvas se muestra alejado**, como en Fleet cuando haces zoom out para ver la app
  entera: todo su contenido (miniaturas, títulos de nodo, etiquetas de los cables) va a la
  misma escala reducida. Ese texto queda exento del mínimo de 13 px, como lo decorativo:
  lo que se lee es la forma. Se elige la escala mayor que deje ver el flow entero.

## Contenido
- **Header de la app** de Fleet (`fleet.md` §1.1).
- **Sidebar colapsado** (56 px, solo íconos), como en `c3-tres-paneles`: la bandera de la
  cuenta, el ícono del espacio UI en royal y los íconos del menú, con **Componentes**
  activo.
- **Cabecera de la vista**: volver, "Cuenta corriente para empresas" y el control
  segmentado con **Diseño** activo.
- **Canvas** (`fleet.md` §3) con el flow de §4, sin nada seleccionado:
  - La línea principal de izquierda a derecha: Entrada → `ScreenRegister` → subflujo OTP
    (`ScreenOtp` y `ModalOtpError` dentro) → `ScreenEvaluation` → Decisión → `approved` →
    `ScreenOffer` → `ScreenDocuments` → Acción `ElectronicSignature` →
    `ScreenConfirmation` → Salida.
  - La rama `rejected` sale de la Decisión hacia abajo: `ModalEvaluationError`, y de ahí un
    cable a la misma Salida.
  - Dentro del subflujo OTP, `ScreenOtp` y `ModalOtpError` conectados; la salida de error
    termina ahí, sin cable afuera.
  - Las miniaturas son las pantallas de `src/bank/` a escala, en Banco Norte, con
    `Scaled`. Todas del mismo tamaño.
  - Cada cable sale del conector de salida de un nodo y entra al de entrada del siguiente.
    Las dos etiquetas de condición, en el medio de los cables de la Decisión.
- **Botón +** abajo a la derecha y **botón del navegador de nodos** arriba a la izquierda
  (cerrado), flotando sobre el canvas.
- **Footer** completo (`fleet.md` §1.4).
- Íconos que falten: elegirlos en Phosphor con el mismo criterio de `fleet.md` §2.

## No se construye
Popover de añadir, panel de propiedades, selección, hover, arrastre de nodos o de cables,
zoom, pan, el navegador de nodos abierto, la pestaña Configuración y la versión móvil de
las pantallas.

## Checklist
- [ ] Se ve la app entera en el canvas, con la bifurcación clara.
- [ ] Ningún nodo tiene un aspecto distinto por venir de otro equipo (el subflujo OTP solo
      es un contenedor royal).
- [ ] Conectores mitad dentro y mitad fuera del nodo; Entrada solo con salida y Salida solo
      con entrada.
- [ ] Cables curvos que nacen y terminan en los conectores, sin cruzar nodos.
- [ ] Footer completo, sin cortar.
- [ ] Sin texto de interfaz bajo 13 px fuera del canvas.
- [ ] `npm run check` pasa; `npm run shot` en es y en.

## Ronda 1 de correcciones (Augusto, 25 oct 2026)
Manda sobre lo de arriba.

### La pieza pasa a ser video (MP4)
Motivo: en el sitio el PNG panorámico se ve a ×0,23 (1280 → 704 y escala 0,418): las
miniaturas quedan de ~55 px y no se entiende que son pantallas.
- **Frame normal de 1040 px** (se deja la excepción panorámica; el soporte de `width` en
  Frame y capture.ts se queda, no estorba). Alto: el que pida el canvas, ~30–40 % más que
  el actual, medido con el canvas construido.
- **Escala fija del canvas**: la mayor que deje ver de Entrada a la Decisión en el ancho del
  canvas (unos 0,7–0,8). Ya no se calcula para que entre el flow entero.
- **Única interacción: arrastrar el canvas en horizontal (pan)** con el cursor de Augusto,
  como en Fleet. Solo horizontal, con tope en los dos extremos: no se puede pasar de la
  Entrada a la izquierda ni de la Salida a la derecha.
- Estado inicial: la mitad izquierda (Entrada, `ScreenRegister`, el subflujo OTP,
  `ScreenEvaluation` y la Decisión). Estado final: la mitad derecha (la Decisión con sus dos
  ramas, Oferta, Documentos, la Acción, Confirmación, el modal de rechazo y la Salida). La
  Decisión se ve en los dos. La tecla R vuelve al inicio.
- El botón del navegador, el + y el footer quedan fijos mientras se arrastra.
- El cursor sobre el canvas: `grab`, y `grabbing` mientras se arrastra.
- Ritmo de siempre: 1,5 s quieto, el arrastre (~2 s), ~3 s quieto.
- Los cables siguen con el grosor compensado (1,5 / s).

### Otros ajustes
- **Título del flow con su ícono de tipo**: `FlowArrow` a la izquierda de "Cuenta corriente
  para empresas", en gray 7, 20 px. Regla para todas las piezas: un componente con nombre
  lleva su ícono de tipo; si es una instancia de plantilla, el ícono con su indicador
  (se define en `c1-modal-instanciar`).
- **Test bench con el ícono `Play`** (en vez de Flask).
- **El select de ambiente abre hacia arriba** (está en el footer, abajo de todo). No se ve en
  ninguna toma, pero el footer se reusa en los videos que siguen.

### Cuenta y espacio en el sidebar (Augusto, 25 oct)
La cuenta y el espacio son dos niveles de lo mismo (si cambias de cuenta, cambia el
espacio), y hoy se ven como dos cosas sueltas.
- **Los dos van juntos en una sola caja**: fondo royal 1, radio 8, que se separa del gray 2
  del sidebar. Colapsado: la caja centrada, con los dos íconos uno encima del otro (botones
  de 32 × 32). Abierto (contexto, ninguna pieza lo muestra): una fila por nivel, ícono +
  nombre + chevron, con un divisor royal 2 entre las dos.
- **Cuenta: sin bandera.** Ícono `Buildings` en gray 7 (la cuenta es el cliente, el banco).
  La bandera de Chile se queda solo en el header de la app.
- **Espacio UI: ícono `PencilRuler` en royal 5**, para que se lea como la parte de front y
  diseño (no la de lógica). Reemplaza `Layout`. Logic, si algún día aparece, `Function` en
  aguamarina.
- Pasa a `fleet.md` §1.2.

## Ronda 2 de correcciones (Augusto, 25 oct 2026)
Manda sobre la ronda 1.

### Frame, escala y arrastre
- **Frame de 1040 × 676**, el mismo alto que `c3-backoffice-chile` (export 1600 × 1040).
- **Más zoom**: estado inicial con la Entrada cerca del borde izquierdo y el borde derecho
  del canvas cortando `ModalOtpError` por la mitad. La escala sale de ahí; el resto del
  flow queda fuera y se descubre arrastrando.
- **Arrastre libre en los dos ejes**, como en Fleet (no solo horizontal). Tope: el flow no
  puede salir del todo de la vista; se permite un margen de canvas vacío alrededor del
  flow (propuesta: 160 px de pantalla), en los cuatro lados.
- Con este zoom, un solo arrastre no alcanza para llegar a la Salida: la toma puede llevar
  dos o tres arrastres seguidos. Estado final: la Salida y el modal de rechazo a la vista.

### Nodos
- **Ícono `FlowArrow` del título del flow en royal 5** (no gray 7). Solo en la cabecera
  de la vista.
- **Ícono de la Decisión apuntando a la derecha**: `ArrowsSplit` girado 90° en sentido
  antihorario (el tallo a la izquierda, las dos ramas hacia la derecha), en la dirección del
  flow.
- **Decisión y Acción tienen que sentirse del mismo tamaño.** Hoy el cuadrado de la Acción
  pesa más (el rombo tiene menos masa visual). Mismo tamaño de ícono en los dos (verificar)
  y el cuadrado más chico que la caja del rombo: propuesta, lado del cuadrado ≈ 0,75 de la
  diagonal del rombo. Ajustar a ojo en la captura.
- **La Decisión lleva nombre (su id) arriba, centrado**, como `ElectronicSignature` en la
  Acción: **`EvaluationDecision`**. No se traduce.

### Cable de `ModalEvaluationError` a la Salida
Hoy se ve como una escuadra (recto y una subida casi vertical). Tiene que ser una curva
suave, sin cruzar nodos.
- Propuesta: **la Salida baja y se coloca entre las dos filas**, a la derecha de
  `ScreenConfirmation`, con más aire. Así los dos cables que llegan a ella (de
  `ScreenConfirmation` y de `ModalEvaluationError`) son curvas en S suaves y parejas.
- Si así algún cable cruza un nodo, separar más la Salida a la derecha antes que volver a
  la escuadra.

### Sidebar
- **Caja de cuenta y espacio: royal 1 con borde royal 3 de 1 px** (radio 8). Royal 1 solo no
  se distinguía del gray 2.

## Ronda 3 de correcciones (Augusto, 25 oct 2026)
Manda sobre la ronda 2.
- **Zoom un 10 % menor** (escala ~0,94 en vez de 1,047), con el frame de 1040 × 676 igual
  (mismo alto que `c3-backoffice-chile`). Motivo: en el estado inicial el recuadro del
  subflujo OTP toca los bordes de arriba y de abajo del canvas. Regla: **al menos 32 px de
  canvas libre** entre el flow y los bordes de arriba y de abajo en el estado inicial, con
  el flow centrado en vertical. La Entrada sigue a 24 px del borde izquierdo; el borde
  derecho ya no tiene que cortar `ModalOtpError` justo por la mitad.
- **Estado final: opción a.** La Salida, `ScreenConfirmation` y el cable del rechazo
  llegando a la Salida, sin el modal entero: la rama ya se vio en el arrastre del medio.
- **Ícono de la cuenta (`Buildings`) en royal 5**, igual que el del espacio.
- **Ícono de la Decisión: las puntas de flecha tienen que apuntar a la derecha.** Hoy el
  tallo está a la derecha y las flechas apuntan a la izquierda (al revés del flow). Tiene
  que quedar el tallo a la izquierda (donde entra el cable) y las dos ramas abriéndose
  hacia la derecha, con las puntas de flecha a la derecha. Girar 180° respecto a como está
  ahora (o -90° desde el original) y verificarlo en la captura ampliada.
