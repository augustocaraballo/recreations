# base-app-banco · Base A4 (no se publica)

**Caso 1** · Base reutilizable, sin export · Producto: `products/app-banco.md` (todo)

## Para qué
Las 8 pantallas de la app de Banco Norte, construidas una sola vez. Las usan después:
- `c1-flujo-en-fleet-ui`: las miniaturas de los nodos del canvas;
- `c1-otp-como-nodo`, `c1-instanciar-y-cambiar-banco` (galería y cambio de banco) y
  `c1-dos-versiones-plantilla`.

Por eso cada pantalla es un componente que se puede **renderizar a su tamaño real
(1280 × 800) o a escala**, sin cambiar nada por dentro, y la marca entra por tokens
(variables CSS por banco), no por props de color. Cardinal se agrega después con los
mismos nombres de token: cambiar de banco tiene que ser cambiar un atributo o una clase
en el contenedor.

## Qué se ve
- Una página de revisión (no es una pieza y no se exporta) con las 8 pantallas a 1x, una
  debajo de otra, con su nombre de componente encima: `ScreenRegister`, `ScreenOtp`,
  `ModalOtpError`, `ScreenEvaluation`, `ModalEvaluationError`, `ScreenOffer`,
  `ScreenDocuments`, `ScreenConfirmation`. En español y en inglés (`?lang=en`).
- Debajo, una fila con las 8 a escala de miniatura (~200 px de ancho), para comprobar que se
  leen como pantallas desde lejos.

## Qué se construye
- Tokens de Banco Norte (`app-banco.md` §1), con alcance solo dentro de la app del banco:
  no tocan los tokens de Fleet ni del Backoffice.
- Manrope con `@fontsource/manrope` (aprobada por Augusto).
- Layout común (§2): header, panel de marca con la foto, stepper y contenido.
- Componentes de §3 y pantallas de §4, en su estado inicial y sin interacción: nada se
  escribe, nada se abre, ningún botón hace nada.
- Todas las cadenas en `es.ts` y `en.ts` (§6 de `app-banco.md`).

## Fuera del alcance
- Versión móvil, Cardinal, estados de foco, error o carga, validaciones, el visor de PDF y
  cualquier interacción.

## Antes de empezar
- La foto `src/assets/banks/norte.jpg` la descarga Augusto. Si no está, usar un bloque del
  color `brand-6` en su lugar y avisar; no buscar otra foto.

## Checklist
- [ ] Las 8 pantallas miden 1280 × 800 y comparten header, panel y stepper.
- [ ] El stepper marca el paso correcto en cada pantalla; `ScreenConfirmation` va sin él.
- [ ] Solo `ScreenOffer` y `ScreenConfirmation` tienen el botón habilitado.
- [ ] Ningún hex de la marca escrito en un componente: todo sale de los tokens.
- [ ] Ningún texto bajo 14 px a 1x.
- [ ] Sin logo real del SII.
- [ ] Las miniaturas se leen como pantallas distintas a ~200 px.
- [ ] `npm run check` pasa; capturas de revisión en es y en.

## Ronda 1 de correcciones (Augusto, 25 oct 2026)
Las reglas generales (1 a 7) también van a `products/app-banco.md` y a
`DECISIONS.md`, en el mismo commit.

### Generales
1. **Fondo siempre blanco**, en Norte y en Cardinal. El token `page` es blanco en los dos
   bancos (reemplaza brand 0 de Norte). La marca nunca pinta el fondo del contenido.
2. **Sin header del banco.** La app va embebida en el sitio del banco, que ya tiene su
   header. La pantalla empieza en el panel y el contenido (sigue midiendo 1280 × 800).
   - Propuesta de Claude (Augusto la revisa en las capturas): el logo del banco, en
     blanco, arriba a la izquierda del panel de marca, sobre la foto. Sale del banco
     elegido en `data-bank`, no de los archivos de idioma.
