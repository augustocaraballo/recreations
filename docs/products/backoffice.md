# Producto: Backoffice (caso 3)

Etiquetas:
- **[HECHO]**: lo recuerda Augusto del producto real.
- **[RECREACIÓN]**: se decidió así para la pieza, aunque el producto no fuera así.
- **Sin etiqueta**: decisión de diseño de la recreación.

Lo que se describe y no aparece en ninguna pieza es contexto: **no se construye**.

## Qué es
El Backoffice es donde el ejecutivo de un banco revisa las solicitudes de financiamiento
de empresas: quién es la empresa, qué producto pide y en qué punto del proceso está. Con
el configurador, un PM arma ese Backoffice para cada cliente sin código: elige columnas,
filtros, pestañas del detalle y el estilo de las etapas. La idea que sostienen las piezas
es que la interfaz habla el vocabulario del cliente (los nombres visibles) mientras el
sistema usa sus claves.

- Cliente ficticio: **Banco Norte**, en **Chile**.
- El producto que opera el ejecutivo es el flujo completo que el banco ofrece:
  **Financiamiento para empresas**. Dentro del flujo, el solicitante elige uno o varios
  productos financieros (la columna Producto).
- Dos roles con la misma cuenta visible (avatar "AC"): el **ejecutivo** del banco y el
  **PM** (administrador). Solo el PM ve la sección Configuración. No hay ningún indicador
  visible del rol.

## 1. Shell
Orden horizontal: sidebar de la app · (en el configurador de Listado: panel izquierdo) ·
main · (en los configuradores: panel derecho).

- **Header** [HECHO]: avatar "AC", Banco Norte y la bandera de Chile a la derecha. Logo
  ficticio + "Backoffice" a la izquierda.
- **Sidebar** [HECHO]:
  - Header con "Financiamiento para empresas" y el botón de colapsar.
  - Ítems: **Solicitudes** y **Reportes**.
  - Debajo, la sección **Configuración** (solo para el PM), con **Listado**, **Detalle**,
    **Etapas y estados** y **Permisos**.
- [RECREACIÓN] En la pieza 17 (tres paneles), el sidebar está colapsado (solo íconos); en la
  14 (Etapas y estados) y la 18 (Detalle), abierto. En el producto real se expandía al hover; aquí no se
  construye porque ninguna pieza lo
  muestra.
- [RECREACIÓN] Íconos de Configuración en el sidebar (Phosphor): Rows para Listado,
  Article para Detalle, FlowArrow para Etapas y estados y LockKey para Permisos.

## 2. Listado de solicitudes (vista del ejecutivo)
Orden vertical [HECHO]: título "Solicitudes" · fila de filtros · header de la tabla con el
total · tabla.

**Filtros** [HECHO]
- Una fila de botones; cada uno abre su popover. Si no caben, hacen wrap.
- Estándar, en este orden: **N° de solicitud** · **Empresa** (busca por nombre o RUT) ·
  **Fecha de creación** (rango) · **Etapa** · **Estado**.
- Se llama **Estado**, nunca "Situación".
- No hay filtro de producto [HECHO]: hay flujos en que el solicitante no elige producto.
- **Aplicar filtros** [HECHO]:
  - Los popovers no tienen botón propio.
  - Se editan todos los filtros y se aplican juntos con un botón primario, "Aplicar
    filtros", al final de la fila.
- **Popover de fecha** [HECHO, simplificado]: rango de fechas.
  - Un solo mes (marzo de 2025) con el rango del 4 al 15 marcado: inicio y fin en sky 6, los
    días intermedios en sky 1.
  - A la izquierda, tres atajos en lista: Últimos 7 días, Últimos 30 días y Este mes.
- **Botón de filtro con valor aplicado:** "Fecha de creación: 4–15 mar".

**Header de la tabla** [HECHO]: "1.284 solicitudes" en body gray 6. El número es ficticio.

**Tabla** [HECHO]
- Scroll infinito: nada después de las filas (sin pie ni paginación).
- Se entra a una solicitud con clic en toda la fila. No hay enlace por fila.
- Al hover, el botón de tres puntos a la derecha. Abre un menú de acciones, que no se
  construye.
- Columnas: **N° de solicitud** · **Solicitante** (nombre + RUT, en dos líneas) ·
  **Producto** · **Etapa** (badge) · **Estado** (badge, con los estilos de §6).
- Producto con varios valores: el primero y un contador, "Leasing +2".

## 3. Configurador de Listado (vista del PM)
Configuración › Listado. Sidebar colapsado, panel izquierdo, la tabla como vista previa y
el panel derecho.

**Panel izquierdo** [HECHO]
- Ancho de 240 px, fondo blanco y borde derecho gray 3.
- Header: un buscador con el placeholder **"Buscar"** [HECHO], que se ve pero no funciona
  [RECREACIÓN], y dos tabs: **Filtros** y
  **Columnas**. Junto a los tabs, un botón **+**.
