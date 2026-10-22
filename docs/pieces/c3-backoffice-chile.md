# c3-backoffice-chile · Pieza 15

**Caso 3** · Imagen fija (PNG) · Producto: `products/backoffice.md` §1, §2 y §6

## Qué tiene que probar
Caption: "Recreación del Backoffice de un cliente en Chile, tal como lo ve su ejecutivo. Las columnas llevan los nombres del cliente y el filtro de fecha se abre como calendario."
- Las cabeceras están en el vocabulario del cliente (Solicitante, no `applicantName`).
- El filtro de fecha, abierto, muestra que cada filtro ya sabe presentarse según su dato (un calendario).

## Frame
1040 × 676 a 1x (alto provisional: se ajusta en la primera revisión).

## Contenido
Vista del **ejecutivo**:
- Header de la app.
- Sidebar **abierto**, con Solicitudes activo y **sin la sección Configuración** (el ejecutivo no es administrador).
- Main, de arriba abajo:
  1. Título "Solicitudes".
  2. Fila de filtros: N° de solicitud · Empresa · Fecha de creación · Etapa · Estado, y "Aplicar filtros" al final. Fecha de creación con valor ("Fecha de creación: 4–15 mar").
  3. El popover de Fecha de creación **abierto**: marzo de 2025, rango del 4 al 15, y los tres atajos a la izquierda.
  4. Header de la tabla: "1.284 solicitudes".
  5. Tabla con las 5 primeras solicitudes de la base A2 y las columnas N° de solicitud · Solicitante · Producto · Etapa · Estado. La hoja corta lo que no cabe.
- Badges de Etapa con el estilo de cada etapa (§6).

## Interacciones
Ninguna. Es una imagen. El popover se monta abierto: no hace falta un clic.

## No puede aparecer
Panel lateral, outline de selección, botón de tres puntos, sección Configuración ni nada que sugiera que esto se configura aquí.

## Checklist
- [ ] Las 5 columnas en el orden de la spec, con nombres visibles, nunca claves.
- [ ] "Transportes Cóndor Azul" muestra "Leasing +2"; "Taller Mecánico Piñón", "Crédito hipotecario +1".
- [ ] El popover no tiene botón de aplicar; "Aplicar filtros" está en la fila.
- [ ] Ningún texto por debajo de 10 px en el sitio: nada menor de 13 px a 1x.
- [ ] En inglés: Applications, Applicant, Date created, Stage, Status, "Mar 4–15", "1,284 applications".

## Export
`npm run capture -- c3-backoffice-chile` y `npm run capture -- c3-backoffice-chile --lang en`.
