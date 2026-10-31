# Producto: la app del banco (caso 1)

Etiquetas:
- **[HECHO]**: lo recuerda Augusto del producto real.
- **[RECREACIÓN]**: se decidió así para la pieza, aunque el producto no fuera así.
- **Sin etiqueta**: decisión de diseño de la recreación.

Lo que se describe y no aparece en ninguna pieza es contexto: **no se construye**.

## Qué es
La app web que un banco publica para que una empresa abra una **Cuenta corriente para
empresas**. Se construye en Fleet (`products/fleet.md`) como un flow de pantallas. En el
caso 1 aparece como las miniaturas del canvas, la galería y el cambio de banco.

- Solicitante: siempre una **empresa** (RUT, razón social), como en el caso 3.
- [RECREACIÓN, con precedente real] Producto para empresas de **un solo socio y un
  apoderado firmante**, como las cuentas pyme 100 % digitales en Chile. Por eso no hay
  pantalla de socios ni de compliance.
- Bancos: **Banco Norte** (el de todas las piezas con una sola marca) y **Banco Cardinal**
  (solo donde se cambia de banco; se agrega antes de `c1-instanciar-y-cambiar-banco`).
- Textos genéricos a propósito, para que los entienda un reclutador de Latinoamérica o de
  EE. UU. Están aprobados por Augusto en bloque (25 oct 2026).

## 1. Marca (Banco Norte)
Los componentes nunca usan un hex directo: usan los tokens de la marca, que cambian por
banco. Cardinal se define después con los mismos nombres.

| Token | Norte |
| --- | --- |
| `brand-0` … `brand-9` | #F1FDF9 · #DFF9EF · #C1F1E0 · #96E3CB · #62CBAC · #23AA8A · #008668 · #006D52 · #00563F · #003A29 |
| `primary` (botón) | brand 6 · #008668 |
| `primary-hover` · `primary-pressed` | brand 7 · brand 8 |
| `on-primary` | blanco |
| `accent` (foco, progreso, selección; sin texto) | brand 5 · #23AA8A |
| `subtle-bg` · `subtle-border` · `subtle-text` | brand 1 · brand 3 · brand 8 |
| `link` | brand 7 |
| `page` (fondo) | blanco, en todos los bancos: la marca nunca pinta el fondo del contenido |
| Tipografía | **Manrope**: títulos 700, texto 400 y 600 |
| Radio de controles · botón · cards y avisos | 12 · píldora (999) · 16 |
| Radio de marcas (`radius-mark`: cuadrito del checkbox, segmentos del stepper) | 4 |
| Título de pantalla (`title`) · alto del botón | 24 / 32 · 48 |
| Trato | tú |

- Neutros y semánticos: los de `DESIGN.md` (texto principal gray 9, secundario gray 7,
  borde de input gray 4, divisores gray 3; éxito, advertencia, error e info sin cambios).
- **Sin logo del banco** en ninguna parte de la app: va embebida en el sitio del banco,
  que ya lo muestra.
- Fuente nueva aprobada por Augusto: `@fontsource/manrope`, servida en local como Poppins.

### Escala tipográfica
| Rol | Tamaño / interlineado | Peso |
| --- | --- | --- |
| title | 24 / 32 (token por banco: Cardinal 28 / 36) | título de la marca |
| subtitle | 18 / 26 | título de la marca |
| body | 16 / 24 | 400 |
| small | 14 / 20 | 400 |
| label | 14 / 20 | 600 |
| button | 16 / 24 | 600 |

Mínimo 14 px a 1x.

## 2. Layout común
- [HECHO] La app tiene versión móvil, pero **solo se construye la de escritorio**: es la que
  muestran el canvas y la galería de Fleet. Pantalla de **1280 × 800**.
- **Sin header del banco.** La app va embebida en el sitio del banco, que ya tiene el
  suyo. La pantalla es el contenido y el panel de marca.
