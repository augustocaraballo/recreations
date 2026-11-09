# c1-espejo-de-variables

**Caso 1** · PNG · Producto: `products/fleet.md`; la pestaña Variables de
`c1-instanciar-y-cambiar-banco`. El archivo ya existe (TPL - Cuenta corriente + librería
Multibrand Design System); falta la captura. Va junto con `c1-auditoria-de-layers`.

## Qué tiene que probar
Caption (ya escrito): "Recreación de las colecciones de variables en Figma y la pestaña en
Fleet con los mismos nombres. Diseñé la pestaña de Fleet como espejo de las de Figma."

Que la pestaña Variables de Fleet copia la estructura de Figma (la misma colección, los
mismos grupos, los mismos nombres) y se adapta a quien la usa: en Figma los modos están lado
a lado; en Fleet se elige uno y se ve el valor por defecto como referencia.

## Composición
Una sola imagen, **tabla contra tabla**, minimalista. La galería de pantallas no va: el
cambio visual ya lo cuenta la pieza estrella.
- **Izquierda: captura real de la ventana de variables de Figma** del archivo central
  ficticio (`src/assets/figma/variables-data.png`, a 2x).
  - **Recorte:** sin la barra de macOS, las pestañas, la columna de íconos (File,
    Agents…) ni el ícono de sincronización de abajo. Quedan el sidebar de
    Collections/Groups y la tabla.
  - **Sin agrandar:** la captura se muestra como máximo a su tamaño real (1x).
  - **Solo Default y Banco Cardinal** (Augusto, 9 nov), por legibilidad. Norte queda
    fuera del borde de la captura; no se borra con edición.
- **Derecha: la pestaña Variables de Fleet** (la de la estrella) en vista **solo tabla**,
  recortada a la columna izquierda (selects y grupos) y la tabla.
- Los dos lados a la misma altura, con **el mismo grupo seleccionado** y las mismas filas en
  el mismo orden, para que el ojo compare solo. Sin líneas por ahora; Claude Code puede
  proponer un recurso mínimo (p. ej. la misma fila resaltada en los dos lados) y Augusto lo
  decide al verlo.
- **Filas** (Augusto, 9 nov): de `Stepper / label` a `Phone / label`, las que trae la
  captura, recortadas por el borde inferior. Fleet muestra exactamente las mismas filas y
  en el mismo orden, en modo Banco Cardinal.
- **La descripción del Header** sale truncada en Figma, y es real, no un error. Fleet
  puede truncarla igual.
- Si a 1040 px las dos tablas no se leen, evaluar la excepción panorámica (1280) y decirlo.

## La colección `data` [HECHO, Augusto 28 oct y caso 2]
- Las variables vivían en un **archivo central** aparte, publicado como librería que
  consumían los archivos de cada proyecto. Dos colecciones: `data` y `styles`. Un modo por
  banco, más el modo **Default** (la estructura sin marca).
- **`data` son los textos de cada nodo de texto de las interfaces**, agrupados de forma
  semántica: primero **por producto financiero** (un grupo por producto: crédito, cuenta
  corriente…), dentro **por Screen**, dentro **por Form**, y más niveles si la pantalla es
  compleja. Al final, las variables de los strings. (`styles` no se agrupa así: sigue la
  estructura de MUI.)
- Grupo seleccionado en los dos lados: **`BusinessChecking / ScreenRegister`**, con todo su
  árbol abierto. La fila destacada: **`Header / title`** (Augusto, 9 nov; antes era
  `FormRegister / ButtonContinue / label`). Es la fila donde los modos difieren: "Registra
  tu empresa" en Default y "Registre su empresa" en Cardinal.

La fuente de los valores es `tokens/figma/data-{default,banco-norte,banco-cardinal}.tokens.json`.
Si esta tabla y el JSON no coinciden, manda el JSON.

| Variable (dentro de `BusinessChecking / ScreenRegister`) | Default | Banco Norte | Banco Cardinal |
| --- | --- | --- | --- |
| `Header / title` | Registra tu empresa | Registra tu empresa | Registre su empresa |
| `Header / description` | Usaremos estos datos para validar tu empresa y crear tu cuenta. | Usaremos estos datos para validar tu empresa y crear tu cuenta. | Usaremos estos datos para validar su empresa y crear su cuenta. |
| `FormRegister / BusinessRut / label` | RUT de la empresa | RUT de la empresa | RUT de la empresa |
| `FormRegister / ApplicantName / label` | Nombre del solicitante | Nombre del solicitante | Nombre del solicitante |
| `FormRegister / ApplicantRut / label` | RUT del solicitante | RUT del solicitante | RUT del solicitante |
| `FormRegister / Phone / prefix` | +56 | +56 | +56 |
| `FormRegister / Phone / label` | Teléfono celular | Teléfono celular | Teléfono celular |
| `FormRegister / Email / label` | Correo electrónico | Correo electrónico | Correo electrónico |
| `FormRegister / Consent / text` | Acepto el | Acepto el | Acepto el |
| `FormRegister / Consent / link` | tratamiento de mis datos personales | tratamiento de mis datos personales | tratamiento de mis datos personales |
| `FormRegister / Consent / textEnd` | . | . | . |
| `FormRegister / ButtonContinue / label` | Continuar | Continuar | Continuar |

