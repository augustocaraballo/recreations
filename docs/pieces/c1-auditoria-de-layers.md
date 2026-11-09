# c1-auditoria-de-layers

**Caso 1** · PNG · Producto: `products/fleet.md` §1 y §2; el listado de Componentes de
`c1-modal-instanciar` (`ComponentList`). El archivo ya existe (TPL - Cuenta corriente +
librería Multibrand Design System); falta la captura. Va junto con `c1-espejo-de-variables`.

## Qué tiene que probar
Caption (ya escrito): "Recreación de la auditoría de los archivos en producción: los nombres
que Quest obligaba a usar en Figma se convirtieron en los tipos de componente de Fleet UI."

Que la clasificación de Fleet (Screen, Compuesto, Basic) salió de leer los layers de los
archivos en producción: el nombre decide el tipo, y lo que no es componente no pasa.

## Composición (una sola imagen)
Frame normal de 1040 px. Tres capas:
1. **Izquierda: captura real del panel de layers de Figma** de un archivo ficticio, como
   imagen dentro de la pieza (`src/assets/figma/layers-screen-register.png`). Ancho ~360 px;
   si el texto de Figma (11 px) no se lee, ampliar la captura (×1,3–1,5) y recortarla.
2. **Derecha: el listado de Componentes de Fleet en su pestaña Figma**, el mismo
   `ComponentList` de `c1-modal-instanciar`, lo más realista posible (título, pestañas UI ·
   **Figma** activa, filtros y cards con su contenedor de versiones), recortado por el borde
   del frame. Cuenta Banco Norte, espacio Squad Onboarding (la app es suya).
3. **Líneas** (SVG, 1,5 px, royal 5 con 60 % de opacidad, curvas suaves) de cada layer que
   es componente a su card en Fleet. Los layers que no son componentes (`Main`, `Content`,
   `Header`, `Photo`, `Panel`, `Steps`, `Step`, los textos) quedan **sin línea**, en el
   gris de Figma.

## El archivo de Figma [HECHO, 9 nov]
Archivo **TPL - Cuenta corriente**, que consume la librería **Multibrand Design System**.
Nomenclatura de Quest [HECHO]: prefijo solo en `Screen…` y `Form…`; el resto en PascalCase;
cada campo es un componente con el nombre de su lógica que contiene el input genérico.

**Origen de los componentes:** `Stepper`, `Button…`, `Input` y `Checkbox` vienen de la
librería. Los forms y los campos (`BusinessRut`, `Consent`…) son componentes locales del
TPL. Cada campo tiene adentro una instancia de la librería.

**`ScreenRegister`** (propiedad `Device` = Desktop / Tablet / Mobile; `*` = instancia):
```
ScreenRegister
  Main
    Stepper*
    Content
      Header
        Title
        Description
      FormRegister*
        BusinessRut*      > Input*
        ApplicantName*    > Input*
        ApplicantRut*     > Input*
        Phone*            > Input*
        Email*            > Input*
        Consent*          > Checkbox*, Label > [Text > text ; Tail > [Link > link ; TextEnd > textEnd]]
        ButtonContinue*
  SidebarBrand*
    Photo
      PhotoNorte
      PhotoCardinal
    Panel
      title
      tagline
      Steps
        Step ×4 > [number, text]
```
- **Por dispositivo:** los forms tienen ancho fijo (480 en Desktop y Tablet, 342 en
  Mobile) y las instancias de adentro van en FILL. `SidebarBrand` está visible en Desktop
  y oculto (no borrado) en Tablet y Mobile. El `Stepper` se ve en los tres y es responsive.
- **Las otras dos pantallas** siguen el mismo patrón:
  - `ScreenOtp`: Main > Stepper*, Content > [Icon > DeviceMobile, Circle ; Header > Title,
    Description ; FormOtp*]; SidebarBrand*.
  - `ScreenEvaluation`: Main > Stepper*, Content > [Header > Title, Description ;
    BusinessVerified > CheckCircle, Text ; FormEvaluation*]; SidebarBrand*.
  - `FormOtp` > OtpCode*, Resend > [label, countdown], Actions > [ButtonChangeNumber*,
    ButtonContinue*].
  - `FormEvaluation` > SiiPassword* (> Input*), AuthorizeSii*, AcceptTerms*,
    ButtonContinue*.

La captura: el panel de layers de `ScreenRegister` (Desktop) expandido hasta
`FormRegister` y sus hijos, con `BusinessRut > Input` abierto y `ScreenRegister` sin
seleccionar.

## La pestaña Figma del listado [HECHO]
- La misma interfaz que la pestaña UI. Cada componente lleva **el logo de Figma**
  (`FigmaLogo` de Phosphor, gray 7) junto al ícono de su tipo. Solo se ve: no se edita.
- Sus versiones son las que el diseñador guardó en Figma [HECHO: los componentes tipo Figma
  heredan el versionado del diseñador].
- 🟡 Estado frente a UI [HECHO: desde aquí se veía si lo extraído estaba al día con lo de UI]:
  en vez del punto de estado, un badge **"Al día"** (verde, relleno claro) o **"Cambios sin
  traer"** (amarillo, relleno claro) en la versión más nueva.
- Cards, de arriba abajo, en el orden del árbol: `ScreenRegister` (Screen) · `Stepper`
  (Basic) · `FormRegister` (Compuesto) · `BusinessRut` (Basic) · `Input` (Basic) · … Con una
  versión visible por card, para que entren al menos 4 cards; el resto queda cortado por el
  borde del frame. Las líneas van solo a las cards visibles.
- Miniaturas: `ScreenRegister` en Norte con `Scaled`; las demás, el componente solo si existe
  en `src/bank/` (o el ícono del tipo en grande sobre gray 1, si no).

## Textos
Los del listado de `c1-modal-instanciar`, más:
| Español | Inglés |
| --- | --- |
| Al día | Up to date |
| Cambios sin traer | Changes not pulled |

## Checklist
- [ ] Captura de Figma real, legible, con el árbol de Quest.
- [ ] Pestaña Figma activa, con el logo de Figma en cada componente.
- [ ] Líneas solo desde los layers que son componentes; los contenedores y textos, sin línea.
- [ ] Los nombres coinciden letra por letra entre Figma y Fleet.
- [ ] `npm run check` pasa; `npm run shot` y `npm run capture` en es y en.
