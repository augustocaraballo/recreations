# El archivo de Figma del mes de Pro

Lo que hay que armar en Figma para `c1-espejo-de-variables` y `c1-auditoria-de-layers`, y
lo que tiene que coincidir con `c1-instanciar-y-cambiar-banco` (ya grabada). Fuentes:
las tres specs, `tokens/`, `src/data/fleet.ts` (`styleGroups`), `src/bank/bank.css`,
`products/app-banco.md` §1, §4, §6 y §7, y `DECISIONS.md`.

Estado: ✅ hecho o decidido · 🟡 propuesta o pendiente de Augusto.

## Regla nueva (31 oct 2026, Augusto)
**El fondo de página y los backgrounds son #FFFFFF en los tres modos**, como en las
recreaciones. Revisado: ningún archivo de `tokens/` dice otra cosa, así que no se cambió
nada ahí. El #F1FDF9 de Norte es `brand-0` (el paso más claro de la escala), no `page`:
en `app-banco.md` §1 y en `bank.css`, `page` ya es blanco en todos los bancos (DECISIONS,
25 oct). `palette/background/default` es #FFFFFF en los tres modos.

## Origen de las filas de la pestaña Variables
- **`styles`**: `styleGroups` en `src/data/fleet.ts:203`, pintado por
  `src/pieces/c1-instanciar-y-cambiar-banco/VariablesTab.tsx`. Solo trae Norte y
  Cardinal; **Default no tiene valores** en el código (elegirlo no cambia nada, DECISIONS
  29 oct).
- **`data`**: **no existe en `src/`**. El select de Colección solo lista `styles`. Las
  filas de `data` están solo en `pieces/c1-espejo-de-variables.md`.
- Modos: "Default" sale de `t.fleet.flowView.variables.defaultMode`; "Banco Norte" y
  "Banco Cardinal", de `banks` en `src/data/app-banco.ts`.

## 1. Colección `styles`
Rutas como las crea Figma (cada `/` es un grupo). Nombres de MUI, sin traducir. La
pestaña muestra las rutas partidas: el grupo (`palette / primary`) como fila y la
variable por su último tramo (`main`, `h1/fontFamily`).

**Cómo era en Datamart ✅** (Augusto, 31 oct):
- `styles` sigue la estructura del tema de MUI lo más fiel posible. `data` es solo texto
  que se renderiza; todo lo demás va a `styles`, también los números (radios, pesos,
  alturas).
- Variables sueltas sin grupo (`divider`), grupos por tipo de token (`palette`,
  `typography`, `shape`) y grupos por componente, los más usados (`button`, `input`),
  cada uno con sus colores, su tipografía y su propio `borderRadius`. Hay un radio por
  componente o elemento.
- **Ninguna variable apunta a otra:** todo va escrito a mano, aunque se repita
  (`button/borderRadius` = `shape/buttonRadius`).
- **Orden:** primero los grupos que muestra la pestaña grabada (`palette`, `typography`,
  `shape`), con las mismas llaves, orden y valores; después lo nuevo. Así el video es una
  vista parcial correcta del archivo. 32 variables.

### 1.1 Lo que muestra la pestaña (sin cambios)

| Ruta | Tipo en Figma | Default | Banco Norte | Banco Cardinal |
| --- | --- | --- | --- | --- |
| `palette/primary/main` | Color | #2B96D3 | #008668 | #B33F76 |
| `palette/primary/dark` | Color | #187DB8 | #006D52 | #95295F |
| `palette/primary/light` | Color | #63B8EF 🟡 | #23AA8A | #DA6399 |
| `palette/primary/contrastText` | Color | #FFFFFF | #FFFFFF | #FFFFFF |
| `palette/background/default` | Color | #FFFFFF | #FFFFFF | #FFFFFF |
| `palette/text/primary` | Color | #222432 | #222432 | #222432 |
| `typography/h1/fontFamily` | String | Poppins | Manrope | Source Serif 4 |
| `typography/body1/fontFamily` | String | Poppins | Manrope | IBM Plex Sans |
| `shape/borderRadius` | Number | 8 | 12 | 4 |
| `shape/buttonRadius` | Number | 8 | 999 | 4 |

