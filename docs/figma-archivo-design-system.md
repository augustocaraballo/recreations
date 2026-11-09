# Multibrand Design System: extracción para Figma

Reporte del 8 nov 2026, con los JSON de tokens en §2 y §3. Reemplaza el del 31 oct (la colección de 32 variables, sus
`codeSyntax` y el Default de `data` en inglés quedaron superados). Solo extrae y reporta:
no cambia código. Con esto se escriben los JSON DTCG de `styles` y `data`.

Estado: ✅ medido o en la spec · 🟡 propuesta de Claude · ❓ pregunta para Augusto.

**Fuente de los valores:** el código vivo (`src/bank/bank.css`, `src/bank/ui/*`,
`src/bank/layout/ScreenLayout.tsx`, `src/bank/screens/index.tsx`, `src/i18n/es.ts`) y una
medición en Chrome (Playwright, `channel: 'chrome'`, `getComputedStyle`) de
`/c1-portadas?rec=1&screen=…&bank=…`, la vista de portada que se publicó en
`mi-portafolio` (`public/media/case-1/c1-portada.mp4`).

**Las pantallas publicadas** son la **vista de portada**: 800 × 800, solo el `Main`, sin
`SidebarBrand`, con Continuar activo. Combinaciones publicadas (`covers.ts`): Register en
D · N · C, Otp en N · C, Evaluation en C · D. **Otp en Default y Evaluation en Norte no
están publicadas**: las medí cambiando `data-bank` en la página (mismo CSS, mismos nombres).

Sigue vigente del 31 oct: fondos #FFFFFF en los tres modos; Default = marca de Fleet (sky,
Poppins, radios 8 · 8 · 12); Cardinal con radio 4 (no 0); el árbol de Quest de
`ScreenRegister`.

---

## 1. Valores que renderizan hoy las 3 pantallas

Iguales en las tres pantallas y los tres modos salvo donde se indica. D = Default,
N = Banco Norte, C = Banco Cardinal. `letter-spacing` es `normal` (0) en todo.

### 1.1 Lo que cambia con la marca
| Elemento | Propiedad | D | N | C |
| --- | --- | --- | --- | --- |
| Botón primario (`ButtonContinue`) | fondo | #2B96D3 | #008668 | #B33F76 |
| | texto | #FFFFFF | #FFFFFF | #FFFFFF |
| | radio | 8 | 999 | 4 |
| | alto | 48 | 48 | 40 |
| | padding (Y derivado del alto · X) | 12 · 24 | 12 · 24 | 8 · 24 |
| Botón secundario (Otp, "Cambiar número") | radio · alto | 8 · 48 | 999 · 48 | 4 · 40 |
| Enlace del checkbox, prefijo +56 | texto | #2B96D3 | #008668 | #B33F76 |
| Stepper, segmento hecho/actual | fondo | #63B8EF | #23AA8A | #DA6399 |
| Stepper, segmentos (todos) | radio | 4 | 4 | 2 |
| Cuadrito del checkbox | radio | 4 | 4 | 2 |
| Input, dígito OTP, caja del checkbox | radio | 8 | 12 | 4 |
| Card (Evaluation, "Empresa verificada") | radio | 12 | 16 | 4 |
| Input con foco (no se ve en las capturas) | borde | #63B8EF | #23AA8A | #DA6399 |
| Botón primario hover (no se ve) | fondo | #187DB8 | #006D52 | #95295F |
| ❓ Círculo del ícono de Otp (80 px) | fondo | #E2F3FF | **#DFF9EF** (jade claro) | **#FFE7F4** (frambuesa claro) |
| ❓ Ícono `DeviceMobile` de Otp | color | #004567 | #00563F | #78194A |
| Título (`Title`) | familia · tamaño/alto · peso | Poppins · 24/32 · 600 | Manrope · 24/32 · 700 | Source Serif 4 · 28/36 · 600 |
| Todo el resto del texto | familia | Poppins | Manrope | IBM Plex Sans |

### 1.2 Lo que no cambia con la marca
| Elemento | Propiedad | Valor (D = N = C) |
| --- | --- | --- |
| Página (`ScreenLayout`), inputs, dígitos OTP, card, parche del label, cuadrito del checkbox, botón secundario | fondo | #FFFFFF |
| ❓ Caja de cada checkbox | fondo | **#F6F7FE** (gray 1) |
| Título, texto de checkbox, valor del input, "Empresa verificada", texto del botón secundario | texto | #222432 (gray 9) |
| Descripción, label del input, stepper, "¿No te llegó?", línea de la empresa, ícono ojo | texto | #515466 (gray 7) |
| "Reenviar código en 0:30" | texto | #65697C (gray 6) |
| Ícono check de Evaluation (`CheckCircle` fill) | color | #0C874D (green 6) |
| Input, dígito OTP, cuadrito del checkbox, botón secundario | borde | 1 px #B8BDD1 (gray 4) |
| Card | borde | 1 px #DCDFEE (gray 3) |
| Stepper, segmento pendiente | fondo | #DCDFEE (gray 3) |
| Descripción, valor y label del input, línea de la empresa | tamaño/alto · peso | 16/24 · 400 |
| Stepper, checkbox, "¿No te llegó?" / reenviar | tamaño/alto · peso | 14/20 · 400 |
| "Empresa verificada" | tamaño/alto · peso | 14/20 · 600 |
| Texto de botones | tamaño/alto · peso | 16/24 · 600 |
| Input | alto · padding X | 48 · 16 |
| Dígito OTP | tamaño | 56 × 64 |
| Caja del checkbox, card | padding | 16 |
| Main | padding | 40 · 120 |

**Paddings que dependen de la marca:** solo el Y del botón (sale del alto 48/40; el código
fija el alto, no el padding). Ningún otro.

**Fondos de color ❓:** dos superficies no son #FFFFFF: la caja del checkbox (gray 1, igual
en los tres modos, en Register y Evaluation) y el círculo del ícono de Otp (`subtle-bg`:
jade claro en Norte, frambuesa claro en Cardinal, sky 1 en Default). ¿Se quedan, pasan a
blanco o se les da variable?

### 1.3 Tokens del repo que no se ven en las 3 pantallas
- `bank.css`: `brand-0`, `brand-2`, `brand-4`, `brand-9` (sueltos); `primary-hover`,
  `primary-pressed` (estados); `subtle-border`; `link`; `--bank-photo` y su posición;
  `text-bank-subtitle` (18/26; Offer, Terminals y modales); `text-bank-small` como label
  flotante subido (solo con foco).
- Escalas de Fleet no usadas por la app: royal, red, yellow; orange solo en los modales;
  green solo el paso 6; sky solo vía Default.
- Estados no capturados: botón deshabilitado (fondo gray 3, texto gray 6), foco del input.
- `SidebarBrand`: no sale en la vista de portada (fondo brand 7, foto sobre brand 6,
  texto blanco, divisor blanco 25 %, pasos en brand 1).

---

## 2. Colección `styles` (121 variables)

