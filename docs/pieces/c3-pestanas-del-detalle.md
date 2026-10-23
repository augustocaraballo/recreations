# c3-pestanas-del-detalle · Pieza 18

**Caso 3** · Video (MP4, ~10 s, en bucle) · Producto: `products/backoffice.md` §1, §5 y §6

## Qué tiene que probar
Caption: "Recreación del modal de pestañas. Riesgo se conecta a la API que entrega su vista, y al guardar la pestaña activa no cambia."

## Frame
1040 × 546 a 1x (video de 1600 × 840), a ×1 como la 14 y la 17. Lo fija el modal con la
fila Riesgo completa: mide 439 px, empieza 48 px bajo el borde de la hoja y quedan 27 px
antes del corte.

## Estado inicial
- Configuración › Detalle: header de la app y sidebar **abierto** (Detalle activo), como en
  la 14 y la 15. Sin título de vista: el sidebar ya marca Detalle.
- Cabecera de datos de la solicitud `a41f-90c2`:
  - a la izquierda, un botón volver (secundario, flecha a la izquierda);
  - Panadería Los Almendros en heading.lg y, debajo, el RUT 76.482.193-9 en body gray 7;
  - pares rótulo/valor (rótulo en caption gray 7): N° de solicitud a41f-90c2 · Etapa
    [Evaluación, amarillo relleno claro] · Estado [Activa, sky relleno claro] · Fecha de
    creación 12 mar 2025 · Última actualización 14 mar 2025;
  - botón de acciones (tres puntos verticales) a la derecha (secundario, 32 × 32).
- Pestañas: solo "Información general", activa. A su derecha, el botón +.
- Contenido: la vista previa de "Información general" (card "Datos de la solicitud").

## Interacciones (Augusto graba con su cursor)
1. **1,5 s.** Todo quieto.
2. **1 s.** Clic en +. El modal **Pestañas** (560 px) se abre sin demora, con fundido y
   escala leve, con una card: Información general (tipo Custom).
3. **3,5 s.** Clic en "Añadir pestaña": aparece una card nueva, Custom, con el foco en el
   nombre (sin placeholder).
   - Escribe "Riesgo".
   - En Tipo elige **API** (se ven Custom y API).
   - Dentro de la card aparece el bloque **API** (gray 1): el select con "Sin
     seleccionar" y la ayuda "La pestaña muestra la vista que entrega esta API."; elige
     **Riesgo** (opciones: Riesgo, Firma).
4. **1 s.** Clic en Guardar. El modal se cierra.
   - La pestaña "Riesgo" aparece a la derecha de "Información general".
   - Información general **sigue activa** y su contenido no cambia.
5. **~3 s.** Quieto con Riesgo visible. La tecla R vuelve al estado inicial.

## Se dibuja pero no funciona
Asas de arrastre, papeleras, el botón volver, el de acciones, la X del modal, Cancelar y el
clic en la pestaña Riesgo.

## No puede aparecer
- La pestaña nueva seleccionándose sola: el lector creería que configurar es navegar.
- Cualquier rastro de un editor visual de HTML.
- Campos después del select de API (keys, URLs).

## Checklist
- [ ] El modal abre y cierra con la animación estándar, sin retrasos.
- [ ] Tras guardar, la pestaña activa sigue siendo Información general.
- [ ] R restaura una sola pestaña y cierra el modal.
- [ ] En inglés: Overview, Tabs, Add tab, Name, Type, API, Risk, Signing, Save, Application details, Legal name, Last updated.

## Export
Augusto graba en `?rec=1` (es y en) y luego corre `npm run encode -- <grabación> c3-pestanas-del-detalle [--lang en]`.
