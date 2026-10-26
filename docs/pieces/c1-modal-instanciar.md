# c1-modal-instanciar

**Caso 1** · Video (MP4) · Producto: `products/fleet.md` §1 y §5 (plantillas y listado de
Componentes); `products/app-banco.md` §7 (Cardinal y su app de contacto, para las
miniaturas).

## Qué tiene que probar
Caption (ya escrito): "Recreación del modal para instanciar una plantilla. Cada versión
publicada trae su propia descripción."

Que reusar el trabajo de otro equipo es un acto de confianza: buscas la plantilla, ves de
qué cuenta y espacio viene, eliges la versión leyendo su descripción, y la traes entera a
tu espacio. Sección del caso: "Para usar el trabajo de otro equipo, hay que confiar en él".

## Frame
1040 × 676, frame normal. Sheet con la app de Fleet.

## Contexto de la toma
- Quien instancia es **Squad Cuentas**, en la cuenta **Banco Cardinal**: el segundo equipo,
  el que estaba parado esperando la plantilla.
- **Header de la app con el banco de la cuenta elegida**: "Banco Cardinal" y la bandera de
  Chile (regla general: el header muestra el banco de la cuenta; pasa a `fleet.md` §1.1).
- **Sidebar abierto** (232 px), para que se lean la cuenta y el equipo: la caja de cuenta y
  espacio abierta (dos filas, ícono + nombre + chevron, divisor royal 2 entre ellas, como
  dice `fleet.md` §1.2): `Buildings` "Banco Cardinal" y `PencilRuler` "Squad Cuentas". Debajo,
  el menú con **Componentes** activo.

## El listado de Componentes (lo reusa la pieza estrella)
Patrón de lista del Backoffice (como "Solicitudes" en `c3-backoffice-chile`), no
`ViewHeader`: es una vista de primer nivel, sin botón volver.
- Fila de título: "Componentes" (heading.lg) a la izquierda; a la derecha el botón primario
  **Crear componente**.
- Pestañas (`Tab`): **UI** (activa) y **Figma**, en ese orden.
- Fila de filtros (botones de filtro de `DESIGN.md`): buscador "Buscar componente" · **Tipo** ·
  **Ordenar por: Última actualización**. No se abren.
- **Cards de componente**, una debajo de otra, 12 px entre cards. Card blanca, borde gray 3,
  radio 12, relleno 16. La card no tiene acciones.
  - Header: miniatura de la última versión (la pantalla de `src/bank/` con `Scaled`, ~128 ×
    80, borde gray 3, radio 4); a su lado, el ícono del tipo + el nombre (heading.sm gray
    9) y debajo "Creado 3 feb 2025 · Actualizado 12 mar 2025" (caption gray 7).
  - Debajo, **el contenedor de versiones**: fondo gray 1, radio 8, relleno 8. Cada versión
    es una fila blanca (radio 8, 36 px, 4 px entre filas): badge con el número (relleno
    claro, gris) · un punto de 8 px de estado, como en DecisionRules (green 5 Publicada, yellow 5 Pendiente; el texto del estado solo como tooltip, no se construye)
    · "Actualizado 12 mar 2025, 10:05" en caption gray 6 · a la derecha, un botón de ícono
    `ArrowSquareOut` (ir a Configuración) y el de tres puntos. Se ven las dos más nuevas.
  - Al pie del contenedor, si hay más versiones, un botón que casi parece enlace: **Ver
    más** (body royal 5, sin borde). No se usa en la toma.
- **Los componentes de Squad Cuentas**, de la última actualización a la más vieja (todas
  las miniaturas en Banco Cardinal):

| Componente | Tipo | Miniatura | Versiones visibles | Ver más |
| --- | --- | --- | --- | --- |
| Contacto con un ejecutivo | Flow | `ScreenContactForm` | v1.4 · verde · 12 mar 2025, 10:05 / v1.3 · verde · 28 feb 2025, 16:40 | Sí |
| `ScreenContactForm` | Screen | `ScreenContactForm` | v1.2 · verde · 12 mar 2025, 09:58 | No |
| `ScreenContactSuccess` | Screen | `ScreenContactSuccess` | v1.0 · amarillo · 11 mar 2025, 18:12 | No |