Los JSON del 8 nov: `tokens/figma/styles-default|banco-norte|banco-cardinal.tokens.json`,
mismas llaves en los tres, `com.figma.modeName` "Default", "Banco Norte" y "Banco
Cardinal". Formato DTCG del 31 oct (color con `colorSpace`, `components`, `alpha`, `hex`).
Escritos a mano: ninguna variable apunta a otra. Reemplazan los de 32 llaves del 31 oct.

**Total: 121** = palette 6 × 4 = 24 · text 3 · action 5 · grey 10 · sin grupo 2
(`divider`, `background`) · typography 13 × 5 = 65 · shape 1 · button 5 · input 3 · card 1
· checkbox 1 · stepper 1.

**Extensiones de cada variable:**
- `com.figma.codeSyntax` WEB = `var(--<ruta con guiones>)`, con las mayúsculas de la ruta
  (`palette/primary/contrastText` → `var(--palette-primary-contrastText)`).
- `com.figma.scopes`, nunca `ALL_SCOPES`:
  - fondos: `FRAME_FILL` y `SHAPE_FILL`;
  - texto: `TEXT_FILL`;
  - bordes: `STROKE_COLOR`;
  - la escala `grey`: las cuatro anteriores;
  - radios: `CORNER_RADIUS`;
  - paddings: `GAP`;
  - en tipografía, la de cada propiedad: `FONT_FAMILY`, `FONT_SIZE`, `FONT_WEIGHT`,
    `LINE_HEIGHT` y `LETTER_SPACING`.

