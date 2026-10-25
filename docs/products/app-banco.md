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
| `page` (fondo) | brand 0 |
| Tipografía | **Manrope**: títulos 700, texto 400 y 600 |
| Radio de controles · botón · cards y avisos | 12 · píldora (999) · 16 |
| Trato | tú |

- Neutros y semánticos: los de `DESIGN.md` (texto principal gray 9, secundario gray 7,
  borde de input gray 4, divisores gray 3; éxito, advertencia, error e info sin cambios).
- Logo [RECREACIÓN]: monograma "N" blanco en un triángulo jade + "norte" en minúscula,
  Manrope 700.
- Fuente nueva aprobada por Augusto: `@fontsource/manrope`, servida en local como Poppins.

### Escala tipográfica
| Rol | Tamaño / interlineado | Peso |
| --- | --- | --- |
| title | 24 / 32 | título de la marca |
| subtitle | 18 / 26 | título de la marca |
| body | 16 / 24 | 400 |
| small | 14 / 20 | 400 |
| label | 14 / 20 | 600 |
| button | 16 / 24 | 600 |

Mínimo 14 px a 1x.

## 2. Layout común
- [HECHO] La app tiene versión móvil, pero **solo se construye la de escritorio**: es la que
  muestran el canvas y la galería de Fleet. Pantalla de **1280 × 800**.
- **Header** de la app: blanco, borde inferior gray 3, logo a la izquierda, 64 px.
- [HECHO] **Panel de marca a la izquierda, a todo el alto** bajo el header: la foto del
  banco sobre el color de la marca y, abajo, un texto.
  - Foto: `src/assets/banks/norte.jpg` (Pexels, licencia libre; Augusto la descarga).
    Horizontal: se recorta con `object-fit: cover`, centrada. Reducirla a 1200 px de ancho
    antes de usarla.
  - Texto: "Cuenta Corriente Pyme" (subtitle) / "Ábrela 100 % en línea en pocos minutos." /
    "Ten a mano tu cédula de identidad, la clave SII de tu empresa y tu celular." (small).
- [HECHO] **Contenido a la derecha**, más ancho que el panel.
- [HECHO] **Stepper** arriba del contenido, nunca encima del panel. Lo más simple: "Paso 2
  de 4 · Evaluación" en small y debajo una barra de 4 segmentos de 4 px (los hechos y el
  actual en `accent`, el resto gray 2).
  - Pasos (las etapas del caso 3): Registro · Evaluación · Oferta · Firma.
  - Registro: `ScreenRegister` y `ScreenOtp`. Evaluación: `ScreenEvaluation`. Oferta:
    `ScreenOffer`. Firma: `ScreenDocuments`. `ScreenConfirmation` no lleva stepper.
- Botón de avanzar: **Continuar** en todas las pantallas (primario, 48 px, píldora).
- Estado de las pantallas: el inicial. Campos vacíos y botón deshabilitado, salvo donde se
  dice otra cosa.

## 3. Componentes
Solo los que aparecen en las pantallas de §4.
- **Input:** 48 px, borde gray 4 de 1 px, radio de controles. Rótulo encima en label.
- **Checkbox:** 20 px, borde gray 4, radio 4, con su texto en small a la derecha.
- **Botón primario:** 48 px, `primary`, texto `on-primary`, radio del botón. Deshabilitado:
  fondo gray 3, texto gray 6.
- **Botón secundario (Cerrar):** blanco, borde gray 4, texto gray 9, mismo alto y radio.
- **Enlace:** texto `link`, label.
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
- Checkbox: "Acepto el tratamiento de mis datos personales."
- Continuar, deshabilitado.

### `ScreenOtp` [HECHO]
Centrado en el contenido. Sin botón Volver.
- Ícono `DeviceMobile` arriba.
- "Ingresa el código de verificación" / "Te enviamos un código de 6 dígitos al +56 9 ••••
  4821."
