# c1-dos-versiones-plantilla

**Caso 1** · SVG (desde Figma) · Producto: `products/app-banco.md` (pantallas en Norte y
en Cardinal). Sección del caso: "Los límites".

**Lo publicado (9 nov 2026):** Augusto corrigió la lámina en Figma (ajustes menores de
texto: una cifra mal ubicada) y la exporta desde allá como **SVG de 768 × 450** (viewBox),
en es y en: texto en contornos, sin imágenes, campo #2A5263. Los archivos son
`exports/<lang>/c1-dos-versiones-plantilla.svg` y reemplazan a los PNG de 1600 × 1077. La
composición de abajo describe la versión en código, que sirvió de base.

## Qué tiene que probar
Caption (ya escrito): "Recreación de la misma plantilla en dos bancos. Los dos primeros
pasos sirvieron igual, y el de elegir qué contratar terminó en dos versiones que no se
parecían."

Lo que cuenta el texto del caso: registrarse y ser evaluado es igual en cualquier banco,
pero elegir qué contratar no. La plantilla de ese paso se hizo para un banco que vendía
**terminales de punto de venta** (eliges varios y el precio se recalcula); en un banco de
**cuenta corriente**, ese paso es leer una oferta y aceptarla. Terminaron siendo dos
versiones que casi no se parecían.

## Decisión de historia (Augusto, 26 oct 2026)
Se comparan **dos apps distintas** que usan las mismas plantillas, no la misma app en dos
bancos (eso contradiría la pieza estrella, donde Norte y Cardinal tienen la misma cuenta
corriente):
- **Banco Cardinal · Terminales para comercios**: la app para la que se hizo la plantilla
  de elegir qué contratar.
- **Banco Norte · Cuenta corriente para empresas**: la de siempre.

## Composición (29 oct 2026: solo el paso 3, rediseño de Augusto en Figma)
Frame de 1040 × **700**, **sin hoja** (variante `field` de `DESIGN.md`): una lámina de
comparación directo sobre el campo azul, sin shell. Solo el paso de elegir qué contratar: la
marca tapaba la comparación con los tres pasos, y el reúso de los dos primeros ya lo muestra
la pieza estrella (ver `DECISIONS.md`).
- **Dos recortes lado a lado,** con el relleno del campo de 32 px y 48 px entre ellos: cada
  recorte mide **464** de ancho. Izquierda `ScreenTerminals` (Banco Cardinal), derecha
  `ScreenOffer` (Banco Norte).
- **Encima de cada recorte, a 12 px**, dos líneas en Hanken Grotesk: el producto en
  semibold 16/24 blanco y el banco en regular 14/20 blanco al 75 %.
  "Terminales para comercios" / "Banco Cardinal" y "Cuenta corriente para empresas" /
  "Banco Norte". Sin encabezados de columna.
- **Recorte:** solo el bloque del formulario, sin stepper ni panel de marca, sobre fondo
  blanco con radio 20 y sin borde. El mismo en las dos: x 130–670, y 79–754 de la pantalla
  de 1280 × 800 (540 × 675). Los dos bloques miden 480 de ancho (su max-width, x 160–640):
  30 px de aire a cada lado (~26 a 1x). Arriba y abajo, 43 y 44 alrededor del bloque de
  `ScreenTerminals`, el más alto (675 es múltiplo de 135, para que el alto sea entero). El de Norte, más corto, queda centrado en vertical.
- **Escala ×116/135 (≈0,859):** cada recorte mide 464 × 580. Alto: 32 + 44 de nombres +
  12 + 580 + 32 = 700. `Scaled` recibe el recorte (`crop`).
- En el sitio: título de Cardinal ~16,4 px, de Norte ~14,0 px y nombres de las cards
  ~8,2 px (12 a 1x). Texto dentro de una pantalla recortada: excepción a los 13 px (`DESIGN.md`).
- Sin flechas ni marcas extra: la diferencia la cuenta la forma de las pantallas.