- **Default** está en español de Chile: es la estructura sin marca, con los textos de Norte
  (tú) [HECHO, 9 nov].
- **Consent** se parte en tres variables (`text`, `link` y `textEnd`), una por nodo de
  texto del checkbox (`Text`, `Link` y `TextEnd`).

### El grupo `BusinessChecking / SidebarBrand`
Es hermano de los grupos `Screen…`, porque el panel de marca es el mismo en las tres
pantallas. Los textos salen de `bank.panel` (Norte y Default) y de `bankCardinal.panel`
(Cardinal) en `src/i18n/es.ts`.

| Variable (dentro de `BusinessChecking / SidebarBrand`) | Default | Banco Norte | Banco Cardinal |
| --- | --- | --- | --- |
| `title` | Cuenta Corriente Pyme | Cuenta Corriente Pyme | Cuenta Corriente Pyme |
| `tagline` | Ábrela 100 % en línea en pocos minutos. | Ábrela 100 % en línea en pocos minutos. | Ábrala 100 % en línea en pocos minutos. |
| `steps / 1` | Ten a mano tu cédula de identidad, la clave SII de tu empresa y tu celular. | Ten a mano tu cédula de identidad, la clave SII de tu empresa y tu celular. | Tenga a mano su cédula de identidad, la clave SII de su empresa y su celular. |
| `steps / 2` | La evaluación toma menos de un minuto. Tu clave SII solo se usa para esta consulta. | La evaluación toma menos de un minuto. Tu clave SII solo se usa para esta consulta. | La evaluación toma menos de un minuto. Su clave SII solo se usa para esta consulta. |
| `steps / 3` | Revisa las condiciones de tu cuenta antes de continuar. | Revisa las condiciones de tu cuenta antes de continuar. | Revise las condiciones de su cuenta antes de continuar. |
| `steps / 4` | Firmarás en línea con tu cédula de identidad y una foto desde tu celular. | Firmarás en línea con tu cédula de identidad y una foto desde tu celular. | Firmará en línea con su cédula de identidad y una foto desde su celular. |
| `photoNorte` | false | true | false |
| `photoCardinal` | false | false | true |

- **Las dos booleanas** controlan la visibilidad de `PhotoNorte` y `PhotoCardinal` dentro
  de `SidebarBrand > Photo`. En Default las dos son `false`: no hay foto y queda el color
  primario sólido.
- **En el JSON**, las booleanas van con `$type: "boolean"` y sin scopes, porque Figma no
  tiene scopes para booleanas.

### Lado de Figma
Ventana de variables, colección `data`. Se ven las columnas **Default · Banco Cardinal**;
Norte existe, pero queda fuera del borde de la captura. Sidebar de grupos con
`BusinessChecking` › `ScreenRegister` (seleccionado) › `Stepper`, `Header`,
`FormRegister`, y `SidebarBrand` como hermano. Los valores, los de la tabla de
`ScreenRegister`, de `Stepper / label` a `Phone / label`.

### Lado de Fleet
La pestaña Variables de la estrella, con: **Colección `data`** · **Modo Banco Cardinal** (el
banco al que Squad Cuentas acaba de cambiar), los grupos (`BusinessChecking` ›
`ScreenRegister` activo) y la tabla **Nombre · Valor · Valor por defecto**, con los valores
de Cardinal en las dos columnas (sin ediciones). Breadcrumb "data / BusinessChecking /
ScreenRegister".

## Coherencia con la estrella
El select de Modo de la pestaña Variables lista los modos de la colección: **Default, Banco
Norte y Banco Cardinal** (actualizar `c1-instanciar-y-cambiar-banco`: la toma sigue
eligiendo Banco Cardinal).

## Textos
Los de la pestaña Variables de la estrella. Los nombres de grupos y variables y sus valores
no se traducen en la interfaz (son datos); en la versión en inglés de la pieza, el lado de
Fleet muestra la misma tabla.

## Checklist
- [ ] Captura de Figma real, recortada (sin barra de macOS, pestañas, íconos ni
  sincronización), con Default y Banco Cardinal, a 1x como máximo.
- [ ] Mismo grupo, mismas filas (`Stepper / label` a `Phone / label`), mismo orden en los
  dos lados.
- [ ] Fleet con un solo modo (Banco Cardinal) y la columna Valor por defecto.
- [ ] La fila `Header / title` se reconoce en los dos lados.
- [ ] `npm run check` pasa; `npm run capture` en es y en.