### 1.2 Lo que no muestra la pestaña (después de `shape`)
| Ruta | Tipo en Figma | Default | Banco Norte | Banco Cardinal |
| --- | --- | --- | --- | --- |
| `divider` | Color | #DCDFEE | #DCDFEE | #DCDFEE |
| `button/backgroundColor` | Color | #2B96D3 | #008668 | #B33F76 |
| `button/backgroundColorHover` | Color | #187DB8 | #006D52 | #95295F |
| `button/color` | Color | #FFFFFF | #FFFFFF | #FFFFFF |
| `button/fontFamily` | String | Poppins | Manrope | IBM Plex Sans |
| `button/fontSize` | Number | 16 | 16 | 16 |
| `button/fontWeight` | Number | 600 | 600 | 600 |
| `button/height` | Number | 48 | 48 | 40 |
| `button/borderRadius` | Number | 8 | 999 | 4 |
| `input/color` | Color | #222432 | #222432 | #222432 |
| `input/labelColor` | Color | #515466 | #515466 | #515466 |
| `input/adornmentColor` | Color | #2B96D3 | #008668 | #B33F76 |
| `input/borderColor` | Color | #B8BDD1 | #B8BDD1 | #B8BDD1 |
| `input/borderColorFocused` | Color | #63B8EF 🟡 | #23AA8A | #DA6399 |
| `input/fontFamily` | String | Poppins | Manrope | IBM Plex Sans |
| `input/fontSize` | Number | 16 | 16 | 16 |
| `input/height` | Number | 48 | 48 | 48 |
| `input/borderRadius` | Number | 8 | 12 | 4 |
| `card/backgroundColor` 🟡 | Color | #FFFFFF | #FFFFFF | #FFFFFF |
| `card/borderColor` 🟡 | Color | #DCDFEE | #DCDFEE | #DCDFEE |
| `card/borderRadius` 🟡 | Number | 12 | 16 | 4 |
| `card/padding` 🟡 | Number | 16 | 16 | 16 |

- **`card` es recreación 🟡:** no hay recuerdo de cómo era en Datamart. Propuesta fiel a
  MUI (`MuiCard`, variante outlined) con la card de `app-banco.md` §3.
- **`input/adornmentColor`** es el prefijo +56 del teléfono (`InputAdornment` en MUI).
- **Radios de controles · botón · card:** Default 8 · 8 · 12; Norte 12 · 999 · 16;
  Cardinal 4 · 4 · 4 (Augusto, 31 oct: se mantiene 4, no 0, porque es lo que muestra la
  pestaña grabada, `bank.css` y `app-banco.md` §7.1).
- `button/height` de Default es 48: el mismo mapeo que Norte.
- **Sin `fontSize` ni `fontWeight` del título** (24/32 700; 28/36 600): irían en
  `typography/h1`, y agregar llaves a un grupo de la pestaña cambia lo grabado.

- **Default ✅** (Augusto, decisión del 19 oct): la marca de Fleet, sky, sin banco, con el
  mismo mapeo que Norte. Radios de Default: controles 8, botón 8, tarjetas 12 (tarjetas no
  está en `styles`).
- **`dark` de Default es #187DB8**, no #0073A9: sky 6 cambió de #0073A9 a #187DB8 el
  21 oct (DECISIONS, "Botón primario más claro") y así está en
  `tokens/recreaciones-primitivos.tokens.json` y `DESIGN.md`. Si querías el valor viejo,
  dime y lo cambio.
- **`light` de Default 🟡**: en Norte y Cardinal `light` es el paso 5 (`accent`), pero en
  Default el paso 5 ya es `main`, así que va a sky 4.
- La pestaña escribe los radios como "12 px"; en Figma son el número 12.

Archivos para importar: `tokens/figma/styles-default.tokens.json`,
`styles-banco-norte.tokens.json` y `styles-banco-cardinal.tokens.json`. Formato DTCG
de Figma (igual que `recreaciones-primitivos`): colores con `colorSpace`, `components` y
`hex`; `com.figma.modeName` con el nombre del modo; scopes `FONT_FAMILY` y
`CORNER_RADIUS`, `FONT_SIZE`, `FONT_WEIGHT`, `WIDTH_HEIGHT` y `GAP`; `codeSyntax.WEB` con
la variable de `bank.css` (o de `DESIGN.md` para los grises), salvo `input/height` y
`card/padding`, que no tienen. Las mismas 32 llaves en los tres.

## 2. Colección `data`
Textos de cada nodo de texto, agrupados por producto › Screen › Form › campo. Solo lo que
muestran las specs: el grupo **`BusinessChecking / ScreenRegister`** (el que va
seleccionado en los dos lados de `c1-espejo-de-variables`). Tipo String.