**Decisiones de Augusto (8 nov):**
- **Título:** `typography/h1`.
- **Stepper:** `palette/primary/light`.
- **Caja del checkbox:** `palette/grey/100`, que en Default es gray 2 (#EDF0FA). Hoy las
  pantallas aprobadas la pintan gray 1 (#F6F7FE); el cambio vale solo para las rutas
  `/figma`.
- **`palette/grey`:** los valores que dio Augusto.
- **Textos y bordes:** siguen con los grises de Fleet de hoy, iguales en los tres modos.
- **Lo que las pantallas no usan:** sale de los primitivos del repo y va marcado 🟡.

**Tipografía sin uso en las pantallas** (Augusto, 8 nov, todas 🟡). No cambian las que
usan las pantallas: `h1`, `body1`, `body2`, `subtitle2` y `button`.
- **`h2` a `h6`:** 22/30, 20/28, 18/26, 16/24 y 14/20, con la familia y el peso del
  título de cada banco: Poppins 600, Manrope 700 y Source Serif 4 600.
- **`subtitle1`:** 16/24, familia de texto, peso 500. **El peso 500 no está cargado** en
  ninguna de las tres familias de texto (`main.tsx` carga Poppins 400/600, Manrope
  400/600/700 e IBM Plex Sans 400/600). Para usarlo en una ruta `/figma` hay que agregar
  `@fontsource/*/500.css`.
- **`caption`:** 12/16, familia de texto, peso 400.
- **`overline`:** 12/16, familia de texto, peso 600, `letterSpacing` 1.
- **`letterSpacing`:** 0 en todas las demás.

**Mi lectura** de las dos variables nuevas de radio:
- `checkbox/borderRadius` es el **cuadrito** del checkbox (`radius-mark`, 4 · 4 · 2). La
  caja que lo contiene ya usa `shape/borderRadius`.
- `stepper/borderRadius` es el de cada segmento del stepper.

| Variable | Tipo | Default | Banco Norte | Banco Cardinal | |
| --- | --- | --- | --- | --- | --- |
| `palette/primary/main` | color | #2B96D3 | #008668 | #B33F76 |  |
| `palette/primary/light` | color | #63B8EF | #23AA8A | #DA6399 |  |
| `palette/primary/dark` | color | #187DB8 | #006D52 | #95295F |  |
| `palette/primary/contrastText` | color | #FFFFFF | #FFFFFF | #FFFFFF |  |
| `palette/secondary/main` | color | #393C4C | #393C4C | #393C4C | 🟡 |
| `palette/secondary/light` | color | #65697C | #65697C | #65697C | 🟡 |
| `palette/secondary/dark` | color | #222432 | #222432 | #222432 | 🟡 |
| `palette/secondary/contrastText` | color | #FFFFFF | #FFFFFF | #FFFFFF | 🟡 |
| `palette/error/main` | color | #B73031 | #B73031 | #B73031 | 🟡 |
| `palette/error/light` | color | #D74745 | #D74745 | #D74745 | 🟡 |
| `palette/error/dark` | color | #98171E | #98171E | #98171E | 🟡 |
| `palette/error/contrastText` | color | #FFFFFF | #FFFFFF | #FFFFFF | 🟡 |
| `palette/warning/main` | color | #C76410 | #C76410 | #C76410 | 🟡 |
| `palette/warning/light` | color | #E67A2A | #E67A2A | #E67A2A | 🟡 |
| `palette/warning/dark` | color | #A65002 | #A65002 | #A65002 | 🟡 |
| `palette/warning/contrastText` | color | #FFFFFF | #FFFFFF | #FFFFFF | 🟡 |
| `palette/info/main` | color | #187DB8 | #187DB8 | #187DB8 | 🟡 |
| `palette/info/light` | color | #2B96D3 | #2B96D3 | #2B96D3 | 🟡 |
| `palette/info/dark` | color | #09608E | #09608E | #09608E | 🟡 |
| `palette/info/contrastText` | color | #FFFFFF | #FFFFFF | #FFFFFF | 🟡 |
| `palette/success/main` | color | #0C874D | #0C874D | #0C874D |  |
| `palette/success/light` | color | #2BA162 | #2BA162 | #2BA162 | 🟡 |
| `palette/success/dark` | color | #046D3D | #046D3D | #046D3D | 🟡 |
| `palette/success/contrastText` | color | #FFFFFF | #FFFFFF | #FFFFFF | 🟡 |
| `palette/text/primary` | color | #222432 | #222432 | #222432 |  |
| `palette/text/secondary` | color | #515466 | #515466 | #515466 |  |
| `palette/text/disabled` | color | #65697C | #65697C | #65697C |  |
| `palette/action/active` | color | #515466 | #515466 | #515466 |  |
| `palette/action/hover` | color | #F6F7FE | #F6F7FE | #F6F7FE | 🟡 |
| `palette/action/selected` | color | #E2F3FF | #DFF9EF | #FFE7F4 | 🟡 |
| `palette/action/disabled` | color | #65697C | #65697C | #65697C | 🟡 |
| `palette/action/disabledBackground` | color | #DCDFEE | #DCDFEE | #DCDFEE | 🟡 |
| `palette/grey/50` | color | #F6F7FE | #F2FAF6 | #FDF5F8 | 🟡 |
| `palette/grey/100` | color | #EDF0FA | #E8F4EF | #F9EDF1 |  |
| `palette/grey/200` | color | #DCDFEE | #D3E5DE | #ECDBE1 | 🟡 |
| `palette/grey/300` | color | #B8BDD1 | #ADC4BB | #CEB7BF | 🟡 |
| `palette/grey/400` | color | #9BA0B7 | #8DA99E | #B399A2 | 🟡 |
| `palette/grey/500` | color | #65697C | #597067 | #79636B | 🟡 |
| `palette/grey/600` | color | #515466 | #455B53 | #634F56 | 🟡 |
| `palette/grey/700` | color | #393C4C | #2E423B | #49373E | 🟡 |
| `palette/grey/800` | color | #222432 | #182923 | #302026 | 🟡 |
| `palette/grey/900` | color | #141623 | #0A1B15 | #211218 | 🟡 |
| `divider` | color | #DCDFEE | #DCDFEE | #DCDFEE |  |
| `background` | color | #FFFFFF | #FFFFFF | #FFFFFF |  |
| `typography/h1/fontFamily` | string | Poppins | Manrope | Source Serif 4 |  |
| `typography/h1/fontSize` | number | 24 | 24 | 28 |  |
| `typography/h1/fontWeight` | number | 600 | 700 | 600 |  |
| `typography/h1/lineHeight` | number | 32 | 32 | 36 |  |
| `typography/h1/letterSpacing` | number | 0 | 0 | 0 |  |
| `typography/h2/fontFamily` | string | Poppins | Manrope | Source Serif 4 | 🟡 |
| `typography/h2/fontSize` | number | 22 | 22 | 22 | 🟡 |
| `typography/h2/fontWeight` | number | 600 | 700 | 600 | 🟡 |
| `typography/h2/lineHeight` | number | 30 | 30 | 30 | 🟡 |
| `typography/h2/letterSpacing` | number | 0 | 0 | 0 | 🟡 |
| `typography/h3/fontFamily` | string | Poppins | Manrope | Source Serif 4 | 🟡 |
| `typography/h3/fontSize` | number | 20 | 20 | 20 | 🟡 |
| `typography/h3/fontWeight` | number | 600 | 700 | 600 | 🟡 |
| `typography/h3/lineHeight` | number | 28 | 28 | 28 | 🟡 |
| `typography/h3/letterSpacing` | number | 0 | 0 | 0 | 🟡 |
| `typography/h4/fontFamily` | string | Poppins | Manrope | Source Serif 4 | 🟡 |
| `typography/h4/fontSize` | number | 18 | 18 | 18 | 🟡 |
| `typography/h4/fontWeight` | number | 600 | 700 | 600 | 🟡 |
| `typography/h4/lineHeight` | number | 26 | 26 | 26 | 🟡 |
| `typography/h4/letterSpacing` | number | 0 | 0 | 0 | 🟡 |
| `typography/h5/fontFamily` | string | Poppins | Manrope | Source Serif 4 | 🟡 |
| `typography/h5/fontSize` | number | 16 | 16 | 16 | 🟡 |
| `typography/h5/fontWeight` | number | 600 | 700 | 600 | 🟡 |
| `typography/h5/lineHeight` | number | 24 | 24 | 24 | 🟡 |
| `typography/h5/letterSpacing` | number | 0 | 0 | 0 | 🟡 |
| `typography/h6/fontFamily` | string | Poppins | Manrope | Source Serif 4 | 🟡 |
| `typography/h6/fontSize` | number | 14 | 14 | 14 | 🟡 |
| `typography/h6/fontWeight` | number | 600 | 700 | 600 | 🟡 |
| `typography/h6/lineHeight` | number | 20 | 20 | 20 | 🟡 |
| `typography/h6/letterSpacing` | number | 0 | 0 | 0 | 🟡 |
| `typography/subtitle1/fontFamily` | string | Poppins | Manrope | IBM Plex Sans | 🟡 |
| `typography/subtitle1/fontSize` | number | 16 | 16 | 16 | 🟡 |
| `typography/subtitle1/fontWeight` | number | 500 | 500 | 500 | 🟡 |
| `typography/subtitle1/lineHeight` | number | 24 | 24 | 24 | 🟡 |
| `typography/subtitle1/letterSpacing` | number | 0 | 0 | 0 | 🟡 |
| `typography/subtitle2/fontFamily` | string | Poppins | Manrope | IBM Plex Sans |  |
| `typography/subtitle2/fontSize` | number | 14 | 14 | 14 |  |
| `typography/subtitle2/fontWeight` | number | 600 | 600 | 600 |  |
| `typography/subtitle2/lineHeight` | number | 20 | 20 | 20 |  |
| `typography/subtitle2/letterSpacing` | number | 0 | 0 | 0 |  |
| `typography/body1/fontFamily` | string | Poppins | Manrope | IBM Plex Sans |  |
| `typography/body1/fontSize` | number | 16 | 16 | 16 |  |
| `typography/body1/fontWeight` | number | 400 | 400 | 400 |  |
| `typography/body1/lineHeight` | number | 24 | 24 | 24 |  |
| `typography/body1/letterSpacing` | number | 0 | 0 | 0 |  |
| `typography/body2/fontFamily` | string | Poppins | Manrope | IBM Plex Sans |  |
| `typography/body2/fontSize` | number | 14 | 14 | 14 |  |
| `typography/body2/fontWeight` | number | 400 | 400 | 400 |  |
| `typography/body2/lineHeight` | number | 20 | 20 | 20 |  |
| `typography/body2/letterSpacing` | number | 0 | 0 | 0 |  |
| `typography/button/fontFamily` | string | Poppins | Manrope | IBM Plex Sans |  |
| `typography/button/fontSize` | number | 16 | 16 | 16 |  |
| `typography/button/fontWeight` | number | 600 | 600 | 600 |  |
| `typography/button/lineHeight` | number | 24 | 24 | 24 |  |
| `typography/button/letterSpacing` | number | 0 | 0 | 0 |  |
| `typography/caption/fontFamily` | string | Poppins | Manrope | IBM Plex Sans | 🟡 |
| `typography/caption/fontSize` | number | 12 | 12 | 12 | 🟡 |
| `typography/caption/fontWeight` | number | 400 | 400 | 400 | 🟡 |
| `typography/caption/lineHeight` | number | 16 | 16 | 16 | 🟡 |
| `typography/caption/letterSpacing` | number | 0 | 0 | 0 | 🟡 |
| `typography/overline/fontFamily` | string | Poppins | Manrope | IBM Plex Sans | 🟡 |
| `typography/overline/fontSize` | number | 12 | 12 | 12 | 🟡 |
| `typography/overline/fontWeight` | number | 600 | 600 | 600 | 🟡 |
| `typography/overline/lineHeight` | number | 16 | 16 | 16 | 🟡 |
| `typography/overline/letterSpacing` | number | 1 | 1 | 1 | 🟡 |
| `shape/borderRadius` | number | 8 | 12 | 4 |  |
| `button/borderRadius` | number | 8 | 999 | 4 |  |
| `button/paddingX` | number | 24 | 24 | 24 |  |
| `button/paddingY` | number | 12 | 12 | 8 |  |
| `button/fontWeight` | number | 600 | 600 | 600 |  |
| `button/borderColor` | color | #B8BDD1 | #B8BDD1 | #B8BDD1 |  |
| `input/borderRadius` | number | 8 | 12 | 4 |  |
| `input/borderColor` | color | #B8BDD1 | #B8BDD1 | #B8BDD1 |  |
| `input/focusColor` | color | #63B8EF | #23AA8A | #DA6399 |  |
| `card/borderRadius` | number | 12 | 16 | 4 |  |
| `checkbox/borderRadius` | number | 4 | 4 | 2 |  |
| `stepper/borderRadius` | number | 4 | 4 | 2 |  |

### 2.1 Empates (mismo valor en el mismo modo)
Ya no traban el vínculo: la prueba del 8 nov mostró que el plugin vincula por el nombre de
la variable CSS, y cada variable tiene la suya. Solo importan si una ruta `/figma` usara un
valor literal, porque entonces el plugin vincula por valor y puede elegir cualquiera.

En los tres modos:
- **#FFFFFF:** `background` y los 6 `contrastText`.
- **#222432:** `text/primary` y `secondary/dark`.
- **#515466:** `text/secondary` y `action/active`.
- **#65697C:** `text/disabled`, `action/disabled` y `secondary/light`.
- **#DCDFEE:** `divider` y `action/disabledBackground`.
- **#B8BDD1:** `button/borderColor` y `input/borderColor`.
- **`primary/light`** con `input/focusColor`.
- **Radios:**
  - `shape/borderRadius` con `input/borderRadius`;
  - `checkbox/borderRadius` con `stepper/borderRadius`.

Solo en Default:
- **Escala `grey`:** coincide con los grises de Fleet, así que se suma a los empates de
  arriba:
  - `grey/50` = `action/hover`;
  - `grey/200` = `divider`;
  - `grey/300` = los dos `borderColor`;
  - `grey/500` = `text/disabled`;
  - `grey/600` = `text/secondary`;
  - `grey/700` = `secondary/main`;
  - `grey/800` = `text/primary`.
- **sky:** `primary/main` = `info/light` y `primary/dark` = `info/main`.
- **Radio de 8:** también `button/borderRadius` = `shape/borderRadius`.

Solo en Cardinal:
- **Radio de 4:** lo comparten `shape`, `button`, `input` y `card`.

En tipografía:
- **Familia:** en Default y Norte la del título es la misma que la del texto.
- **Solo en Default:**
  - `h5` = `button` (Poppins 16/24 600);
  - `h6` = `subtitle2` (Poppins 14/20 600).
  - En Norte no pasa, porque los títulos van en 700. En Cardinal tampoco, porque la
    familia del título es otra.

### 2.2 Ícono de Otp en las rutas `/figma` (Augusto, 8 nov)
Sin variables nuevas:
- **Ícono `DeviceMobile`:** color `palette/primary/main`.
- **Círculo:** fondo `palette/primary/main`, con la capa al **12 % de opacidad**. Es la
  `opacity` del elemento (en Figma, la de la capa), no un color con alfa. Así el fondo
  sigue vinculado a la variable.
- **Diferencia con las pantallas aprobadas:** usan `subtle-bg` y `subtle-text`, que no
  cambian.
- **Al construir:** el círculo tiene que ser una capa hermana del ícono, debajo de él (por
  ejemplo, posición absoluta dentro del frame `Icon`). Si el ícono fuera hijo del
  círculo, la opacidad de la capa también lo aclararía.

### 2.3 Sin variable
- **Altos fijos:**
  - botón (48 · 48 · 40), expresado como `paddingY`;
  - input (48);
  - dígito OTP (56 × 64).
- **Borde de la card:** va a `divider`.

### 2.4 CSS generado
`npm run tokens:css` (`scripts/tokens-css.ts`) escribe `src/figma/tokens.css`:
- **Bloques:** una variable CSS por variable de Figma, en tres bloques
  `[data-mode="default"]`, `[data-mode="banco-norte"]` y `[data-mode="banco-cardinal"]`.
  Cada bloque tiene las 121 de `styles` y las 34 de `data`.
- **Nombre:** sale del `codeSyntax`; si no coincide con la ruta, el script falla.
- **Llaves:** el script falla si difieren entre modos.
- **Unidades:** números en px, salvo `fontWeight`. Los textos van como string CSS.
- **Uso:** no lo importa nadie todavía. Es para las rutas `/figma` futuras; las piezas
  aprobadas siguen con `bank.css`.

**Los exports no cambian:**
- **JS:** idéntico al de antes.
- **CSS:** solo pierde tres definiciones sin uso (`--text-bank-body`, `--text-bank-button`
  y su peso). Tailwind las emitía porque el JSON del 31 oct las nombraba; ninguna regla
  las usa.
- **Escaneo de Tailwind:** `src/system/index.css` excluye `tokens/figma` y el CSS generado,
  porque sus palabras se volvían clases. Bloquea también la clase `overline`, que salía de
  este doc.

### 2.5 Lo que cambia frente al 31 oct
- **Variables que desaparecen:** `shape/buttonRadius`, `palette/background/default`,
  `button/backgroundColor`, `input/labelColor`, `card/padding`, etc.
- **El video publicado:** la pestaña Variables grabada en `c1-instanciar-y-cambiar-banco`
  muestra `palette/background/default` y `shape/buttonRadius`. ❓

## 3. Textos (colección `data`, 34 variables)

**Archivos:** `tokens/figma/data-default|banco-norte|banco-cardinal.tokens.json`.
- **Formato:** variables `string` con scope `TEXT_CONTENT`.
- **Nombre:** la ruta completa, `BusinessChecking/<Screen>/…`.
- **`codeSyntax`:** igual que en `styles`
  (`var(--BusinessChecking-ScreenRegister-FormRegister-ButtonContinue-label)`).
- **Puntos finales 🟡:** agregué `Consent/textEnd` y `AcceptTerms/textEnd` (".") para que
  los tres trozos de cada checkbox tengan variable.

Tabla completa (sin el prefijo `BusinessChecking/`):

| Variable | Tipo | Default | Banco Norte | Banco Cardinal | |
| --- | --- | --- | --- | --- | --- |
| `ScreenRegister/Stepper/label` | string | Paso 1 de 4 · Registro | Paso 1 de 4 · Registro | Paso 1 de 4 · Registro | 🟡 |
| `ScreenRegister/Header/title` | string | Registra tu empresa | Registra tu empresa | Registre su empresa |  |
| `ScreenRegister/Header/description` | string | Usaremos estos datos para validar tu empresa y crear tu cuenta. | Usaremos estos datos para validar tu empresa y crear tu cuenta. | Usaremos estos datos para validar su empresa y crear su cuenta. |  |
| `ScreenRegister/FormRegister/BusinessRut/label` | string | RUT de la empresa | RUT de la empresa | RUT de la empresa |  |
| `ScreenRegister/FormRegister/ApplicantName/label` | string | Nombre del solicitante | Nombre del solicitante | Nombre del solicitante |  |
| `ScreenRegister/FormRegister/ApplicantRut/label` | string | RUT del solicitante | RUT del solicitante | RUT del solicitante |  |
| `ScreenRegister/FormRegister/Phone/prefix` | string | +56 | +56 | +56 |  |
| `ScreenRegister/FormRegister/Phone/label` | string | Teléfono celular | Teléfono celular | Teléfono celular |  |
| `ScreenRegister/FormRegister/Email/label` | string | Correo electrónico | Correo electrónico | Correo electrónico |  |
| `ScreenRegister/FormRegister/Consent/text` | string | Acepto el | Acepto el | Acepto el |  |
| `ScreenRegister/FormRegister/Consent/link` | string | tratamiento de mis datos personales | tratamiento de mis datos personales | tratamiento de mis datos personales | 🟡 |
| `ScreenRegister/FormRegister/Consent/textEnd` | string | . | . | . | 🟡 |
| `ScreenRegister/FormRegister/ButtonContinue/label` | string | Continuar | Continuar | Continuar |  |
| `ScreenOtp/Stepper/label` | string | Paso 1 de 4 · Registro | Paso 1 de 4 · Registro | Paso 1 de 4 · Registro | 🟡 |
| `ScreenOtp/Header/title` | string | Ingresa el código de verificación | Ingresa el código de verificación | Ingrese el código de verificación | 🟡 |
| `ScreenOtp/Header/description` | string | Te enviamos un código de 6 dígitos al +56 9 •••• 4821. | Te enviamos un código de 6 dígitos al +56 9 •••• 4821. | Le enviamos un código de 6 dígitos al +56 9 •••• 4821. | 🟡 |
| `ScreenOtp/FormOtp/Resend/label` | string | ¿No te llegó? | ¿No te llegó? | ¿No le llegó? | 🟡 |
| `ScreenOtp/FormOtp/Resend/countdown` | string | Reenviar código en 0:30 | Reenviar código en 0:30 | Reenviar código en 0:30 | 🟡 |
| `ScreenOtp/FormOtp/ButtonChangeNumber/label` | string | Cambiar número | Cambiar número | Cambiar número | 🟡 |
| `ScreenOtp/FormOtp/ButtonContinue/label` | string | Continuar | Continuar | Continuar | 🟡 |
| `ScreenEvaluation/Stepper/label` | string | Paso 2 de 4 · Evaluación | Paso 2 de 4 · Evaluación | Paso 2 de 4 · Evaluación | 🟡 |
| `ScreenEvaluation/Header/title` | string | Conecta tu empresa con el SII | Conecta tu empresa con el SII | Conecte su empresa con el SII | 🟡 |
| `ScreenEvaluation/Header/description` | string | Con tu clave SII revisamos los antecedentes tributarios de tu empresa. No la guardamos. | Con tu clave SII revisamos los antecedentes tributarios de tu empresa. No la guardamos. | Con su clave SII revisamos los antecedentes tributarios de su empresa. No la guardamos. | 🟡 |
| `ScreenEvaluation/BusinessVerified/title` | string | Empresa verificada | Empresa verificada | Empresa verificada | 🟡 |
| `ScreenEvaluation/BusinessVerified/detail` | string | Panadería Los Almendros · 76.482.193-9 | Panadería Los Almendros · 76.482.193-9 | Panadería Los Almendros · 76.482.193-9 | 🟡 |
| `ScreenEvaluation/FormEvaluation/SiiPassword/label` | string | Clave SII | Clave SII | Clave SII | 🟡 |
| `ScreenEvaluation/FormEvaluation/SiiPassword/showPassword` | string | Mostrar clave | Mostrar clave | Mostrar clave | 🟡 |
| `ScreenEvaluation/FormEvaluation/AuthorizeSii/text` | string | Autorizo la | Autorizo a Banco Norte a | Autorizo a Banco Cardinal a | 🟡 |
| `ScreenEvaluation/FormEvaluation/AuthorizeSii/link` | string | consulta de los antecedentes tributarios | consultar los antecedentes tributarios | consultar los antecedentes tributarios | 🟡 |
| `ScreenEvaluation/FormEvaluation/AuthorizeSii/textEnd` | string | de mi empresa en el SII. | de mi empresa en el SII. | de mi empresa en el SII. | 🟡 |
| `ScreenEvaluation/FormEvaluation/AcceptTerms/text` | string | Acepto las | Acepto las | Acepto las | 🟡 |
| `ScreenEvaluation/FormEvaluation/AcceptTerms/link` | string | condiciones de la evaluación | condiciones de la evaluación | condiciones de la evaluación | 🟡 |
| `ScreenEvaluation/FormEvaluation/AcceptTerms/textEnd` | string | . | . | . | 🟡 |
| `ScreenEvaluation/FormEvaluation/ButtonContinue/label` | string | Continuar | Continuar | Continuar | 🟡 |

Ruta: `BusinessChecking/<Screen>/<Nodo>/<prop>`. Las rutas de Register son las de la spec;
las de Otp y Evaluation son 🟡 (siguen los nombres de §4). **Default usa el texto de Norte**
(tú, +56; `bankDefault` en `es.ts`): reemplaza al Default en inglés del 31 oct, que la
portada publicada no muestra. Las pantallas del banco van solo en español (portadas-assets,
1 nov); `en.ts` tiene la traducción si hiciera falta.

### ScreenRegister
| Ruta | Default = Norte | Cardinal |
| --- | --- | --- |
| `Stepper/label` 🟡 | Paso 1 de 4 · Registro | = |
| `Header/title` | Registra tu empresa | Registre su empresa |
| `Header/description` | Usaremos estos datos para validar tu empresa y crear tu cuenta. | Usaremos estos datos para validar su empresa y crear su cuenta. |
| `FormRegister/BusinessRut/label` | RUT de la empresa | = |
| `FormRegister/ApplicantName/label` | Nombre del solicitante | = |
| `FormRegister/ApplicantRut/label` | RUT del solicitante | = |
| `FormRegister/Phone/prefix` | +56 | = |
| `FormRegister/Phone/label` | Teléfono celular | = |
| `FormRegister/Email/label` | Correo electrónico | = |
| `FormRegister/Consent/text` | Acepto el | = |
| `FormRegister/Consent/link` 🟡 | tratamiento de mis datos personales | = |
| `FormRegister/ButtonContinue/label` | Continuar | = |

El consentimiento son 3 trozos en el código (`antes`, enlace, `.`). El 31 oct era una sola
variable `Consent/text`; con el enlace en otro color hacen falta dos (el punto final queda
pegado en el layer). ❓

### ScreenOtp 🟡
| Ruta | Default = Norte | Cardinal |
| --- | --- | --- |
| `Stepper/label` | Paso 1 de 4 · Registro | = |
| `Header/title` | Ingresa el código de verificación | Ingrese el código de verificación |
| `Header/description` | Te enviamos un código de 6 dígitos al +56 9 •••• 4821. | Le enviamos un código de 6 dígitos al +56 9 •••• 4821. |
| `FormOtp/Resend/label` | ¿No te llegó? | ¿No le llegó? |
| `FormOtp/Resend/countdown` | Reenviar código en 0:30 | = |
| `FormOtp/ButtonChangeNumber/label` | Cambiar número | = |
| `FormOtp/ButtonContinue/label` | Continuar | = |

### ScreenEvaluation 🟡
| Ruta | Default | Norte | Cardinal |
| --- | --- | --- | --- |
| `Stepper/label` | Paso 2 de 4 · Evaluación | = | = |
| `Header/title` | Conecta tu empresa con el SII | = | Conecte su empresa con el SII |
| `Header/description` | Con tu clave SII revisamos los antecedentes tributarios de tu empresa. No la guardamos. | = | Con su clave SII revisamos los antecedentes tributarios de su empresa. No la guardamos. |
| `BusinessVerified/title` | Empresa verificada | = | = |
| `BusinessVerified/detail` | Panadería Los Almendros · 76.482.193-9 | = | = |
| `FormEvaluation/SiiPassword/label` | Clave SII | = | = |
| `FormEvaluation/SiiPassword/showPassword` (solo `aria-label`) | Mostrar clave | = | = |
| `FormEvaluation/AuthorizeSii/text` | Autorizo la | Autorizo a Banco Norte a | Autorizo a Banco Cardinal a |
| `FormEvaluation/AuthorizeSii/link` | consulta de los antecedentes tributarios | consultar los antecedentes tributarios | = Norte |
| `FormEvaluation/AuthorizeSii/textEnd` | de mi empresa en el SII. | = | = |
| `FormEvaluation/AcceptTerms/text` | Acepto las | = | = |
| `FormEvaluation/AcceptTerms/link` | condiciones de la evaluación | = | = |
| `FormEvaluation/ButtonContinue/label` | Continuar | = | = |

`BusinessVerified/detail` sale de `src/data/app-banco.ts` (fixture), no de i18n.

---

## 4. Nombres de capas

Nomenclatura de Quest: prefijo solo en `Screen…` y `Form…`; el resto en PascalCase; cada
campo es un componente con el nombre de su lógica que contiene el genérico (`Input`,
`Checkbox`).

### ScreenRegister ✅ (spec) y lo que hay en el DOM
```
ScreenRegister            ← DOM: div sin nombre (raíz de ScreenLayout)
  Main                    ← data-node="Main"
    Stepper               ← data-node="Stepper" (dentro: p y div de 4 span, sin nombre)
    (div sin nombre)      ← centrador flex-1 entre Main y Content: no está en la spec
    Content               ← data-node="Content"
      Header › Title, Description   ← data-node ✅
      FormRegister        ← NO EXISTE en el DOM
        (div sin nombre)  ← columna de los 5 inputs
        BusinessRut … Email ← data-node ✅ (dentro: input y label sin nombre; Phone, span del +56)
        (div sin nombre)  ← envoltorio mt-6 del checkbox
        Consent           ← data-node ✅ (dentro: 2 span y el span del enlace, sin nombre)
        ButtonContinue    ← data-node ✅
  SidebarBrand            ← data-node ✅, pero no está en la vista de portada
```
No existen como capa en el DOM: `Input` y `Checkbox` (el `data-node` del campo va sobre el
propio input/checkbox, no hay un hijo `Input`).

### ScreenOtp 🟡
```
ScreenOtp
  Main
    Stepper
    Content
      Icon                (frame; ❓ por el fondo de color)
      Header › Title, Description
      FormOtp             (instancia)
        OtpCode           (instancia) › OtpDigit ×6
        Resend            (texto, con el tramo de la cuenta regresiva)
        ButtonChangeNumber (instancia)
        ButtonContinue    (instancia)
  SidebarBrand
```
En el DOM solo tienen nombre `Main`, `Stepper`, `Content`, `Header`, `Title` y
`Description`. Sin nombre: el ícono, la fila de 6 dígitos y cada dígito, el párrafo de
reenvío y su span, la fila de botones y los dos botones.

### ScreenEvaluation 🟡
```
ScreenEvaluation
  Main
    Stepper
    Content
      Header › Title, Description
      BusinessVerified    (instancia de Card)
      FormEvaluation      (instancia)
        SiiPassword       (instancia) › Input
        AuthorizeSii      (instancia) › Checkbox
        AcceptTerms       (instancia) › Checkbox
        ButtonContinue    (instancia)
  SidebarBrand
```
En el DOM, sin nombre: la card y sus dos textos, el input de la clave y su botón ojo, el
envoltorio y las dos cajas de checkbox, y el botón.

**Wrappers que saldrían como capas sin nombre** en las tres: el `div` de `BankScope`
(`display: contents`, 0 × 0), la raíz de `ScreenLayout` (debería ser la `Screen…`), el
centrador entre `Main` y `Content`, los envoltorios `mt-6`/`mt-8` y las filas `flex`, y
los hijos internos de Input, Checkbox y Stepper. Además, **`data-node` no le sirve al
plugin** (ver §7).

---

## 5. Cómo están armados hoy los estilos de app-banco

- **Variables CSS por marca:** `[data-bank='default'|'norte'|'cardinal']` define los mismos
  `--bank-*` (escala `brand-0…9`, `primary`, `accent`, `subtle-*`, `link`, `page`,
  familias, peso y tamaño del título, radios, alto del botón, foto).
- **Tailwind v4:** `@theme inline` expone esos nombres como utilidades (`bg-primary`,
  `rounded-control`, `font-bank-title`, `text-bank-title`…). El CSS compilado deja
  `var(--bank-…)` en la regla: `.bg-primary { background-color: var(--bank-primary) }`.
- **Neutros:** utilidades de Fleet (`text-gray-7`, `border-gray-4`, `bg-gray-1`…) →
  `var(--color-gray-N)`, generadas de `tokens/recreaciones-primitivos.tokens.json`.
- **Escala de texto:** title es variable por marca; subtitle, body, small, label y button
  son **literales** en `@theme inline` (compilan a `font-size: 16px`, sin `var()`).
- **Default** apunta su escala a `var(--color-sky-N)` (un nivel más de indirección).

### Hardcodeado
Ningún hex en componentes; los hex están todos en `bank.css` (escalas y `#fff`). Valores
escritos directo en componentes:
| Dónde | Valor |
| --- | --- |
| `bank.css` @theme | tamaños/altos de subtitle 18/26, body 16/24, small 14/20, label 14/20 600, button 16/24 600 |
| `ScreenLayout` | `h-[800px]`, `w-[800px]`/`w-[1280px]`, `px-[120px] py-10`, `max-w-[480px]`, `gap-2`; panel `w-[480px]`, `bg-brand-7`/`bg-brand-6`, `text-white`, `border-white/25`, `p-10` |
| `Stepper` | `h-1`, `gap-1`, `bg-gray-3`, `text-gray-7` |
| `Input` | `h-12`, `px-4`, `gap-2`, `border-gray-4`, `bg-white`; label `bg-white px-1 text-gray-7`, `left-[52px]`/`left-3`; prefijo `w-8`; `duration-150` |
| `Checkbox` | caja `bg-gray-1 p-4 gap-3`; cuadrito `size-5 border-gray-4 bg-white`; `underline-offset-2` |
| `OtpDigit` | `h-16 w-14`, `border-gray-4`, `bg-white` |
| `Card` | `border-gray-3`, `bg-white`, `p-4` |
| `Button` | `min-w-[160px]`, `px-6`; deshabilitado `bg-gray-3 text-gray-6`; secundario `border-gray-4 bg-white text-gray-9` |
| `ScreenOtp` | círculo `size-20 rounded-full`, ícono 40; reenviar `text-gray-6` |
| `ScreenEvaluation` | check 28 `text-green-6`; botón ojo `size-8 -mr-2 text-gray-7`, ícono 20 |
| Márgenes | `mt-6`, `mt-8`, `gap-3`, `gap-4` entre bloques |
| `BankModal` (fuera de las 3) | `bg-gray-9/40`, `w-[440px]`, `bg-orange-1 text-orange-6` |

---

## 6. Dispositivos

- **Desktop:** 1280 × 800 (pantalla completa con `SidebarBrand`) y la vista de portada de
  800 × 800 (solo `Main`). Existen las 3 pantallas (y las otras 8 de la app).
- **Tablet y Mobile: no existen.** `app-banco.md` §2: "La app tiene versión móvil, pero
  solo se construye la de escritorio". El control desktop · tablet · mobile del editor de
  `c1-arbol-espejo-de-layers` es decorativo. Para las variantes `Device = Tablet` y
  `Mobile` falta definir anchos y layout. ❓ No los inventé.

---

## 7. El plugin

Es la **extensión oficial de Chrome "Figma" 1.3.27** (módulo html-to-design: "Capture
design", "Select and capture element"). Leí su código instalado
(`js/h2d_toolbar.js`).

**Variables: por nombre de variable CSS, no por valor.** La captura se hace con
`extractCssVariables: true`. Para cada elemento recorre las hojas de estilo, busca las
declaraciones con `var(--…)` y manda por propiedad el nombre usado (`variableStyles`), más
las heredadas (`inheritedVariables`, para la familia que pone `BankScope`). La ayuda de
Figma dice que el emparejamiento compara ese nombre con el **`codeSyntax` (WEB)** de las
variables y recomienda definirlo para un vínculo exacto. El lado de Figma (cómo resuelve
el formato `var(--x)` frente a `--x`, o dos variables con el mismo `codeSyntax`) **no lo
pude comprobar**: corre en Figma.

**Prueba del 8 nov** (`/figma/prueba-nombres`, hecha por Augusto en Figma):
- **Vínculo:** vincula por el nombre de la variable CSS contra el `codeSyntax` WEB.
  Acepta `var(--x)` y `--x`.
- **Vínculo por valor:** si el elemento no tiene variable CSS, también vincula por valor.
  Por eso las rutas `/figma` no llevan valores literales.
- **Nombres de capa:** salen del `aria-label`; `id` y `title` se ignoran.
- **Auto layout:** flexbox se convierte en auto layout.

Consecuencias para las pantallas de hoy (antes de la prueba):
- Lo que el plugin vería en el botón: `--bank-primary`, `--bank-on-primary`,
  `--bank-radius-button`, `--bank-button-height`, `--bank-font-text`; el tamaño `16px`
  va literal, sin variable.
- Los neutros llegan como `--color-gray-7`, etc.; tendrían que coincidir con el
  `codeSyntax` de `text/secondary`, etc.
- Para que el vínculo sea 1:1, cada variable de Figma necesita su propia variable CSS con
  el mismo nombre que su `codeSyntax`, y el componente tiene que usarla (no un literal ni
  una variable compartida con otra de Figma).

**Nombres de capa: no lo pude comprobar.** Lo que la extensión manda de cada elemento:
`tag`, los atributos de una lista fija (`id`, `role`, `title`, `alt`, `aria-*`, `type`,
`value`, `placeholder`…), el **nombre del componente React** dueño del nodo
(`owningReactComponent`, leído de la fibra de React: `Button`, `Input`, `ScreenLayout`…) y
`data-figma-asset-key`. **No manda `class` ni `data-*`**, así que `data-node` y
`data-name` no llegan a Figma. Cuál de los que sí llegan usa Figma para el nombre (id,
aria-label o componente React) se decide en Figma. Prueba sugerida: una página con un
elemento que tenga `id`, `aria-label` y un componente React con nombres distintos, y ver
cuál sale.

Fuentes: [Turn webpages into editable design layers](https://help.figma.com/hc/en-us/articles/40826832449303-Turn-webpages-into-editable-design-layers), [Before you start](https://help.figma.com/hc/articles/40826832449303).

---

## 8. Rutas de captura `/figma/<Screen>` (8 nov)

**Al 9 nov: el archivo de Figma manda** (TPL - Cuenta corriente + librería Multibrand
Design System; `DECISIONS.md`, 9 nov). Lo de abajo cuenta cómo se capturó el 8 nov. Las
rutas siguen igual; el archivo armado ya no es así:
- **Sin `Body` ni `Container`:** el árbol es `Main > Stepper, Content`. Los forms tienen
  ancho fijo (480 en Desktop y Tablet, 342 en Mobile) y sus instancias van en FILL.
- **`SidebarBrand` es obligatorio** en las tres pantallas:
  - visible en Desktop;
  - oculto (no borrado) en Tablet y Mobile;
  - adentro lleva `Photo > [PhotoNorte, PhotoCardinal]` y `Panel > [title, tagline,
    Steps > Step ×4 > [number, text]]`.
- **El `Stepper`** se ve en los 3 dispositivos y es responsive.
- **`data` tiene 42 variables:** las 34 de §3 más `BusinessChecking/SidebarBrand/`
  (`title`, `tagline`, `steps/1`–`4`, `photoNorte` y `photoCardinal`). Las booleanas
  muestran la foto de cada banco; en Default no hay foto y queda el color primario sólido.
  `src/figma/tokens.css` ya las incluye.
- **El árbol completo** está en `pieces/c1-auditoria-de-layers.md`.

`/figma/<Screen>?device=desktop|tablet|mobile&rec=1`, para `ScreenRegister`,
`ScreenOtp` y `ScreenEvaluation`. Están enlazadas en `/portadas`, en "Design system
(Figma)".
- **Página:** solo la pantalla, sobre #EDEDED, dentro de `#asset` con
  `data-mode="default"`.
- **Código:** `src/figma/` (`Screens.tsx`, `screens.css`, `text.ts`, `routes.ts`). Se
  carga aparte (`lazy`): su CSS y `tokens.css` quedan en un chunk propio y el bundle de
  las piezas aprobadas no los incluye. Tailwind no escanea `src/figma`.

**Reglas que cumple** (las de la prueba del plugin):
- **Nombres:** cada elemento lleva su nombre de capa como `aria-label`. Las únicas
  excepciones son la cuenta regresiva de `Resend`, un tramo dentro del texto, y el
  interior de los SVG.
- **Valores:** cada valor de marca es un `var(--…)` de `tokens.css`. Los literales son
  solo de layout: anchos, altos, gaps y paddings que no son de marca.
- **Layout:** solo flex. No hay grid, ni `position: absolute`, ni wrappers sin nombre.
- **Mismo árbol en los tres dispositivos:** solo cambian los bloques `[data-device]` de
  `screens.css`.
- **Textos:** salen de `tokens/figma/data-default.tokens.json`, así que son idénticos a
  las variables.

**Árbol.** 🟡 = nombre propuesto, que no viene de la spec.
```
Screen…                  (ScreenRegister · ScreenOtp · ScreenEvaluation)
  Main
    Stepper › Label 🟡, Track 🟡 › Segment 🟡 ×4
    Body 🟡              (Augusto: centra el Content en desktop; ya no existe en el archivo, 9 nov)
      Content
        [Otp] Icon › Circle 🟡, DeviceMobile 🟡
        Header › Title, Description
        [Register] FormRegister
          BusinessRut | ApplicantName | ApplicantRut | Email › Input › Label 🟡
          Phone › Input › Prefix 🟡, Label 🟡
          Consent › Checkbox › Box 🟡, Label 🟡 › Text, Tail 🟡 › Link, TextEnd
          ButtonContinue
        [Otp] FormOtp
          OtpCode › OtpDigit ×6
          Resend
          Actions 🟡 › ButtonChangeNumber, ButtonContinue
        [Evaluation] BusinessVerified › CheckCircle 🟡, Text 🟡 › Title, Detail 🟡
        [Evaluation] FormEvaluation
          SiiPassword › Input › Label 🟡, ShowPassword 🟡 › Eye 🟡
          AuthorizeSii › Checkbox › Box 🟡, Label 🟡 › Text, Link, TextEnd
          AcceptTerms › Checkbox › Box 🟡, Label 🟡 › Text, Tail 🟡 › Link, TextEnd
          ButtonContinue
```

**Dispositivos** (Augusto, 8 nov):

| | Desktop | Tablet | Mobile |
| --- | --- | --- | --- |
| Ancho · alto | 800 × 800 (la vista de portada, sin `SidebarBrand`; en el archivo, con `SidebarBrand` desde el 9 nov) | 768 × contenido | 390 × contenido |
| `SidebarBrand` (archivo, 9 nov) | visible | oculto | oculto |
| Padding del `Main` | 40 · 120 | 40 · 120 | 24 · 24 |
| `Body` (solo en las rutas; no en el archivo) | `flex: 1`, centra el `Content` | crece con el contenido | igual que tablet |
| Gap `Stepper` → `Body` | 0 (lo da el centrado) | 40 🟡 | 40 🟡 |
| Dígito OTP · gap | 56 × 64 · 12 | 56 × 64 · 12 | 44 × 56 · 8 |

**Correcciones tras la primera captura** (Augusto, 8 nov):
- **Propiedades largas, nunca abreviadas.** El fondo del botón llegó a Figma vinculado
  por valor a `palette/info/light` (empate con `primary/main` en Default), no por nombre:
  estaba escrito con la abreviada `background`. El color del "+56", escrito como
  `color`, sí se vinculó por nombre. Ahora todo usa la propiedad larga:
  `background-color`, `border-width`, `border-style`, `border-color` y
  `padding-top`/`-right`/`-bottom`/`-left` del botón.
- **`Content` con relleno propio.** En mobile el plugin omitió `Content` (salió
  `Body > Header`). No era por falta de gap: ya tenía gap en los tres dispositivos. En
  mobile mide exactamente lo mismo que `Body` (342 px), y en desktop y tablet el tope de
  480 lo hace más angosto. Le di `background-color: var(--background)`, blanco sobre
  blanco, para que sea un frame con estilo propio. ❓ Confirmar en la próxima captura.

- **Checkbox con 3 textos** (Augusto, 8 nov). `Text`, `Link` y `TextEnd` son nodos
  separados dentro de `Label` 🟡, una fila flex con `flex-wrap: wrap` y `column-gap` de
  3,5 px (un espacio en las tres fuentes de texto a 14 px). Cada nodo se corta como un
  bloque, así que **el corte de línea cambia** respecto de la pantalla aprobada:

  | Texto | Desktop (416) | Tablet (416) | Mobile (278) |
  | --- | --- | --- | --- |
  | Consent | 1 línea, igual | igual que desktop | 2: "Acepto el" / enlace + "." |
  | AuthorizeSii | 2: "… tributarios" / "de mi empresa en el SII." (antes cortaba después de "de mi") | igual que desktop | 4: "Autorizo la" / enlace en 2 líneas / "de mi empresa en el SII." (antes, 3) |
  | AcceptTerms | 1 línea, igual | igual que desktop | 2: "Acepto las" / enlace + "." |

  **El punto final** (Augusto, 8 nov). En `Consent` y `AcceptTerms`, `Link` y `TextEnd`
  (".") van juntos en `Tail` 🟡, una fila sin gap con `align-items: flex-end`. Así el
  punto queda pegado al enlace y sin subrayado, y cada uno sigue siendo su variable de
  `data`. En `AuthorizeSii`, el `TextEnd` ("de mi empresa en el SII.") sí lleva el
  espacio y queda suelto en `Label`. Verificado en los 3 anchos: el punto queda a 0 px
  del enlace y los cortes son los de la tabla.

**Decisiones de construcción** 🟡:
- **Espacios entre bloques:** cada auto layout tiene un solo gap. Donde la pantalla
  aprobada deja otro espacio, el contenedor semántico absorbe la diferencia como padding:
  - `Consent`: 8 arriba y 16 abajo;
  - `SiiPassword`: 16 abajo;
  - `AcceptTerms`: 24 abajo;
  - `Header` de Evaluation: 8 abajo;
  - `FormOtp` y `Actions`: 8 arriba.
- **Ícono de Otp:** el `Circle` y `DeviceMobile` son hermanos. Se superponen con
  `margin-left: -60px` en el ícono, porque sin absolute ni grid no hay otra forma. ❓ Falta
  ver cómo lo trae el plugin: lo esperable es un gap negativo.
- **Botón secundario:** su `paddingY` es `calc(var(--button-paddingY) - 1px)`, para que el
  borde no lo haga 2 px más alto que el primario. ❓ No sé si el plugin vincula una
  variable dentro de `calc`. En Figma, el valor correcto es `button/paddingY` con el trazo
  por dentro.
- **`ShowPassword`:** su `aria-label` es el nombre de capa. "Mostrar clave" queda como
  `title`, porque no es un texto visible.
- **Label del input:** el campo está vacío, así que el label es un hijo flex en reposo
  dentro del campo. No hay `<input>`.

**Verificación en Chrome** (Playwright, `channel: 'chrome'`):
- **Desktop contra la portada aprobada** (Default), píxel a píxel. Solo cambian:
  - el gris del checkbox (`grey/100`);
  - el ícono de Otp (`primary/main`);
  - el antialias de la "g" del stepper, que en la aprobada se dibuja en dos trozos de
    texto.
- **Tablet y mobile:** revisados a ojo. En mobile, la descripción de Otp corta el
  teléfono entre "+56" y "9 •••• 4821".
- **Árbol:** las 9 rutas tienen el mismo árbol, sin elementos sin nombre y sin absolute
  ni grid.

---

## Preguntas abiertas ❓
1. ✅ Resuelto (8 nov): la caja del checkbox va a `grey/100`; el ícono de Otp y su
   círculo, a `primary/main` (§2.2).
2. ✅ Resuelto (8 nov): `radius-mark` va a `checkbox/borderRadius` y
   `stepper/borderRadius`.
3. `Consent` en dos variables (`text` y `link`)?
4. La pestaña grabada muestra `palette/background/default` y `shape/buttonRadius`.
5. ✅ Resuelto (8 nov): Tablet 768 y Mobile 390, sin `SidebarBrand` (§8).
6. Rutas y capas 🟡 de Otp y Evaluation, y los nombres 🟡 nuevos de §8.
7. Cómo trae el plugin el margen negativo del ícono de Otp y el `calc` del botón secundario (§8).