3. **Panel de marca a la derecha del contenido** (antes, a la izquierda). El stepper y el
   contenido quedan a la izquierda. Regla general: también va a `app-banco.md`.
   - Foto: `src/assets/banks/norte.jpg` (ya está en el repo, 3800 × 2138, horizontal).
     Reducirla a 1200 px de ancho. Encuadre: que se vean las dos personas; si no caben,
     encuadrar en una persona con la cara completa. Nunca cortar una cara.
   - Título "Cuenta Corriente Pyme" más grande: title (24/32) en vez de subtitle.
   - El bloque de texto de abajo crece con una ayuda que cambia según el paso:
     "Ábrela 100 % en línea en pocos minutos." y debajo, en un bloque separado, la ayuda
     del paso (tabla de abajo). Ya no va "Ten a mano…" fijo: es la ayuda del paso 1.
4. **Main con 120 px de relleno a los lados**, para que los campos no sean tan anchos.
5. **Inputs con label flotante.** El label va dentro del campo, como placeholder; con foco
   o con valor, sube y queda sobre el borde superior, interrumpiéndolo (con el fondo
   blanco detrás), no por fuera de la caja. En las pantallas (vacías y sin foco) se ve el
   label dentro. Si no se puede hacer bien con CSS, avisar antes de descartarlo.
   - Los campos van uno debajo del otro, a todo el ancho del main (sin columnas).
6. **Checkboxes agrupados** en una caja gray 1 con radio 12 y relleno 16, en Registro y en
   Evaluación.
7. **Botón Continuar** con un poco menos de relleno a los lados.
8. **Stepper:** los segmentos pendientes en gray 3 (gray 2 casi no se ve).
9. **Íconos de los modales de error en naranja** (advertencia), no en rojo: ni el rechazo
   es un error del usuario ni el bloqueo del OTP es definitivo.

### Por pantalla
- `ScreenRegister`: el teléfono lleva el prefijo del país dentro del campo, a la
  izquierda, en `primary`: **+56** (Chile, para los dos bancos).
- `ScreenOtp`: "Cambiar número" pasa a ser un botón secundario (outline gris) al lado de
  Continuar, a la izquierda. "¿No te llegó? Reenviar código en 0:30" se queda como texto.
- `ScreenEvaluation`: sin el bloque del ícono `Bank` + "SII" (ningún logo ni emblema del
  SII). La Clave SII lleva a la derecha el ícono de ojo (`Eye`) para mostrar u ocultar.
- `ScreenOffer`: debajo de "Cuenta Corriente Pyme", una descripción del producto en small
  gray 7: "Incluye tarjeta de débito, chequera digital y transferencias sin costo." /
  "Includes a debit card, digital checkbook and free transfers."
- `ScreenDocuments`: el botón dice **"Ir a firmar"** / "Go to signing".
- `ScreenConfirmation`: el botón dice **"Ir a mi cuenta"** / "Go to my account" (sirve
  igual para los dos bancos).

### Ayuda del paso (panel de marca)
| Paso | Español | Inglés |
| --- | --- | --- |
| Registro (`ScreenRegister`, `ScreenOtp`) | Ten a mano tu cédula de identidad, la clave SII de tu empresa y tu celular. | Have your ID card, your company's SII password and your phone ready. |
| Evaluación | La evaluación toma menos de un minuto. Tu clave SII solo se usa para esta consulta. | The review takes less than a minute. Your SII password is only used for this check. |
| Oferta | Revisa las condiciones de tu cuenta antes de continuar. | Review your account terms before you continue. |
| Firma | Firmarás en línea con tu cédula de identidad y una foto desde tu celular. | You'll sign online with your ID card and a photo from your phone. |
| Confirmación | Desde tu cuenta podrás descargar tus contratos cuando quieras. | You can download your agreements from your account anytime. |

## Ronda 2 de correcciones (Augusto, 25 oct 2026)
Mandan sobre la ronda 1. Las reglas 1 a 4 también van a `products/app-banco.md` y a
`DECISIONS.md`, en el mismo commit.

1. **Bloque de contenido centrado en todas las pantallas**, como ya está en `ScreenOtp` y
   `ScreenConfirmation`. El stepper queda arriba, como está. Debajo, el bloque entero
   (título, texto, campos, checkboxes y botón) va centrado en vertical y en horizontal en
   el espacio que queda. Aplica a `ScreenRegister`, `ScreenEvaluation`, `ScreenOffer` y
   `ScreenDocuments`.
   - El bloque tiene un ancho máximo (propuesta: 480 px) y por dentro se alinea a la
     izquierda en esas cuatro pantallas. `ScreenOtp`, `ScreenConfirmation` y los modales
     siguen con el texto centrado. Los 120 px de relleno del main se quedan como mínimo.
