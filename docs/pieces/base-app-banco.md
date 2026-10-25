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