| Ruta (dentro de `BusinessChecking/ScreenRegister/`) | Default 🟡 | Banco Norte | Banco Cardinal |
| --- | --- | --- | --- |
| `Header/title` | Register your business | Registra tu empresa | Registre su empresa |
| `Header/description` | We'll use these details to verify your business. | Usaremos estos datos para validar tu empresa y crear tu cuenta. | Usaremos estos datos para validar su empresa y crear su cuenta. |
| `FormRegister/BusinessRut/label` | Business ID | RUT de la empresa | RUT de la empresa |
| `FormRegister/ApplicantName/label` | Applicant name | Nombre del solicitante | Nombre del solicitante |
| `FormRegister/ApplicantRut/label` | Applicant ID | RUT del solicitante | RUT del solicitante |
| `FormRegister/Phone/prefix` | +1 | +56 | +56 |
| `FormRegister/Phone/label` | Mobile phone | Teléfono celular | Teléfono celular |
| `FormRegister/Email/label` | Email | Correo electrónico | Correo electrónico |
| `FormRegister/Consent/text` | I agree to the processing of my personal data. | Acepto el tratamiento de mis datos personales. | Acepto el tratamiento de mis datos personales. |
| `FormRegister/ButtonContinue/label` | Continue | Continuar | Continuar |

- Fila destacada: `FormRegister/ButtonContinue/label`.
- Árbol del sidebar de grupos en Figma: `BusinessChecking` › `ScreenRegister`
  (seleccionado) › `Header`, `FormRegister` › `BusinessRut`, `ApplicantName`,
  `ApplicantRut`, `Phone`, `Email`, `Consent`, `ButtonContinue`.
- Default sigue siendo 🟡 en la spec (inglés sin país). No generé JSON de `data`: no lo
  pediste.

## 3. De qué token sale cada valor de `styles`
| Variable | Token de marca (`app-banco.md`, `bank.css`) | Default (primitivos de Fleet) |
| --- | --- | --- |
| `palette/primary/main` | `primary` = brand 6 | sky 5 |
| `palette/primary/dark` | `primary-hover` = brand 7 | sky 6 |
| `palette/primary/light` | `accent` = brand 5 | sky 4 🟡 |
| `palette/primary/contrastText` | `on-primary` (blanco) | `white` |
| `palette/background/default` | `page` (blanco) | `white` / gray 0 |
| `palette/text/primary` | **ninguno de marca**: gray 9 de `DESIGN.md` (primitivo de Fleet, `Color/gray/9`) | gray 9 |
| `typography/h1/fontFamily` | `font-title` | `Font/Family Sans` (Poppins) |
| `typography/body1/fontFamily` | `font-text` | `Font/Family Sans` (Poppins) |
| `shape/borderRadius` | `radius-control` | `Radius/sm` (8) |
| `shape/buttonRadius` | `radius-button` | `Radius/sm` (8) |
| `button/*` | `primary`, `primary-hover`, `on-primary`, `font-text`, `button` (16, 600), `button-height`, `radius-button` | igual que Norte, con sky |
| `input/*` | `font-text`, `accent` (foco), `primary` (prefijo), `radius-control`; alto 48 de §3 | igual que Norte, con sky |
| `card/*` | `page`, `radius-card`; relleno 16 de §3 | `Radius/md` (12) |

**No salen de ningún token de marca:** `palette/text/primary`, `divider` (gray 3),
`input/color` (gray 9), `input/labelColor` (gray 7), `input/borderColor` (gray 4) y
`card/borderColor` (gray 3): neutros compartidos de `DESIGN.md`.

## 4. Otras diferencias entre tokens y pestaña
1. **`tokens/` solo tiene los primitivos de Fleet.** Los tokens de Norte y Cardinal viven
   en `bank.css` y `app-banco.md`, no en `tokens/`. Los nuevos JSON de `tokens/figma/`
   son la primera versión en JSON de la marca de los bancos (solo lo que muestra
   `styles`).
2. **La pestaña muestra 10 de las 32 variables de `styles`** (§1.1). Siguen fuera del
   archivo: escala `brand-0…9`, `primary-pressed`, `subtle-bg/border/text`, `link`,
   `radius-mark` (4, 2) y tamaño y peso del título.
3. **`shape/borderRadius` es el radio de controles**, no el de cards: en Norte da 12 y
   `card/borderRadius`, 16.
