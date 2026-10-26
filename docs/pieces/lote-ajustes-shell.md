# Lote de ajustes del shell y del canvas (26 oct 2026)

No es una pieza: son ajustes de componentes compartidos que piden Augusto al revisar
`c1-flujo-en-fleet-ui`. Afectan a piezas ya aprobadas del caso 3 y del caso 1. **No se
exporta ni se graba nada**: solo queda el código al día. Las re-exportaciones se hacen al
final, en la sesión de grabación.

Todo lo general va a `DESIGN.md` y `fleet.md`, con una entrada en `DECISIONS.md`.

## Canvas (caso 1)
1. **Conectores siempre blancos**: relleno blanco y borde gray 5, conectados o libres (hoy
   los conectados van rellenos de gray 6). Hover o arrastrando un cable sobre él: borde
   gray 7.
2. **Botón + del canvas con degradado** (prueba de Augusto): de sky 6 abajo a la izquierda a
   **#40E0D0** arriba a la derecha, en diagonal. Es el llamado a la acción del canvas y hoy
   compite con Guardar (mismo color). El #40E0D0 es un color de prueba fuera de los tokens:
   dejarlo como constante con nombre, no como token, hasta que Augusto lo apruebe.
   - **Hover del botón +** (pedido el 26 oct): el mismo degradado, más oscuro y sutil. El
     inicio (abajo a la izquierda) se corre de sky 6 hacia royal: **#2F6BC4** (mitad entre
     sky 6 y royal 6). El final (arriba a la derecha) se corre del turquesa hacia sky:
     **#2BB8CC** (mitad entre #40E0D0 y sky 5). Transición de 150 ms. Los dos colores, como
     constantes de prueba junto a la otra, no como tokens.
3. **Footer de Fleet con 8 px de relleno arriba y abajo** (antes 12).

## Cabecera de la vista (casos 1 y 3)
Regla general en `DESIGN.md` (Cabecera de la vista):
4. **Título en heading.md, 16/24** (antes heading.lg, 18/24).
5. **Relleno de 8 px arriba y abajo** (antes 12); 16 a los lados, igual.
6. **Botón volver** (`ArrowLeft`, secundario de 32 × 32) a la izquierda del título, en todas
   las cabeceras de vista. Afecta a `c1-flujo-en-fleet-ui` (ya lo tiene) y a
   `c3-estilos-de-etapa` ("Etapas y estados" lo gana).

## Caso 3
7. **`c3-tres-paneles`: la fila de filtros hace wrap**, como en `c3-backoffice-chile`. Hoy
   parece una fila con scroll horizontal.
8. **`c3-tres-paneles`: el título "Solicitudes"** sobre la fila de filtros, como en
   `c3-backoffice-chile` (`products/backoffice.md` §2: título · filtros · header de la tabla
   · tabla).

## Cómo revisar
- `npm run check`.
- `npm run shot` de las piezas afectadas (es): `c1-flujo-en-fleet-ui`,
  `c3-estilos-de-etapa`, `c3-tres-paneles`, `c3-backoffice-chile`,
  `c3-pestanas-del-detalle` y `c3-panel-de-columna`, para ver que solo cambió lo pedido.
- Avisar qué piezas exportadas quedaron distintas de su export (para re-exportarlas
  después). Actualizar PLAN con esa lista.