- Lista reordenable, como las capas de Figma. Cada ítem muestra **la clave del dato**, no
  el nombre visible.
- Columnas:
  - Cada ítem lleva su posición en gris: "#1", "#2"…
  - Sin dato: "#2 Sin seleccionar", en gris.
  - Con varios datos: "#2 applicantName, applicantDocument", cortado con puntos suspensivos.
  - Al arrastrar, las posiciones se actualizan.
  - Al hover aparece una papelera, que no se usa en las piezas.
- Clic en un ítem: se marca, su columna recibe el outline en la tabla y se abre el panel
  derecho.

**Vista previa de la tabla**
- Cabeceras con los nombres visibles y **una fila con la clave de cada dato**, no los
  datos del ejecutivo: `requestId`, `applicantName` / `applicantDocument` en Solicitante,
  `product`, `stage` y `state`. [HECHO]
- Arriba, la fila de filtros con un **+** al final. En el header de la tabla, el botón
  **"Añadir columna"**.

**Panel derecho de una columna** [HECHO]: una sola columna de secciones separadas por
divisores.
- [RECREACIÓN] Flota sobre el main, con radio y 8 px de margen con el borde de la
  interfaz, y entra deslizándose desde la derecha. No empuja el main: los filtros y
  "Añadir columna" se quedan quietos detrás.
- **Cabecera:** el título (el nombre visible de la columna) y un botón **X** en la esquina
  superior derecha. [HECHO] Cerrar el panel también quita la selección del ítem en el panel
  izquierdo y el outline de la columna en la tabla. [HECHO]
- Si el panel es más corto que su contenido, las secciones hacen scroll por dentro y la
  cabecera queda fija.
1. **Nombre visible** (input). Si está vacío, la cabecera dice "Columna".
2. **Datos:** una card por dato, reordenables con su asa, y un botón debajo para añadir
   otra.
   - Las cards se colapsan y se expanden. [HECHO] Colapsada: una fila con el asa, la clave
     y un chevron a la derecha. Expandida: la misma fila arriba y los campos debajo.
   - El asa de 6 puntos va en la esquina superior izquierda de la card: es parte de la
     card, no del campo Dato. [HECHO]
   - Campos de la card expandida:
     - **Dato**: un select con las claves del modelo.
     - **Texto si no llega el dato**: un input, por defecto "Sin datos".
     - **Diseño**: Color (Gris oscuro = gray 8, por defecto · Gris = gray 7 · Azul =
       royal 7) y Tamaño (14 px por defecto · 12 px). Sin color picker.
     - Si el dato es la etapa o el estado, la card no lleva Diseño: su estilo es el badge.
3. **Opciones de la columna:** switches de **Permitir ordenar** y **Fijar columna**. No hay
   ancho.
4. Botón destructivo **"Eliminar columna"**.

**Columna Solicitante:**
- Nombre visible "Solicitante".
- Datos `applicantName` (Gris oscuro, 14) y `applicantDocument` (Gris, 14).
- Permitir ordenar activo.

## 4. Etapas y estados (vista del PM)
- Header [HECHO]:
  - Título "Etapas y estados".
  - Un control segmentado **Configuración / Diseño**, que cambia toda la vista.
  - Un botón primario **Guardar**, que guarda la sección entera.
- Configuración: no se construye.
- **Diseño** [HECHO]:
  - Una lista a todo el ancho, hasta el panel derecho: las etapas y después los estados. Cada fila muestra solo la clave y, al final, un círculo "Aa" con su
    estilo. Las subetapas van con sangría; la etapa que las tiene lleva un chevron a la
    izquierda que las expande y colapsa.
  - Sobre cada grupo, un subtítulo: Etapas y Estados.
  - Al hacer clic en un ítem, entra el panel derecho, bajo la cabecera de la vista y al
    lado de la lista, que se angosta. Muestra la clave como título y, de arriba abajo:
    - vista previa del badge sobre un fondo gray 1, de borde a borde del panel;
    - **Jerarquía**: 4 botones, cada uno con un badge de muestra;
    - **Color**: 7 muestras cuadradas (radio 4) [RECREACIÓN]; la elegida lleva un anillo
      sky 5.
- [RECREACIÓN] No hay selección múltiple. Los estados no tienen subestados.

## 5. Detalle (vista del PM)
Configuración › Detalle. Es la misma pantalla que el ejecutivo ve en una solicitud; lo
único que cambia en Configuración es el botón **+** junto a las pestañas.

- **Cabecera de datos** [HECHO]:
  - nombre y RUT de la empresa;
  - N° de solicitud;
  - etapa (badge);
  - estado;
  - fecha de creación;
  - [RECREACIÓN] fecha de última actualización;
  - el botón de acciones (tres puntos verticales).