4. **Default sin valores en el código.** La pestaña de la pieza grabada no los muestra;
   la de Figma sí. No afecta a `c1-espejo-de-variables`, que muestra `data` en Cardinal.
5. **`data` no está en `src/`.** Para el lado de Fleet de `c1-espejo-de-variables` hay
   que agregar la colección al select y sus filas (es trabajo de esa pieza).
6. **Encabezado de la tabla:** `c1-espejo-de-variables` dice "Valor por defecto"; la
   ronda 1 de la estrella lo cambió a "Por defecto" (manda la ronda 1).
7. **Tres Default distintos en inglés:** en `data`, "Business ID" / "Applicant ID" (sin
   país); en la traducción de la app (`app-banco.md` §6), "Business RUT" / "Applicant
   RUT", y la descripción termina en "…and open your account.". Es a propósito (Default
   no tiene país), pero Default sigue 🟡.
8. **Mayúsculas:** los layers son `Title` y `Description`; las variables,
   `Header/title` y `Header/description`. En los campos, el layer es el componente
   (`BusinessRut`) y la variable cuelga de él (`…/BusinessRut/label`).

## 5. Lo que tiene que existir en Figma
### Archivo central (librería): "Design System" 🟡 nombre
- Colecciones `data` y `styles`, con los modos **Default · Banco Norte · Banco Cardinal**
  en ese orden (el mismo del select de Fleet).
- Componentes de la app, con estos nombres de layer exactos:

| Componente | Tipo en Fleet | Contiene |
| --- | --- | --- |
| `ScreenRegister` | Screen | `Main`, `SidebarBrand` |
| `Stepper` | Basic | |
| `FormRegister` | Compuesto | los 7 de abajo |
| `BusinessRut` | Basic | `Input` |
| `ApplicantName` | Basic | `Input` |
| `ApplicantRut` | Basic | `Input` |
| `Phone` | Basic | `Input` |
| `Email` | Basic | `Input` |
| `Consent` | Basic | `Checkbox` |
| `ButtonContinue` | Basic | |
| `SidebarBrand` | Compuesto | |
| `Input` | Basic | |
| `Checkbox` | Basic | |

### Árbol de `ScreenRegister` (para `c1-auditoria-de-layers`) ✅
```
ScreenRegister            (componente)
  Main                    (frame)
    Stepper               (instancia)
    Content               (frame)
      Header              (frame)
        Title             (texto)  → data …/Header/title
        Description       (texto)  → data …/Header/description
      FormRegister        (instancia)
        BusinessRut       (instancia) › Input     → …/BusinessRut/label
        ApplicantName     (instancia) › Input     → …/ApplicantName/label
        ApplicantRut      (instancia) › Input     → …/ApplicantRut/label
        Phone             (instancia) › Input     → …/Phone/prefix y …/Phone/label
        Email             (instancia) › Input     → …/Email/label
        Consent           (instancia) › Checkbox  → …/Consent/text
        ButtonContinue    (instancia)             → …/ButtonContinue/label
  SidebarBrand            (instancia)
```
- Sin línea en la pieza (no son componentes): `Main`, `Content`, `Header`, `Title`,
  `Description`.
- Colores, fuentes, radios y alturas ligados a `styles` (botón: `button/*`; inputs:
  `input/*`; cajas del checkbox y cards: `card/*`; título: `typography/h1/fontFamily`;
  textos: `typography/body1/fontFamily`, `palette/text/primary`; fondo:
  `palette/background/default`).
- Captura: panel de layers expandido hasta `FormRegister` y sus hijos, `ScreenRegister`
  sin seleccionar → `src/assets/figma/layers-screen-register.png`.

### Ventana de variables (para `c1-espejo-de-variables`)
Colección `data`, tres modos lado a lado, grupo `BusinessChecking/ScreenRegister`
seleccionado y abierto → `src/assets/figma/variables-data.png`.

### Las otras 7 pantallas (para coherencia con `c1-instanciar-y-cambiar-banco`) 🟡
La galería de la estrella muestra 8 nombres: `ScreenRegister`, `ScreenOtp`,
`ModalOtpError`, `ScreenEvaluation`, `ModalEvaluationError`, `ScreenOffer`,
`ScreenDocuments`, `ScreenConfirmation`. Ninguna pieza captura las otras 7 en Figma; si se
crean, con estos nombres exactos.