- **Fondo blanco** en todos los bancos.
- **Panel de marca a la derecha del contenido, a todo el alto** (480 px): la foto del banco
  arriba, sin logo ni sombra, y debajo, sobre el color de la marca, un texto.
  - Foto: `src/assets/banks/<banco>.jpg` (Pexels, licencia libre; Augusto la descarga),
    reducida a 1200 px de ancho, con `cover`. Ocupa el alto que deja el texto (455 px en
    Norte). Encuadre: que se vean las dos personas; si no caben, una con la cara
    completa. Nunca cortar una cara.
  - Texto: "Cuenta Corriente Pyme" (title) / "Ábrela 100 % en línea en pocos minutos."
    (small) y, en un bloque separado, la **lista numerada de los 4 pasos** (small),
    igual en todas las pantallas (tabla de abajo).
- **Contenido a la izquierda**, con el stepper arriba y 120 px de relleno mínimo a los
  lados. Debajo del stepper, **el bloque entero** (título, texto, campos, checkboxes y
  botón) va **centrado en vertical y en horizontal** en el espacio que queda, con un ancho
  máximo de 480 px. Por dentro se alinea a la izquierda, salvo en `ScreenOtp` y
  `ScreenConfirmation`, que van con el texto centrado (y los modales).
- [HECHO] **Stepper** arriba del contenido, nunca encima del panel. Lo más simple: "Paso 2
  de 4 · Evaluación" en small y debajo una barra de 4 segmentos de 4 px (los hechos y el
  actual en `accent`, el resto gray 2).
  - Pasos (las etapas del caso 3): Registro · Evaluación · Oferta · Firma.
  - Registro: `ScreenRegister` y `ScreenOtp`. Evaluación: `ScreenEvaluation`. Oferta:
    `ScreenOffer`. Firma: `ScreenDocuments`. `ScreenConfirmation` no lleva stepper.
- Botón de avanzar: **Continuar** en todas las pantallas (primario, 48 px, píldora).

#### Pasos del panel de marca (lista numerada, en todas las pantallas)
| # | Español | Inglés |
| --- | --- | --- |
| 1 | Ten a mano tu cédula de identidad, la clave SII de tu empresa y tu celular. | Have your ID card, your company's SII password and your phone ready. |
| 2 | La evaluación toma menos de un minuto. Tu clave SII solo se usa para esta consulta. | The review takes less than a minute. Your SII password is only used for this check. |
| 3 | Revisa las condiciones de tu cuenta antes de continuar. | Review your account terms before you continue. |
| 4 | Firmarás en línea con tu cédula de identidad y una foto desde tu celular. | You'll sign online with your ID card and a photo from your phone. |
- Estado de las pantallas: el inicial. Campos vacíos y botón deshabilitado, salvo donde se
  dice otra cosa.

## 3. Componentes
Solo los que aparecen en las pantallas de §4.
- **Input:** 48 px, borde gray 4 de 1 px, radio de controles, uno debajo del otro a todo el
  ancho del contenido (sin columnas). **Label flotante:** dentro del campo, como
  placeholder (body gray 7); con foco o con valor sube al borde superior (small) y lo
  interrumpe con fondo blanco. Un prefijo (el +56 del teléfono) va dentro, a la izquierda,
  en `primary`; un ícono (el ojo de la clave) va dentro, a la derecha.
- **Checkbox:** 20 px, borde gray 4, radio 4, con su texto en small a la derecha. **Cada
  uno en su propia caja** gray 1, radio 12 y relleno 16, con 8 px entre cajas. Parte del
  texto **enlaza su política**: en `primary`, subrayada; no abre nada (la política la pone
  el sitio del banco).
- **Botón primario:** 48 px, `primary`, texto `on-primary`, radio del botón, 24 px de
  relleno a los lados. Deshabilitado: fondo gray 3, texto gray 6.
- **Stepper:** segmentos pendientes en gray 3.
- **Ícono de los modales de error:** naranja (advertencia), no rojo.
- **Botón secundario (Cerrar):** blanco, borde gray 4, texto gray 9, mismo alto y radio.
- **Card:** blanca, borde gray 3, radio de cards, relleno 16.
- **Campo de un dígito (OTP):** 56 × 64, borde gray 4, radio de controles, centrado.

## 4. Pantallas
Los nombres son componentes de Figma y de Fleet: en inglés, en PascalCase y **iguales en
los dos idiomas**.

### `ScreenRegister` [HECHO]
Formulario a todo el ancho del contenido; el botón, no.
- "Registra tu empresa" / "Usaremos estos datos para validar tu empresa y crear tu
  cuenta."
