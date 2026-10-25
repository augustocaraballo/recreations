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