2. **Cada checkbox en su propia caja gray 1** (radio 12, relleno 16), con 8 px entre cajas.
   Reemplaza "una caja que agrupa los checkboxes".
3. **Cada checkbox enlaza su política**: una parte del texto es un enlace en `primary`,
   subrayado. No abre nada (la política la pone el sitio del banco).
   | Pantalla | Español (entre corchetes, el enlace) | Inglés |
   | --- | --- | --- |
   | `ScreenRegister` | Acepto el [tratamiento de mis datos personales]. | I agree to the [processing of my personal data]. |
   | `ScreenEvaluation` | Autorizo a Banco Norte a [consultar los antecedentes tributarios] de mi empresa en el SII. | I authorize Banco Norte to [access my business's tax records] from the SII. |
   | `ScreenEvaluation` | Acepto las [condiciones de la evaluación]. | I accept the [review terms]. |
4. **Panel de marca sin logo.** No hay logo del banco en ninguna parte de la app (va
   embebida en el sitio del banco). Se quita la sombra de arriba de la foto.
5. **La ayuda del panel ya no cambia por paso: la lista completa en todas las
   pantallas**, numerada, debajo de "Cuenta Corriente Pyme" y "Ábrela 100 % en línea en
   pocos minutos.". Así el bloque verde crece y la foto se recorta menos (revisar el alto
   fijo de 576 px: que baje lo necesario).
   1. Ten a mano tu cédula de identidad, la clave SII de tu empresa y tu celular.
   2. La evaluación toma menos de un minuto. Tu clave SII solo se usa para esta consulta.
   3. Revisa las condiciones de tu cuenta antes de continuar.
   4. Firmarás en línea con tu cédula de identidad y una foto desde tu celular.
   - El texto de la confirmación ("Desde tu cuenta podrás descargar…") se elimina.

## Fase Cardinal (25 oct 2026)
Se adelanta antes de `c1-modal-instanciar` (decisión de Augusto): las cards del listado de
Squad Cuentas llevan miniaturas reales de Banco Cardinal.

**Qué se construye** (`products/app-banco.md` §7):
- El bloque `[data-bank='cardinal']` con sus tokens, y las dos fuentes nuevas
  (`@fontsource/source-serif-4` y `@fontsource/ibm-plex-sans`, aprobadas).
- Los textos de Cardinal (usted) en es y en, para las 8 pantallas. El texto que cambia por
  banco sale del banco elegido, igual que la marca.
- `ScreenContactForm` y `ScreenContactSuccess`, solo para Cardinal.
- La foto `cardinal.jpg` reducida a 1200 px.

**Página de revisión:** la misma de la base, con un selector Norte / Cardinal (o
`?bank=cardinal`) que cambia `data-bank` sin tocar nada más. Las dos pantallas de
contacto aparecen solo con Cardinal.

**Checklist**
- [x] Cambiar de banco es cambiar `data-bank`: ningún componente recibe el banco por props
      de color o de texto.
- [x] Cardinal sin radios en controles, botones y cards; títulos en Source Serif 4.
- [x] Fondo blanco en los dos bancos.
- [x] Trato de usted en todo Cardinal (es); "Please" en los cuatro títulos (en).
- [x] Ninguna cara cortada en la foto.
- [x] Norte se ve igual que antes (comparar capturas).
- [x] `npm run check` pasa; capturas de revisión en es y en, de los dos bancos.

### Fase Cardinal · ronda 1 de correcciones (Augusto, 26 oct 2026)
Solo Cardinal; Norte no cambia. Pasa también a `products/app-banco.md` §7.1 y a
`DECISIONS.md`.
- **Título de pantalla de 28 px** (antes 24), en Source Serif 4. La escala del título pasa a
  ser un token por banco (Norte sigue en 24/32; Cardinal 28/36).
- **Radios de 4 px, no 0**: controles (inputs), botón, cards, avisos y modales. Cardinal
  sigue siendo el banco más sobrio, pero no 100 % puntiagudo. `radius-mark` (cuadrito del
  checkbox y segmentos del stepper): 2. Los círculos siguen redondos.
- **Botones de 40 px de alto** (Norte sigue en 48). El alto del botón pasa a ser un token
  por banco.