- **Pestañas** [HECHO]: siempre hay una activa, "Información general". A su derecha, el
  botón **+**.
- **Vista previa de "Información general":**
  - Una card con el título "Datos de la solicitud" en heading.sm.
  - Una grilla de 2 columnas con 4 pares: Razón social · RUT · Producto · Fecha de creación.
  - Los rótulos van en caption gray 7 y los valores en body gray 9, con 16 px entre filas.
- **Modal de pestañas** [HECHO]:
  - Título en heading.md y el botón **"Añadir pestaña"** arriba de la lista.
  - Cada pestaña es una card con una fila editable: asa de arrastre, input del nombre,
    select de **Tipo** (Custom / API) y una papelera al final.
  - Si el tipo es API, aparece dentro de la card un select **API** con las disponibles:
    **Riesgo** y **Firma**.
  - [RECREACIÓN] Bajo el select API, la ayuda "La pestaña muestra la vista que entrega
    esta API."
  - Abajo, los botones **Cancelar** y **Guardar**.
- Al guardar, la pestaña nueva aparece a la derecha de las existentes. La pestaña activa
  no cambia.
- Contexto que no se construye: el editor de las pestañas Custom (no debe aparecer ningún
  rastro de él).

## 6. Datos (base A2)
- Claves en camelCase, iguales en los dos idiomas.
- Valores de catálogo en snake_case. La interfaz muestra siempre el nombre visible, nunca la
  clave, salvo en el panel izquierdo y en el árbol de etapas, que muestran claves a
  propósito.
- Fechas: ISO en los datos. En la interfaz, "12 mar 2025" en español y "Mar 12, 2025" en
  inglés.

**Etapas**
| Clave | Nombre visible | Tipo | Color | Jerarquía |
| --- | --- | --- | --- | --- |
| `registro` | Registro | inicial | gris | relleno claro |
| `otp` | OTP | subetapa de Registro | gris | solo texto |
| `evaluacion` | Evaluación | etapa | amarillo | relleno claro |
| `oferta` | Oferta | etapa | azul (sky) | relleno claro |
| `firma` | Firma | etapa | verde | relleno claro |

**Estados**
| Clave | Nombre visible | Color | Jerarquía |
| --- | --- | --- | --- |
| `activa` | Activa | azul (sky) | relleno claro |
| `en_espera` | Esperando al cliente | amarillo | relleno claro |
| `rechazada` | Rechazada | rojo | relleno claro |
| `finalizada` | Finalizada | verde | relleno claro |

[RECREACIÓN] Los estilos de los estados, y las jerarquías de las etapas: todas en relleno
claro salvo OTP (gris, solo texto).

**Productos:**
- `tarjeta_credito`: Tarjeta de crédito
- `credito_hipotecario`: Crédito hipotecario
- `leasing`: Leasing
- `capital_trabajo`: Capital de trabajo

**Claves de la solicitud:**
- `requestId`
- `applicantName`
- `applicantDocument`
- `product` (lista)
- `createdAt`
- `updatedAt` [RECREACIÓN]: solo `a41f-90c2`, la solicitud del detalle, con
  `2025-03-14 11:26:52`. Se muestra en la cabecera de datos como "Última actualización".
- `stage`
- `state`

**Las 8 solicitudes** (orden: la más reciente primero)
| requestId | applicantName | applicantDocument (RUT) | product | stage | state | createdAt |
| --- | --- | --- | --- | --- | --- | --- |
| d4e7-1b5a | Tostadora Grano Alto | 76.601.228-0 | tarjeta_credito | registro | activa | 2025-03-14 16:20:11 |
| b95d-2a47 | Ferretería El Tornillo Feliz | 76.519.884-4 | capital_trabajo | otp | en_espera | 2025-03-13 10:05:48 |
| a41f-90c2 | Panadería Los Almendros | 76.482.193-9 | capital_trabajo | evaluacion | activa | 2025-03-12 09:41:07 |
| 5a0e-d73f | Taller Mecánico Piñón | 77.124.468-8 | credito_hipotecario, leasing | evaluacion | en_espera | 2025-03-11 12:47:30 |
| 7c03-e1b8 | Transportes Cóndor Azul | 76.377.602-6 | leasing, tarjeta_credito, capital_trabajo | oferta | activa | 2025-03-10 08:15:59 |
| 3fa6-c904 | Imprenta Tinta Viva | 76.458.771-5 | tarjeta_credito | evaluacion | rechazada | 2025-03-07 15:32:04 |
| 91bc-48e2 | Vivero Hoja Verde | 77.335.904-0 | leasing, capital_trabajo | firma | activa | 2025-03-06 11:09:42 |
| e218-6fd0 | Lavandería Burbuja Clara | 76.266.315-5 | credito_hipotecario | firma | finalizada | 2025-03-04 09:58:23 |