## Lo nuevo de la app de terminales (solo Cardinal, trato de usted)
Su panel de marca ("Terminales para comercios") queda fuera del recorte, así que no se
construye. Si una pieza futura lo muestra, sus textos estaban en la versión anterior de esta
spec (git).

### `ScreenTerminals` (paso 3, "Paso 3 de 4 · Oferta")
Basada en cómo se arriendan los terminales en Chile (móvil, inalámbrico y Smart POS, con
arriendo mensual en UF y comisión por venta). Precios ficticios dentro del rango real.
- "Elija sus terminales" / "Su empresa fue aprobada. Elija cuántos terminales necesita; el
  arriendo se cobra cada mes."
- Tres cards (radio de Cardinal), una debajo de otra. Cada una: ícono a la izquierda,
  nombre (label), una línea de descripción (small gray 7), el arriendo a la derecha y un
  contador − n + (botones de 32 × 32 con borde, el número en medio):
  | Terminal | Ícono | Descripción | Arriendo | Cantidad |
  | --- | --- | --- | --- | --- |
  | Terminal móvil | `DeviceMobile` | Se conecta a su celular por Bluetooth. | UF 0,25 / mes | 0 |
  | Terminal inalámbrico | `CreditCard` | Con chip propio e impresora de comprobantes. | UF 0,45 / mes | 2 |
  | Smart POS | `DeviceTablet` | Pantalla táctil; también emite boletas. | UF 0,60 / mes | 1 |
  Las cards con cantidad mayor que 0 llevan el borde en `accent`.
- Debajo, una fila de resumen: "Total mensual" a la izquierda y **"UF 1,50"** a la derecha
  (subtitle); debajo, "Comisión desde 0,8 % por venta." (small gray 7).
- Continuar, habilitado.
- Como las demás: bloque centrado, sin interacción.

## Textos
| Español | Inglés |
| --- | --- |
| Terminales para comercios (nombre del lado de Cardinal) | Card terminals for merchants |
| Cuenta corriente para empresas (nombre del lado de Norte) | Business checking account |
| Elija sus terminales | Please choose your terminals |
| Su empresa fue aprobada. Elija cuántos terminales necesita; el arriendo se cobra cada mes. | Your business is approved. Choose how many terminals you need; rent is billed monthly. |
| Terminal móvil · Se conecta a su celular por Bluetooth. | Mobile terminal · Connects to your phone via Bluetooth. |
| Terminal inalámbrico · Con chip propio e impresora de comprobantes. | Wireless terminal · Built-in SIM and receipt printer. |
| Smart POS · Pantalla táctil; también emite boletas. | Smart POS · Touchscreen; also issues tax receipts. |
| UF 0,25 / mes | UF 0.25 / month |
| Total mensual | Monthly total |
| Comisión desde 0,8 % por venta. | Fees from 0.8% per sale. |

## Checklist
- [x] Sin hoja: los dos recortes directo sobre el campo, con 32 px de relleno y 48 entre
  ellos; frame de 1040 × 700.
- [x] El form con el mismo aire a la izquierda y a la derecha (±1 px).
- [x] Cada recorte de 464 × 580, en blanco, con radio 20, sin borde, sin stepper ni panel de
  marca; el formulario de Norte, centrado en vertical.
- [x] Encima de cada uno, el producto (Hanken semibold 16 blanco) y el banco (Hanken
  regular 14, blanco al 75 %).
- [x] Las dos pantallas se ven claramente distintas: tres cards con contador contra una card
  de oferta.
- [x] `ScreenTerminals` en Cardinal, con usted, el total y la comisión; las cards con
  cantidad mayor que 0, con borde en `accent`.
- [x] `npm run check` pasa; `npm run shot` en es y en.
- [x] ~~`npm run capture` en es y en (1600 × 1077).~~ Reemplazado por el SVG de Figma
  (768 × 450), en es y en.
