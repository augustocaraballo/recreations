# c3-estilos-de-etapa · Pieza 14

**Caso 3** · Video (MP4, ~8 s, en bucle) · Producto: `products/backoffice.md` §1, §4 y §6

## Qué tiene que probar
Caption: "Recreación del diseño de una subetapa. Cada clic cambia la vista previa y su muestra en la lista, antes de guardar."
Que son dos clics y que el resultado se ve antes de guardar.

## Frame
1040 × 559 a 1x, frame normal con hoja centrada. Video de 1600 × 860. El alto sale de
medir el panel construido: su última sección termina a 548 px y quedan 11 px antes del
corte.
- A ×1, como la 17: mismo header de la app, tipografías y rellenos. Main sin relleno
  propio. Con el panel abierto, la lista mide 408 px (filas de 392).

## Legibilidad
A ×1, en el sitio (×0,68) el texto de 13 px se ve a ~8,8 px y el de 14 px a ~9,5 px. Se
acepta: es el mismo software que la 17 y el mensaje (el cambio de color y de forma del
badge y del círculo) se ve aunque el texto quede chico.

## Contenido
- Header de la app y sidebar **abierto**, el de la 15, con la sección de Configuración de
  la 17 y Etapas y estados activo.
- **Cabecera de la vista** a todo el ancho del main, relleno de 12 arriba y abajo y 16 a
  los lados, y borde inferior gray 3:
  "Etapas y estados" (heading.lg, 18/24) a la izquierda; a la derecha, el control
  segmentado con **Diseño** activo y el botón primario **Guardar**.
- **Lista** a todo el ancho con 8 px a los lados, solo con claves en body (gray 8; la
  seleccionada, fondo sky 1 en toda la fila y gray 9; hover gray 1; los dos con radio 8).
  Filas con relleno 12 a la izquierda. Al final de cada fila, el círculo "Aa" (11 px, peso regular)
  con su estilo de §6:
  - subtítulo **Etapas** (label gray 7, alineado con el título de la vista);
  - `registro`, con chevron gray 5, **expandida**, y debajo, con sangría, `otp`;
  - `evaluacion`, `oferta`, `firma`;
  - el subtítulo **Estados**, sin divisor;
  - `activa`, `en_espera`, `rechazada`, `finalizada`.
- **Panel derecho**, cerrado al inicio (no existe, sin placeholder). Es el de la 17
  (320 px, radio 12, borde gray 3, shadow-lg y 8 px de margen con el borde de la
  interfaz), pero empieza 8 px bajo la cabecera de la vista y es hermano de la lista.
  Título: la clave del ítem. De arriba abajo:
  1. Vista previa, sin título, de borde a borde: el badge con el nombre visible sobre gray 1.
  2. **Jerarquía**: 4 botones en una cuadrícula de 2 × 2, cada uno con un badge de muestra
     a 13 px que dice el nombre de su jerarquía, en el color elegido. El elegido lleva el
     outline sky 5 de 2 px.
  3. **Color**: 7 muestras circulares (paso 5), en el orden sky, royal, gris, rojo,
     naranja, amarillo, verde; la elegida lleva anillo sky 5.

## Interacciones (Augusto graba con su cursor)
1. **0–1,5 s.** Quieto: nada seleccionado, sin panel, Registro expandido.
2. **~2,5 s.** Clic en `otp`: se selecciona y el panel entra (slide de derecha a izquierda
   con fundido, 250 ms, ease-out) mientras la lista se angosta a la par. OTP está en gris
   + solo texto.
3. **~4 s.** Clic en **relleno oscuro**: el badge y el círculo de `otp` se llenan de gris.
4. **~5 s.** Clic en **royal**: el badge, el círculo y los 4 badges de muestra pasan a royal.
5. **5–8 s.** Quieto ~3 s. La tecla R vuelve al estado inicial.

Cada cambio de estilo se ve en el panel y en el círculo de la fila en el mismo cuadro.
Todas las filas se pueden seleccionar, el chevron expande y colapsa, y todos los botones
del panel funcionan. Si la toma no trae el ritmo, se ajusta con `--hold-start` y `--end`.

## Se dibuja pero no funciona
Control segmentado, Guardar y la X del panel.

## No puede aparecer
Subestados, selección múltiple, conexiones entre etapas ni el modo Configuración.

## Checklist
- [ ] Estado inicial: sin selección y sin panel; Registro expandido.
- [ ] Al abrir, la lista se angosta a la par que entra el panel; con `prefers-reduced-motion`, sin animación.
- [ ] Estado final: badge y círculo de `otp` en relleno oscuro royal, con texto blanco.
- [ ] Badges en peso regular con 8 px de relleno horizontal.
- [ ] Guardar y el control segmentado juntos a la derecha de la cabecera, y el panel no los tapa.
- [ ] El fondo sky 1 de la fila seleccionada llega hasta el hueco del panel.
- [ ] El panel se ve entero; el borde del frame corta solo su margen inferior.
- [ ] R vuelve al estado inicial con los estilos de §6.
- [ ] En inglés: Stages & statuses, Setup / Style, Save, Stages · Statuses, Emphasis, Solid · Subtle · Outline · Text only, Verification.

## Export
Augusto graba en `?rec=1` (es y en) y luego corre
`npm run encode -- <grabación> c3-estilos-de-etapa [--lang en] [--hold-start s] [--end s]`.
