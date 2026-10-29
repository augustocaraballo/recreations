# c1-dos-versiones-plantilla

**Caso 1** · PNG · Producto: `products/app-banco.md` (pantallas en Norte y en Cardinal).
Sección del caso: "Los límites".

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

## Composición
Frame normal de 1040 px, hoja blanca. **No es una pantalla de Fleet**: es una comparación de
pantallas, sin shell, como una lámina.
- Cuadrícula de **2 filas × 3 columnas**:
  - Columnas: **Registro** · **Evaluación** · **Elegir qué contratar**. Encabezados en label
    gray 7.
  - Filas: arriba **Banco Cardinal · Terminales para comercios**, abajo **Banco Norte ·
    Cuenta corriente para empresas**, en heading.sm gray 9 a la izquierda de cada fila (o
    encima, lo que deje más ancho a las pantallas).
  - Celdas: las pantallas de `src/bank/` con `Scaled`, borde gray 3, radio 8.
    - Cardinal: `ScreenRegister` · `ScreenEvaluation` · **`ScreenTerminals`** (nueva).
    - Norte: `ScreenRegister` · `ScreenEvaluation` · `ScreenOffer`.
- **La tercera columna más ancha** (propuesta: 1,5 veces las otras), para que se note que
  ahí está la diferencia y se alcance a ver la forma de cada pantalla. Las dos primeras
  columnas se ven gemelas, cada una con su marca.
- Sin flechas ni marcas extra: la diferencia la cuenta la forma de las pantallas.
- Alto por medir. Propuesta de partida: 676 (el mismo de las otras piezas del caso 1).

## Lo nuevo de la app de terminales (solo Cardinal, trato de usted)
### Panel de marca
Mismo layout. Textos propios de la app:
- Título: "Terminales para comercios".
- "Contrátelos 100 % en línea en pocos minutos."
- Pasos: 1. Tenga a mano su cédula de identidad, la clave SII de su empresa y su celular. ·
  2. La evaluación toma menos de un minuto. Su clave SII solo se usa para esta consulta. ·
  3. Elija cuántos terminales necesita. El arriendo se cobra cada mes. · 4. Firmará en línea
  con su cédula de identidad y una foto desde su celular.
- `ScreenRegister` y `ScreenEvaluation` de esta app son las mismas de Cardinal; solo cambia
  el panel. El stepper, igual (Registro · Evaluación · Oferta · Firma).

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
| Registro · Evaluación · Elegir qué contratar (encabezados) | Sign-up · Review · Choosing what to buy |
| Banco Cardinal · Terminales para comercios | Banco Cardinal · Card terminals for merchants |
| Banco Norte · Cuenta corriente para empresas | Banco Norte · Business checking account |
| Terminales para comercios (panel) | Card terminals for merchants |
| Contrátelos 100 % en línea en pocos minutos. | Get them 100% online in just a few minutes. |
| Elija cuántos terminales necesita. El arriendo se cobra cada mes. | Choose how many terminals you need. Rent is billed monthly. |
| Elija sus terminales | Please choose your terminals |
| Su empresa fue aprobada. Elija cuántos terminales necesita; el arriendo se cobra cada mes. | Your business is approved. Choose how many terminals you need; rent is billed monthly. |
| Terminal móvil · Se conecta a su celular por Bluetooth. | Mobile terminal · Connects to your phone via Bluetooth. |
| Terminal inalámbrico · Con chip propio e impresora de comprobantes. | Wireless terminal · Built-in SIM and receipt printer. |
| Smart POS · Pantalla táctil; también emite boletas. | Smart POS · Touchscreen; also issues tax receipts. |
| UF 0,25 / mes | UF 0.25 / month |
| Total mensual | Monthly total |
| Comisión desde 0,8 % por venta. | Fees from 0.8% per sale. |

Los pasos 1, 2 y 4 del panel en inglés son los de Cardinal en `app-banco.md`.

## Checklist
- [ ] Las dos primeras columnas se ven gemelas (misma estructura, cada una con su marca).
- [ ] La tercera columna es más ancha y sus dos pantallas se ven claramente distintas.
- [ ] `ScreenTerminals` en Cardinal, con usted, el total y la comisión.
- [ ] El panel de la app de terminales dice "Terminales para comercios".
- [ ] `npm run check` pasa; `npm run shot` y `npm run capture` en es y en.