- Campos: RUT de la empresa · Nombre del solicitante · RUT del solicitante · Teléfono
  celular · Correo electrónico.
- Checkbox: "Acepto el [tratamiento de mis datos personales]." (entre corchetes, el enlace)
- Continuar, deshabilitado.

### `ScreenOtp` [HECHO]
Centrado en el contenido. Sin botón Volver.
- Ícono `DeviceMobile` arriba.
- "Ingresa el código de verificación" / "Te enviamos un código de 6 dígitos al +56 9 ••••
  4821."
- 6 campos de un dígito, vacíos.
- Debajo: "¿No te llegó? Reenviar código en 0:30" (texto gray 7, con "Reenviar código en
  0:30" en gris porque el reenvío aún no está disponible).
- Botones: "Cambiar número" (secundario) a la izquierda de Continuar (deshabilitado).

### Modales de error [HECHO]
Un solo componente con dos contenidos. Modal blanco centrado sobre un velo; en la
miniatura, el modal y su velo sin pantalla detrás. Todo centrado: X pequeña arriba a la
derecha, ícono, título (subtitle) y texto (body). Abajo, **Cerrar** (secundario, a la
izquierda) y **Entendido** (primario).
- `ModalOtpError` (ícono `LockKey`): "Superaste los intentos permitidos" / "Por tu
  seguridad, bloqueamos la verificación por unos minutos. Vuelve a intentarlo más tarde."
- `ModalEvaluationError` (ícono `WarningCircle`): "Por ahora no podemos abrir tu cuenta" /
  "Revisamos los antecedentes de tu empresa y hoy no cumple con los requisitos. Puedes
  volver a solicitarla más adelante."

### `ScreenEvaluation` [HECHO]
La empresa se validó en segundo plano durante el OTP; aquí se confirma y se piden sus
antecedentes financieros al SII.
- [RECREACIÓN] Ningún logo ni emblema del SII: dentro de una app ficticia se acerca a
  imitar a la institución.
- "Conecta tu empresa con el SII" / "Con tu clave SII revisamos los antecedentes
  tributarios de tu empresa. No la guardamos."
- Card: ícono `CheckCircle` verde, "Empresa verificada" (label) y debajo "Panadería Los
  Almendros · 76.482.193-9" (body gray 7).
- Campo: Clave SII (contraseña, vacío), con el ícono `Eye` a la derecha.
- Checkboxes: "Autorizo a Banco Norte a [consultar los antecedentes tributarios] de mi
  empresa en el SII." · "Acepto las [condiciones de la evaluación]."
- Continuar, deshabilitado.

### `ScreenOffer` [HECHO]
Optimista.
- "¡Felicitaciones, tu empresa fue aprobada!" / "Tu cuenta está a un paso. Revisa la oferta
  y continúa para firmar."
- Card con ícono `CheckCircle` verde y el producto: **Cuenta Corriente Pyme**; debajo, en
  small gray 7, "Incluye tarjeta de débito, chequera digital y transferencias sin costo."
- Continuar, **habilitado**.

### `ScreenDocuments` [HECHO]
- "Revisa y acepta tus documentos" / "Abre cada documento para leerlo."
- Lista de cards colapsadas, cada una con el nombre, un check apagado (gray 4) y un chevron:
  Contrato de cuenta corriente · Condiciones generales · Tarifas y comisiones.
- Botón "Ir a firmar", deshabilitado. Sin visor de PDF.

### `ScreenConfirmation` [HECHO: la pantalla de cierre del banco]
Sin stepper. Centrado.
- Ícono de éxito (`CheckCircle` grande, verde).
- "¡Tu cuenta corriente está lista!" / "Te enviamos un correo con tus datos de acceso. Un
  ejecutivo te llamará para activar tus productos."
- Botón "Ir a mi cuenta", habilitado (sirve igual para los dos bancos).

## 5. Datos
- Empresa: Panadería Los Almendros, RUT 76.482.193-9 (la de la base A2 del caso 3).
- Teléfono enmascarado: +56 9 •••• 4821.

## 6. Textos en inglés
Para `en.ts`. Los nombres de pantalla, de banco y de empresa, y el RUT, no se traducen.

| Español | Inglés |
| --- | --- |
| Cuenta Corriente Pyme | Business Checking Account |
| Ábrela 100 % en línea en pocos minutos. | Open it 100% online in just a few minutes. |
| Paso 2 de 4 | Step 2 of 4 |
| Registro · Evaluación · Oferta · Firma (stepper) | Sign-up · Review · Offer · Signing |
| Continuar | Continue |
| Registra tu empresa | Register your business |
| Usaremos estos datos para validar tu empresa y crear tu cuenta. | We'll use these details to verify your business and open your account. |
| RUT de la empresa · Nombre del solicitante · RUT del solicitante | Business RUT · Applicant name · Applicant RUT |
| Teléfono celular · Correo electrónico | Mobile phone · Email |
| Acepto el [tratamiento de mis datos personales]. | I agree to the [processing of my personal data]. |
| Ingresa el código de verificación | Enter the verification code |
| Te enviamos un código de 6 dígitos al +56 9 •••• 4821. | We sent a 6-digit code to +56 9 •••• 4821. |
| ¿No te llegó? · Reenviar código en 0:30 · Cambiar número | Didn't get it? · Resend code in 0:30 · Change number |
| Superaste los intentos permitidos | Too many attempts |
| Por tu seguridad, bloqueamos la verificación por unos minutos. Vuelve a intentarlo más tarde. | For your security, we've paused verification for a few minutes. Please try again later. |
| Por ahora no podemos abrir tu cuenta | We can't open your account right now |
| Revisamos los antecedentes de tu empresa y hoy no cumple con los requisitos. Puedes volver a solicitarla más adelante. | We reviewed your business's records and it doesn't meet the requirements at this time. You can apply again later. |
| Cerrar · Entendido | Close · Got it |
| Conecta tu empresa con el SII | Connect your business with the SII |
| Con tu clave SII revisamos los antecedentes tributarios de tu empresa. No la guardamos. | We use your SII password to review your business's tax records. We don't store it. |
| Empresa verificada | Business verified |
| Clave SII | SII password |
| Incluye tarjeta de débito, chequera digital y transferencias sin costo. | Includes a debit card, digital checkbook and free transfers. |
| Autorizo a Banco Norte a [consultar los antecedentes tributarios] de mi empresa en el SII. | I authorize Banco Norte to [access my business's tax records] from the SII. |
| Acepto las [condiciones de la evaluación]. | I accept the [review terms]. |
| ¡Felicitaciones, tu empresa fue aprobada! | Congratulations, your business is approved! |
| Tu cuenta está a un paso. Revisa la oferta y continúa para firmar. | Your account is one step away. Review the offer and continue to sign. |
| Revisa y acepta tus documentos | Review and accept your documents |
| Abre cada documento para leerlo. | Open each document to read it. |
| Contrato de cuenta corriente · Condiciones generales · Tarifas y comisiones | Checking account agreement · General terms · Fees and charges |
| Ir a firmar | Go to signing |
| ¡Tu cuenta corriente está lista! | Your checking account is ready! |
| Te enviamos un correo con tus datos de acceso. Un ejecutivo te llamará para activar tus productos. | We've emailed you your login details. A banker will call you to activate your products. |
| Ir a mi cuenta | Go to my account |

"Review" y no "Underwriting" en el stepper: lo lee el solicitante, no el banco. El glosario
del Backoffice (Underwriting) sigue igual.

## 7. Banco Cardinal
Se agrega con los mismos nombres de token que Norte: cambiar de banco es cambiar
`data-bank`. Mismas pantallas, mismo layout (fondo blanco, panel a la derecha, stepper,
bloque centrado). Lo que cambia es la marca y el trato: **usted**.

### 7.1 Marca
| Token | Cardinal |
| --- | --- |
| `brand-0` … `brand-9` | #FFF5FB · #FFE7F4 · #FFD1E8 · #FFB2D6 · #FA8BBA · #DA6399 · #B33F76 · #95295F · #78194A · #540932 |
| `primary` (botón) | brand 6 · #B33F76 |
| `primary-hover` · `primary-pressed` | brand 7 · brand 8 |
| `on-primary` | blanco |
| `accent` | brand 5 · #DA6399 |
| `subtle-bg` · `subtle-border` · `subtle-text` | brand 1 · brand 3 · brand 8 |
| `link` | brand 7 |
| `page` | blanco (como en todos los bancos) |
| Tipografía | Títulos **Source Serif 4** 600; texto **IBM Plex Sans** 400 y 600 |
| Radio de controles · botón · cards, avisos y modales | **4 · 4 · 4**: el banco más sobrio, pero no 100 % puntiagudo |
| Radio de marcas (`radius-mark`) | 2 |
| Título de pantalla (`title`) · alto del botón | **28 / 36** · **40** |
| Trato | usted |

- Fuentes nuevas, aprobadas por Augusto: `@fontsource/source-serif-4` y
  `@fontsource/ibm-plex-sans`, servidas en local.
- Foto: `src/assets/banks/cardinal.jpg` (Pexels, 6016 × 4016, horizontal). Reducirla a
  1200 px de ancho. Mismo criterio de encuadre: nunca cortar una cara.

### 7.2 Textos de Cardinal (español)
Lo que no aparece aquí es igual que en Norte (rótulos de campos, nombres de documentos,
producto, datos). En inglés, Cardinal usa los mismos textos que Norte, salvo los títulos de
`ScreenRegister`, `ScreenOtp`, `ScreenEvaluation` y `ScreenDocuments`, que empiezan con
"Please" ("Please register your business", "Please enter the verification code", "Please
connect your business with the SII", "Please review and accept your documents"). El nombre
del banco sale del banco, no del texto ("Autorizo a Banco Cardinal…").

| Dónde | Norte (tú) | Cardinal (usted) |
| --- | --- | --- |
| Panel | Ábrela 100 % en línea en pocos minutos. | Ábrala 100 % en línea en pocos minutos. |
| Panel, paso 1 | Ten a mano tu cédula de identidad, la clave SII de tu empresa y tu celular. | Tenga a mano su cédula de identidad, la clave SII de su empresa y su celular. |
| Panel, paso 2 | La evaluación toma menos de un minuto. Tu clave SII solo se usa para esta consulta. | La evaluación toma menos de un minuto. Su clave SII solo se usa para esta consulta. |
| Panel, paso 3 | Revisa las condiciones de tu cuenta antes de continuar. | Revise las condiciones de su cuenta antes de continuar. |
| Panel, paso 4 | Firmarás en línea con tu cédula de identidad y una foto desde tu celular. | Firmará en línea con su cédula de identidad y una foto desde su celular. |
| `ScreenRegister` | Registra tu empresa / Usaremos estos datos para validar tu empresa y crear tu cuenta. | Registre su empresa / Usaremos estos datos para validar su empresa y crear su cuenta. |
| `ScreenOtp` | Ingresa el código de verificación / Te enviamos un código de 6 dígitos al +56 9 •••• 4821. / ¿No te llegó? | Ingrese el código de verificación / Le enviamos un código de 6 dígitos al +56 9 •••• 4821. / ¿No le llegó? |
| `ModalOtpError` | Superaste los intentos permitidos / Por tu seguridad… Vuelve a intentarlo más tarde. | Superó los intentos permitidos / Por su seguridad, bloqueamos la verificación por unos minutos. Vuelva a intentarlo más tarde. |
| `ScreenEvaluation` | Conecta tu empresa con el SII / Con tu clave SII revisamos los antecedentes tributarios de tu empresa. No la guardamos. | Conecte su empresa con el SII / Con su clave SII revisamos los antecedentes tributarios de su empresa. No la guardamos. |
| `ModalEvaluationError` | Por ahora no podemos abrir tu cuenta / Revisamos los antecedentes de tu empresa… Puedes volver a solicitarla más adelante. | Por ahora no podemos abrir su cuenta / Revisamos los antecedentes de su empresa y hoy no cumple con los requisitos. Puede volver a solicitarla más adelante. |
| `ScreenOffer` | ¡Felicitaciones, tu empresa fue aprobada! / Tu cuenta está a un paso. Revisa la oferta y continúa para firmar. | ¡Felicitaciones, su empresa fue aprobada! / Su cuenta está a un paso. Revise la oferta y continúe para firmar. |
| `ScreenDocuments` | Revisa y acepta tus documentos / Abre cada documento para leerlo. | Revise y acepte sus documentos / Abra cada documento para leerlo. |
| `ScreenConfirmation` | ¡Tu cuenta corriente está lista! / Te enviamos un correo con tus datos de acceso. Un ejecutivo te llamará para activar tus productos. | ¡Su cuenta corriente está lista! / Le enviamos un correo con sus datos de acceso. Un ejecutivo lo llamará para activar sus productos. |

### 7.3 La app de contacto de Cardinal (solo Cardinal)
Una app chica que Squad Cuentas ya tenía publicada: aparece como miniaturas en el listado
de Componentes de `c1-modal-instanciar`. Mismo layout, **sin stepper** (es de un solo paso).
Panel de marca con la foto de Cardinal y otro texto: "Banca Empresas" (title) / "Un
ejecutivo lo contactará en horario hábil." (small), sin lista de pasos.

**`ScreenContactForm`**
- "Hable con un ejecutivo" / "Déjenos sus datos y un ejecutivo de empresas lo contactará."
- Campos (label flotante): RUT de la empresa · Nombre · Teléfono celular (+56) · Correo
  electrónico.
- Checkbox en su caja: "Acepto el [tratamiento de mis datos personales]."
- Botón "Enviar", deshabilitado.

**`ScreenContactSuccess`**
- Centrado. `CheckCircle` grande, verde.
- "Recibimos sus datos" / "Un ejecutivo lo contactará en las próximas horas hábiles."
- Botón "Volver al inicio", habilitado.

| Español | Inglés |
| --- | --- |
| Banca Empresas | Business Banking |
| Un ejecutivo lo contactará en horario hábil. | A banker will contact you during business hours. |
| Hable con un ejecutivo | Talk to a banker |
| Déjenos sus datos y un ejecutivo de empresas lo contactará. | Leave your details and a business banker will contact you. |
| Nombre | Name |
| Enviar | Send |
| Recibimos sus datos | We've received your details |
| Un ejecutivo lo contactará en las próximas horas hábiles. | A banker will contact you within the next business hours. |
| Volver al inicio | Back to home |

## 8. Modo Default (sin banco)
La marca de Fleet, sin banco: el modo **Default** de la colección `styles`
(`figma-archivo-design-system.md` §1). Lo usan solo las portadas del caso 1
(`c1-portadas`). No es un banco: no está en `banks` ni en los selects de Fleet.
`[data-bank='default']` en `bank.css`, con los mismos nombres de token.

### 8.1 Marca
| Token | Default |
| --- | --- |
| `brand-0` … `brand-9` | sky 0 … sky 9 (`DESIGN.md`) |
| `primary` (botón) | **sky 5** · #2B96D3 (`palette/primary/main`; decisión del 19 oct) |
| `primary-hover` · `primary-pressed` | sky 6 · sky 7 |
| `on-primary` | blanco |
| `accent` | sky 4 · #63B8EF (`palette/primary/light`) |
| `subtle-bg` · `subtle-border` · `subtle-text` · `link` | sky 1 · sky 3 · sky 8 · sky 7 (el mapeo de Norte) |
| `page` | blanco |
| Tipografía | **Poppins**: títulos 600, texto 400 y 600 |
| Radio de controles · botón · cards | **8 · 8 · 12** |
| Radio de marcas (`radius-mark`) | 4 |
| Título de pantalla · alto del botón | 24 / 32 · 48 |
| Trato | tú |
| Foto | ninguna (la portada no muestra el panel de marca) |

- El blanco sobre sky 5 da ~3,4:1, bajo AA para el botón: aceptado (Augusto, 31 oct).

### 8.2 Textos
Los de Norte (tú, +56). Donde Norte dice su nombre, un texto neutro sin banco:

| Dónde | Norte | Default 🟡 (es) | Default 🟡 (en) |
| --- | --- | --- | --- |
| `ScreenEvaluation`, primer checkbox | Autorizo a Banco Norte a [consultar los antecedentes tributarios] de mi empresa en el SII. | Autorizo la [consulta de los antecedentes tributarios] de mi empresa en el SII. | I authorize [access to my business's tax records] from the SII. |

### 8.3 Vista de portada
La pantalla de escritorio **sin la columna de la foto**: solo el main, de **800 × 800**
(lo que deja el panel de 480), con el mismo stepper, relleno y bloque. El botón
**Continuar va activo**, en el `primary` del banco. Solo existe en `c1-portadas`.