- La lista hace scroll si no cabe; en la toma basta con que se vean la primera card entera y
  el comienzo de la segunda.

## El modal Crear componente
`DESIGN.md` (Modal). Ancho 760. Título que cambia en cada paso. Abajo a la derecha,
**Volver** (secundario; no en el paso 1) y **Continuar** (primario, deshabilitado hasta que
hay una opción elegida). **Sin selects**: todo son listas de cards con ícono y nombre. La
card elegida lleva el outline de selección (sky 5, 2 px).

1. **Crear componente.** Lista: Screen (`Browser`) · Compuesto (`Rows`) · Basic (`Square`) ·
   Flujo (`FlowArrow`). Un divisor gray 3. Debajo, con la misma jerarquía:
   **Crear plantilla** · "Desde un archivo de Figma" y **Instanciar plantilla** · "Publicada
   por otro espacio" (nombre en body gray 9, descripción en caption gray 7). Ícono de las
   dos: el ícono de plantilla (puzzle).
2. **Elige una plantilla.** Un buscador "Buscar plantilla" (no funciona) y la lista de
   plantillas publicadas. Cada card: el ícono de plantilla (puzzle), el nombre y debajo
   "Banco Norte · Squad Onboarding" (caption gray 7). **Sin descripción.**
   - **Cuenta corriente para empresas** · Banco Norte · Squad Onboarding
   - **OTP por SMS** · Banco Norte · Squad Identidad
   - **Evaluación con SII** · Banco Norte · Squad Identidad
3. **Elige una versión.** Arriba, la plantilla elegida (ícono de plantilla (puzzle), nombre en
   heading.sm y "Banco Norte · Squad Onboarding"), con un divisor debajo. Dos columnas:
   - Izquierda (220 px): las versiones, de la más nueva a la más vieja. Cada fila: el badge
     de versión y debajo la fecha y hora en caption gray 6. Al entrar, la más nueva viene
     elegida.
     - v2.1 · 20 mar 2025, 10:42
     - v2.0 · 11 mar 2025, 16:05
     - v1.3 · 27 feb 2025, 09:18
   - Derecha: **el Markdown de la versión elegida**, renderizado (h2 en heading.md, h3 en
     heading.sm, listas en body, `code` en monoespaciada sobre gray 1), con scroll propio si
     no cabe. Cambia al elegir otra versión. Textos en §Textos.
4. **Loading** (decisión de Augusto): el mismo modal, sin título de paso, sin botones y sin
   X: la app no deja hacer nada hasta que termina. Centrado: un spinner sencillo royal 5
   (32 px), "Instanciando plantilla" (heading.md) y "Estamos generando los componentes de la
   plantilla en tu espacio." (body gray 7). Dura **2 s** y se cierra solo.
- Al cerrarse, el listado muestra **arriba una card nueva**: Flow **Cuenta corriente para
  empresas**, con el ícono de plantilla (puzzle) en vez del de flow, miniatura de
  `ScreenRegister` **en Banco Norte** (llega con los valores de Norte; la pieza estrella la
  cambia a Cardinal), "Creado 24 mar 2025 · Actualizado 24 mar 2025" y una sola versión
  **v1.0** · amarillo (recién instanciada: Pendiente, como toda versión nueva en DecisionRules) · 24 mar 2025, 11:42. Su propio
  versionado: no hereda el v2.0 de Norte.

## Indicador de plantilla
Definido en `c1-otp-como-nodo` (ronda 2): **`PuzzlePiece` outline en royal 5, solo, sin
fondo**, en lugar del ícono de flow en todo lo que sea plantilla o instancia. Los flujos
propios llevan su ícono de flujo.

## Interacciones (Augusto graba con su cursor)
1. 1,5 s quieto en el listado.
2. Clic en **Crear componente**: abre el modal en el paso 1.
3. Clic en **Instanciar plantilla** → **Continuar**.
4. Clic en **Cuenta corriente para empresas** → **Continuar**.
5. Paso 3: se ve v2.1 con su Markdown. Clic en **v2.0**: cambia el Markdown. ~1,5 s quieto
   para leer.