- 6 campos de un dígito, vacíos.
- Debajo: "¿No te llegó? Reenviar código en 0:30" (texto gray 7, con "Reenviar código en
  0:30" en gris porque el reenvío aún no está disponible) y el enlace "Cambiar número".
- Continuar, deshabilitado.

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
- Arriba, a la izquierda del título, el ícono `Bank` con el texto "SII". [RECREACIÓN] Sin el
  logo real del SII: su logo dentro de una app ficticia se acerca a imitar a la institución.
- "Conecta tu empresa con el SII" / "Con tu clave SII revisamos los antecedentes
  tributarios de tu empresa. No la guardamos."
- Card: ícono `CheckCircle` verde, "Empresa verificada" (label) y debajo "Panadería Los
  Almendros · 76.482.193-9" (body gray 7).
- Campo: Clave SII (contraseña, vacío).
- Checkboxes: "Autorizo a Banco Norte a consultar los antecedentes tributarios de mi
  empresa en el SII." · "Acepto las condiciones de la evaluación."
- Continuar, deshabilitado.

### `ScreenOffer` [HECHO]
Optimista.
- "¡Felicitaciones, tu empresa fue aprobada!" / "Tu cuenta está a un paso. Revisa la oferta
  y continúa para firmar."
- Card con ícono `CheckCircle` verde y el producto: **Cuenta Corriente Pyme**.
- Continuar, **habilitado**.

### `ScreenDocuments` [HECHO]
- "Revisa y acepta tus documentos" / "Abre cada documento para leerlo."
- Lista de cards colapsadas, cada una con el nombre, un check apagado (gray 4) y un chevron:
  Contrato de cuenta corriente · Condiciones generales · Tarifas y comisiones.
- Botón "Aceptar e ir a firmar", deshabilitado. Sin visor de PDF.

### `ScreenConfirmation` [HECHO: la pantalla de cierre del banco]
Sin stepper. Centrado.
- Ícono de éxito (`CheckCircle` grande, verde).
- "¡Tu cuenta corriente está lista!" / "Te enviamos un correo con tus datos de acceso. Un
  ejecutivo te llamará para activar tus productos."
- Botón "Ir a Banca Empresas", habilitado.

## 5. Datos
- Empresa: Panadería Los Almendros, RUT 76.482.193-9 (la de la base A2 del caso 3).
- Teléfono enmascarado: +56 9 •••• 4821.

## 6. Textos en inglés
Para `en.ts`. Los nombres de pantalla, de banco y de empresa, y el RUT, no se traducen.

| Español | Inglés |
| --- | --- |
| Cuenta Corriente Pyme | Business Checking Account |
| Ábrela 100 % en línea en pocos minutos. | Open it 100% online in just a few minutes. |
| Ten a mano tu cédula de identidad, la clave SII de tu empresa y tu celular. | Have your ID card, your company's SII password and your phone ready. |
| Paso 2 de 4 | Step 2 of 4 |
| Registro · Evaluación · Oferta · Firma (stepper) | Sign-up · Review · Offer · Signing |
| Continuar | Continue |
| Registra tu empresa | Register your business |
| Usaremos estos datos para validar tu empresa y crear tu cuenta. | We'll use these details to verify your business and open your account. |
| RUT de la empresa · Nombre del solicitante · RUT del solicitante | Business RUT · Applicant name · Applicant RUT |
| Teléfono celular · Correo electrónico | Mobile phone · Email |
| Acepto el tratamiento de mis datos personales. | I agree to the processing of my personal data. |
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
| Autorizo a Banco Norte a consultar los antecedentes tributarios de mi empresa en el SII. | I authorize Banco Norte to access my business's tax records from the SII. |
| Acepto las condiciones de la evaluación. | I accept the review terms. |
| ¡Felicitaciones, tu empresa fue aprobada! | Congratulations, your business is approved! |
| Tu cuenta está a un paso. Revisa la oferta y continúa para firmar. | Your account is one step away. Review the offer and continue to sign. |
| Revisa y acepta tus documentos | Review and accept your documents |
| Abre cada documento para leerlo. | Open each document to read it. |
| Contrato de cuenta corriente · Condiciones generales · Tarifas y comisiones | Checking account agreement · General terms · Fees and charges |
| Aceptar e ir a firmar | Accept and go to signing |
| ¡Tu cuenta corriente está lista! | Your checking account is ready! |
| Te enviamos un correo con tus datos de acceso. Un ejecutivo te llamará para activar tus productos. | We've emailed you your login details. A banker will call you to activate your products. |
| Ir a Banca Empresas | Go to Business Banking |

"Review" y no "Underwriting" en el stepper: lo lee el solicitante, no el banco. El glosario
del Backoffice (Underwriting) sigue igual.
