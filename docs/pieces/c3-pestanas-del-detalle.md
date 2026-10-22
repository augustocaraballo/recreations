# c3-pestanas-del-detalle · Pieza 18

**Caso 3** · Video (MP4, ~7,5 s, en bucle) · Producto: `products/backoffice.md` §1, §5 y §6

## Qué tiene que probar
Caption: "Recreación de cómo se crean las pestañas del detalle desde un modal. El contenido de cada una se conecta a una fuente o tiene una maqueta propia."

## Frame
1040 × 676 a 1x (alto provisional).

## Estado inicial
- Configuración › Detalle: header de la app y sidebar **colapsado** (Detalle activo).
- Cabecera de datos de la solicitud `a41f-90c2`:
  - Panadería Los Almendros, RUT 76.482.193-9;
  - badge Evaluación (relleno claro amarillo, el de la pieza 14);
  - Activa;
  - 12 mar 2025;
  - botón de tres puntos.
- Pestañas: solo "Información general", activa. A su derecha, el botón +.
- Contenido: la vista previa de "Información general" (card "Datos de la solicitud").

## Interacciones (Augusto graba con su cursor)
1. **1,5 s.** Todo quieto.
2. **1 s.** Clic en +. El modal **Pestañas** se abre sin demora, con una fila: Información general (tipo Custom).
3. **3,5 s.** Clic en "Añadir pestaña": aparece una fila nueva.
   - Escribe "Riesgo".
   - En Tipo elige **API** (se ven Custom y API).
   - Aparece el select **API**; elige **Riesgo** (opciones: Riesgo, Firma).
4. **1 s.** Clic en Guardar. El modal se cierra.
   - La pestaña "Riesgo" aparece a la derecha de "Información general".
   - Información general **sigue activa** y su contenido no cambia.
5. **1 s.** Reposo. La tecla R vuelve al estado inicial.

## Se dibuja pero no funciona
Asas de arrastre, papeleras, el botón de tres puntos, Cancelar y el clic en la pestaña Riesgo.

## No puede aparecer
- La pestaña nueva seleccionándose sola: el lector creería que configurar es navegar.
- Cualquier rastro de un editor visual de HTML.
- Campos después del select de API (keys, URLs).

## Checklist
- [ ] El modal abre y cierra con la animación estándar, sin retrasos.
- [ ] Tras guardar, la pestaña activa sigue siendo Información general.
- [ ] R restaura una sola pestaña y cierra el modal.
- [ ] En inglés: Overview, Tabs, Add tab, Name, Type, API, Risk, Signing, Save, Application details, Legal name.

## Export
Augusto graba en `?rec=1` (es y en) y luego corre `npm run encode -- <grabación> c3-pestanas-del-detalle [--lang en]`.