6. **Continuar** → loading 2 s → el modal se cierra y aparece la card nueva arriba.
7. ~3 s quieto. La tecla R vuelve al listado sin la card nueva.

Volver funciona en los pasos 2 y 3 (vuelve al anterior con su elección). Elegir otra
opción en cada paso también funciona. Nada más.

## No se construye
Crear plantilla y los tipos de componente (se ven, se pueden marcar, pero Continuar solo
avanza con Instanciar plantilla), el buscador, los filtros, la pestaña Figma, Ver más, los
botones de las versiones, el scroll de la toma y el Markdown de v1.3 (si se elige, muestra
el de v2.0).

## Textos
| Español | Inglés |
| --- | --- |
| Componentes | Components |
| Crear componente | Create component |
| UI · Figma | UI · Figma |
| Buscar componente · Tipo · Ordenar por: Última actualización | Search components · Type · Sort by: Last updated |
| Creado 3 feb 2025 · Actualizado 12 mar 2025 | Created Feb 3, 2025 · Updated Mar 12, 2025 |
| Actualizado 12 mar 2025, 10:05 | Updated Mar 12, 2025, 10:05 |
| Ver más | Show more |
| Contacto con un ejecutivo | Contact a banker |
| Screen · Compuesto · Basic · Flujo | Screen · Composite · Basic · Flow |
| Crear plantilla · Desde un archivo de Figma | Create template · From a Figma file |
| Instanciar plantilla · Publicada por otro espacio | Instantiate template · Published by another space |
| Elige una plantilla · Buscar plantilla | Choose a template · Search templates |
| Elige una versión | Choose a version |
| Volver · Continuar | Back · Continue |
| Instanciando plantilla | Instantiating template |
| Estamos generando los componentes de la plantilla en tu espacio. | We're generating the template's components in your space. |
| Cuenta corriente para empresas · OTP por SMS · Evaluación con SII | Business checking account · SMS OTP · SII review |

No se traducen: Banco Cardinal, Banco Norte, Squad Cuentas, Squad Onboarding, Squad
Identidad, los números de versión y los nombres de componentes.

**Markdown de v2.0** (es / en):
```md
## Cuenta corriente para empresas
Apertura 100 % en línea para empresas de un socio.

### Incluye
- Registro de la empresa con validación de RUT
- OTP por SMS (plantilla de Squad Identidad)
- Evaluación con clave SII y decisión automática
- Oferta, documentos y firma electrónica con proveedor externo

### Cambios en v2.0
- Nuevo modal de rechazo en la evaluación
- Textos de la oferta revisados

### Variables
Colecciones `data` (textos) y `styles` (marca), con un modo por banco.
```
```md
## Business checking account
100% online account opening for single-owner businesses.

### Includes
- Business sign-up with RUT validation
- SMS OTP (Squad Identidad template)
- SII-based review with automated decision
- Offer, documents and e-signature via an external provider

### Changes in v2.0
- New decline modal in the review step
- Revised offer copy

### Variables
`data` (copy) and `styles` (brand) collections, one mode per bank.
```
**Markdown de v2.1**: el mismo, con la sección de cambios reemplazada por "### Cambios en
v2.1 · - Mensajes del OTP más claros · - Corrección en el stepper de la firma" / "### Changes
in v2.1 · - Clearer OTP messages · - Fix in the signing step indicator".

## Checklist
- [ ] Header con Banco Cardinal y sidebar abierto con Banco Cardinal y Squad Cuentas.
- [ ] Las miniaturas de Squad Cuentas en Cardinal; la de la card nueva, en Norte.
- [ ] El paso 2 no muestra descripciones; el paso 3 muestra el Markdown de la versión.
- [ ] Continuar deshabilitado hasta elegir; Volver funciona.
- [ ] El loading no tiene botones ni X y se cierra solo a los 2 s.
- [ ] La card nueva aparece arriba, con el ícono de plantilla (puzzle) y v1.0 en amarillo.
- [ ] R vuelve al estado inicial.
- [ ] `npm run check` pasa; `npm run shot` en es y en.
