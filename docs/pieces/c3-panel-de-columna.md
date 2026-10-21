# c3-panel-de-columna · Pieza 16

**Caso 3** · Imagen fija (PNG) · Producto: `products/backoffice.md` §3 (panel derecho y columna Solicitante)

## Qué tiene que probar
Caption: "Recreación del panel de una columna. El PM elige qué datos lleva, en qué orden y cómo se ven."
Que una columna no es un dato: es un contenedor de datos con su propio orden y su propia presentación.

## Frame
1040 × 728 a 1x. Solo el panel derecho, sin el resto de la pantalla, **de cerca**: el panel se renderiza a su ancho real (320 px) y se escala ×1,95 dentro de la hoja. El escalado y el alto son provisionales: se ajustan en la primera revisión.

## Contenido
El panel de la columna **Solicitante**, de arriba abajo:
1. Título del panel (heading.md): "Solicitante".
2. **Nombre visible**: "Solicitante".
3. **Datos**: dos cards en orden, cada una con su asa de arrastre:
   - `applicantName` · Texto si no llega el dato: "Sin datos" · Color: Gris oscuro · Tamaño: 14.
   - `applicantDocument` · "Sin datos" · Color: Gris · Tamaño: 14.
   - Debajo, el botón "Añadir dato".
4. **Opciones de la columna**: Permitir ordenar (activo), Fijar columna (inactivo).
5. "Eliminar columna" (destructivo).

Secciones separadas por divisores.

## Interacciones
Ninguna. Es el mismo componente que se abre en la pieza 17: se construye para las dos.

## No puede aparecer
Ancho de columna, color picker ni tabs dentro del panel.

## Checklist
- [ ] Mismo componente y mismos datos que el panel de la pieza 17.
- [ ] Las cards muestran claves (`applicantName`), no nombres visibles.
- [ ] En inglés: Display name, Data fields, Fallback text, No data, Style, Dark gray, Sortable, Pin column, Delete column.

## Export
`npm run capture c3-panel-de-columna` y `--lang en`.
