# c3-tres-paneles · Pieza 17

**Caso 3** · Video (MP4, ~9 s, en bucle) · Producto: `products/backoffice.md` §1, §3 y §6

## Qué tiene que probar
Caption: "Recreación de cómo se configura encima de la propia tabla, y cualquier cambio en uno de los tres paneles aparece en los otros dos."

## Frame
1040 × 650 a 1x (alto provisional).

## Estado inicial
- Configuración › Listado: header de la app y sidebar **colapsado** (solo íconos, Listado activo).
- Panel izquierdo en el tab **Columnas**:
  - #1 requestId
  - #2 applicantName, applicantDocument
  - #3 product
  - #4 stage
  - #5 state
- Vista previa: la fila de filtros con su + al final, "Añadir columna" en el header de la tabla y la tabla con dos filas de la base A2.
- Panel derecho cerrado.

## Interacciones (Augusto graba con su cursor)
1. **2 s.** Todo quieto.
2. **2,5 s.** Arrastra "#4 stage" a la posición 3, **en el panel izquierdo** (dnd-kit). Al soltar:
   - los números se actualizan;
   - la columna Etapa cambia de lugar en la tabla al mismo tiempo.
   - La cabecera de la tabla **no** se arrastra: en el producto real no se podía. [RECREACIÓN]
3. **3 s.** Clic en "#2 applicantName, applicantDocument". A la vez:
   - el ítem se marca;
   - la columna Solicitante recibe el outline sky 5;
   - se abre el panel derecho con el componente de la pieza 16.
   - Pausa de 1 s.
4. **1,5 s.** Reposo. La tecla R vuelve al estado inicial.

## Panel derecho
- Es el `ColumnPanel` de la pieza 16. Qué cards empiezan expandidas lo fija el storyboard
  de esta pieza.
- En el producto, cerrarlo con la **X** también quita la selección del ítem en el panel
  izquierdo y el outline de la columna en la tabla (§3). Se construye aquí solo si el
  storyboard lo usa; en la 16 la X solo se ve.

## Se dibuja pero no funciona
Buscador, tab Filtros, botones + y "Añadir columna", papelera, campos del panel derecho.

## No puede aparecer
Ancho de columna, sidebar expandiéndose al hover y cualquier arrastre desde la tabla.

## Checklist
- [ ] Al soltar, la lista y la tabla cambian en el mismo cuadro.
- [ ] El outline rodea la cabecera y las celdas de Solicitante.
- [ ] R restaura el orden y cierra el panel.
- [ ] Funciona igual en `?lang=en` (las claves no cambian; las cabeceras sí).

## Export
Augusto graba en `?rec=1` (es y en) y luego corre `npm run encode -- <grabación> c3-tres-paneles [--lang en]`.
