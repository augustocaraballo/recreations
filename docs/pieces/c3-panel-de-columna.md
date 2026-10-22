# c3-panel-de-columna · Pieza 16

**Caso 3** · Video (MP4, ~6 s, en bucle) · Producto: `products/backoffice.md` §3 (panel derecho y columna Solicitante)

## Qué tiene que probar
Caption: "Recreación del panel de la columna Solicitante. Cada dato es una card que se expande para elegir su clave, qué mostrar si el dato falta y su color y tamaño."
Que una columna no es un dato: es un contenedor de datos con su propio orden y su propia presentación.

## Frame
1040 × 728 a 1x, variante **componente suelto** (`DESIGN.md` › Escenario): sin hoja blanca.
El panel ocupa su lugar a ×1,5 (CSS `zoom`; 320 px de ancho real):
- centrado sobre el campo azul, con el margen superior de 32 px y radio 16 solo arriba;
- cortado por el borde inferior del frame, sin borde izquierdo ni sombra;
- alto fijo (696 px en el frame, 464 a 1x): las secciones hacen scroll por dentro y la
  cabecera (título y X) queda fija.

## Contenido
El panel de la columna **Solicitante**, de arriba abajo:
1. Cabecera fija: título (heading.md) "Solicitante" y el botón X, que solo se ve.
2. **Nombre visible**: "Solicitante".
3. **Datos**: dos cards, las dos **colapsadas** al empezar: una fila con el asa, la clave y
   el chevron.
   - `applicantName`, expandida: Dato `applicantName` · Texto si no llega el dato "Sin
     datos" · Diseño: Color Gris oscuro, Tamaño 14 px.
   - `applicantDocument`, expandida: Dato `applicantDocument` · "Sin datos" · Color Gris,
     Tamaño 14 px.
   - Debajo, el botón "Añadir dato".
4. **Opciones de la columna**: Permitir ordenar (activo), Fijar columna (inactivo).
5. "Eliminar columna" (destructivo).

Secciones separadas por divisores.

## Storyboard (Augusto graba con su cursor en `?rec=1`)
1. **1 s.** Quieto, con el scroll arriba del todo.
2. **Scroll corto** dentro del panel.
3. **Clic en `applicantDocument`:** la card se expande (transición de altura de 200 ms).
4. **1,5 s.** Pausa. El último cuadro es el póster.

La tecla R colapsa las cards y devuelve el scroll arriba.

## Interacciones
- Expandir y colapsar una card, con clic en su cabecera o en el chevron. Es la única.
- La cabecera de la card no cambia al expandir: asa, clave y chevron hacia arriba.
- El scroll del panel es el nativo.
- La X, los selects, los inputs y los switches se dibujan y no hacen nada.
- Es el mismo componente que se abre en la pieza 17.

## No puede aparecer
Ancho de columna, color picker, tabs dentro del panel ni la tabla.

## Checklist
- [ ] Mismo componente y mismos datos que el panel de la pieza 17.
- [ ] Las cards muestran claves (`applicantName`), no nombres visibles.
- [ ] Primer fotograma: las dos cards colapsadas y el scroll arriba.
- [ ] La cabecera del panel no se mueve con el scroll; el panel toca el borde inferior.
- [ ] En inglés: Display name, Data fields, Fallback text, No data, Style, Dark gray, Sortable, Pin column, Delete column.

## Export
Augusto graba en `?rec=1` (es y en) y luego corre `npm run encode -- <grabación> c3-panel-de-columna [--lang en]`.
Salida: 1600 × 1120. La toma en es se ajustó sin regrabar con `--hold-start 1 --end 3.6` (1 s quieto al inicio
y 2 s de pausa tras la expansión, que termina en 1,6 s).
