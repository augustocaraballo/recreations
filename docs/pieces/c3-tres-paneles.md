# c3-tres-paneles · Pieza 17

**Caso 3** · Video (MP4, ~8 s, en bucle) · Producto: `products/backoffice.md` §1, §3 y §6

## Qué tiene que probar
Caption: "Recreación de cómo se configura encima de la propia tabla, y cualquier cambio en uno de los tres paneles aparece en los otros dos."

## Frame
1040 × 672 a 1x, frame normal con hoja centrada (no la variante de componente suelto).
Video de 1600 × 1034.
- La interfaz mide 976 px de ancho. Main de 680 px, que no cambia al abrir el panel.
- El panel derecho flota 8 px bajo el header, mide 584 px y su contenido 571: no hace
  scroll, "Eliminar columna" se ve entero y el borde del frame corta el final del panel.

## Legibilidad
Se muestra a ×1, sin encuadre más cercano. En el sitio (×0,68), el ítem "#2 applicantName,
applicantDocument" (14 px) se ve a ~9,5 px y la cabecera Solicitante (13 px) a ~8,8 px.
El mensaje se lee por el movimiento: la columna cambia de lugar al soltar, y la selección,
el outline y el panel aparecen juntos. Lo que hay que leer lo cuentan el caption y la
pieza 16 (×1,5). A ×1,25 la tabla quedaría en ~166 px visibles y se perderían los tres
paneles, que son el mensaje.

## Estado inicial
- Configuración › Listado: header de la app y sidebar **colapsado** (solo íconos, Listado
  activo). Solicitudes y Reportes arriba; Configuración (Listado, Detalle, Etapas y
  estados, Permisos) separada por un divisor gray 3.
- Panel izquierdo en el tab **Columnas**, con el buscador ("Buscar") y el botón + con
  borde:
  - #1 requestId
  - #2 applicantName, applicantDocument (cortado con puntos suspensivos)
  - #3 product
  - #4 stage
  - #5 state
- Vista previa:
  - la fila de filtros (los cinco de la pieza 15, sin valor y sin "Aplicar") con su + al
    final, en una sola línea y recortada por el main;
  - una fila sobre la tabla con "Añadir columna", alineado a la derecha del main;
  - la tabla con **una fila de claves**: `requestId`, `applicantName` / `applicantDocument`,
    `product`, `stage`, `state`. La última columna absorbe el ancho sobrante.
- Panel derecho cerrado.

## Interacciones (Augusto graba con su cursor)
1. **1,5 s.** Todo quieto.
2. **~2,5 s.** Arrastra "#4 stage" a la posición 3, **en el panel izquierdo** (dnd-kit,
   solo en vertical; el arrastre empieza tras 4 px, así el clic sigue marcando). Al soltar:
   - los números se actualizan;
   - la columna Etapa cambia de lugar en la tabla en el mismo cuadro.
   - La cabecera de la tabla **no** se arrastra: en el producto real no se podía. [RECREACIÓN]
3. **~0,5 s.** Clic en "#2 applicantName, applicantDocument". A la vez:
   - el ítem se marca;
   - la columna Solicitante recibe el outline sky 5;
   - el panel derecho entra flotando desde la derecha (250 ms, ease-out, leve fundido) con
     las dos cards **colapsadas**. El main no se mueve.
4. **~3 s.** Quieto con el panel abierto. La tecla R vuelve al estado inicial.

Si la toma no trae el ritmo, se ajusta con `--hold-start` y `--end`.

## Panel derecho
- Es el `ColumnPanel` de la pieza 16, con las dos cards colapsadas.
- Flota sobre el main [RECREACIÓN]: 8 px de margen con el borde de la interfaz, radio 12,
  borde gray 3 y shadow-lg. Tapa "Añadir columna" y el final de la tabla, que se quedan
  quietos detrás.
- La **X** se ve pero no funciona: el storyboard no la usa. (En el producto, cerrarlo
  también quita la selección y el outline, §3.)

## Se dibuja pero no funciona
Buscador, tab Filtros, botones + y "Añadir columna", papelera, X y campos del panel derecho.

## No puede aparecer
Ancho de columna, sidebar expandiéndose al hover y cualquier arrastre desde la tabla.

## Checklist
- [ ] Al soltar, la lista y la tabla cambian en el mismo cuadro.
- [ ] El outline rodea la cabecera y las celdas de Solicitante.
- [ ] El panel derecho abre con las dos cards colapsadas y "Eliminar columna" se ve entero.
- [ ] Abrir el panel no mueve los filtros, "Añadir columna" ni la tabla.
- [ ] El outline de Solicitante queda entero delante del panel.
- [ ] Con `prefers-reduced-motion`, el panel aparece sin animación.
- [ ] R restaura el orden y cierra el panel.
- [ ] Funciona igual en `?lang=en` (las claves no cambian; las cabeceras sí).

## Export
Augusto graba en `?rec=1` (es y en) y luego corre
`npm run encode -- <grabación> c3-tres-paneles [--lang en] [--hold-start s] [--end s]`.
