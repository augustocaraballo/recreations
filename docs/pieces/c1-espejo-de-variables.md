# c1-espejo-de-variables

**Caso 1** · PNG · Producto: `products/fleet.md`; la pestaña Variables de
`c1-instanciar-y-cambiar-banco`. **La compone Augusto en Figma** y exporta el PNG (9 nov).
Este repo solo entrega la interfaz de Fleet, en la ruta `/figma/c1-espejo-fleet`, para
capturarla con el plugin. La captura final ya no sale de `npm run capture`.

## Qué tiene que probar
Caption (el del sitio, en los MDX del caso 1; 9 nov):
- **es:** "La misma colección de variables en Figma y en Fleet. Figma muestra todos los
  modos a la vez. Fleet muestra uno y deja el valor por defecto como referencia."
- **en:** "The same variable collection in Figma and in Fleet. Figma shows every mode at
  once. Fleet shows one and keeps the default value as a reference."

Que la pestaña Variables de Fleet copia la estructura de Figma (la misma colección, los
mismos grupos, los mismos nombres) y se adapta a quien la usa: en Figma los modos están lado
a lado; en Fleet se elige uno y se ve el valor por defecto como referencia.

## Composición (Augusto, en Figma)
Una sola imagen, **tabla contra tabla**, minimalista. La galería de pantallas no va: el
cambio visual ya lo cuenta la pieza estrella. **La arma Augusto en Figma** (9 nov; descarta
la hoja única, "uno sobre otro" y la lámina hecha en código):
- **Figma y Fleet lado a lado,** sobre el campo, con título y subtítulo encima de cada
  hoja.
- **El contorno de `Header / title`** en los dos lados.
- **Exporta el PNG.**

Los insumos son dos:
- **Lado de Figma:** `src/assets/figma/variables-data.png`, la captura real a 2x, sin
  sidebar. Muestra Default y Banco Cardinal (Norte queda fuera del borde; no se borra con
  edición) y las filas de `Stepper / label` a `FormRegister / Phone / label`. La
  descripción del Header sale truncada, y es real.
- **Lado de Fleet:** la ruta `/figma/c1-espejo-fleet` (abajo), que Augusto captura con el
  plugin de Figma.

## La ruta `/figma/c1-espejo-fleet` (9 nov)
`?lang=en` y `?rec=1` funcionan como en las otras rutas `/figma`. El código está en
`src/figma/FleetVariables.tsx` y `fleet-variables.css`, cargado aparte (`lazy`).
- **Contenido:** una réplica de la pestaña Variables de la estrella, con la misma
  estructura y las mismas medidas, pero con la colección `data` y sin la galería.
  - **Encabezado:** atrás, ícono de plantilla y "Cuenta corriente para empresas".
  - **Columna izquierda:** Colección = `data` y Modo = Banco Cardinal. Debajo, el árbol
    de grupos: Todas · BusinessChecking (abierto) › ScreenRegister (activo) › Stepper,
    Header, FormRegister · ScreenOtp · ScreenEvaluation · SidebarBrand, en el orden de
    Figma.
  - **Tabla:** Nombre · Valor · Por defecto, de `Stepper / label` a `Phone / label`: las
    mismas filas que la captura de Figma (Stepper, Header, BusinessRut, ApplicantName,
    ApplicantRut y Phone con `prefix` y `label`). Lleva los valores de Cardinal de
    `data-banco-cardinal.tokens.json` en las dos columnas, con Por defecto en gris. La
    descripción va truncada con …, que puede no llegar a Figma; allá lo arregla Augusto.
  - **Sin contorno** en `Header / title`: lo pone Augusto en Figma.
- **Hoja:** blanca, radio 16 en las cuatro esquinas y alto hug. Mide **676 × 573**:
  - el encabezado tiene 45 de alto;
  - la columna izquierda mide 200 y la tabla 476, con columnas de 120 + 178 + 178;
  - el alto lo da la tabla (528), más alta que el árbol de grupos.
- **Anchos distintos a la estrella** (176 y 436): los nombres de `data` son más largos
  que los de `styles`.
  - Una fila de FormRegister en el nivel 2 necesita 182.
  - El título del grupo ApplicantName necesita 473.
  - "Nombre del solicitante" necesita 171 en las columnas de valor.
  Las demás medidas son las de la estrella, leídas de sus estilos calculados en Chrome.
- **Reglas del plugin:**
  - cada nodo lleva su nombre de capa en `aria-label`;
  - el layout es solo flex, con propiedades CSS completas;
  - ningún nodo es un envoltorio del mismo tamaño que su padre.
  ```
  VariablesTab
    Header > Back > ArrowLeft ; Icon ; Title
    Body
      Sidebar
        Selects > Collection, Mode (cada uno > Label, Select > Value, Caret)
        GroupNav > Group ×9 > Chevron, Label
      VariablesTable
        TableHeader > Name, Value, Default
        Group ×3 > GroupTitle > Path, Current ; Row > Name, Value, Default
  ```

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

## Coherencia con la estrella
El select de Modo de la pestaña Variables lista los modos de la colección: **Default, Banco
Norte y Banco Cardinal** (actualizar `c1-instanciar-y-cambiar-banco`: la toma sigue
eligiendo Banco Cardinal).

## Textos
Los de la pestaña Variables de la estrella. Los nombres de grupos y variables y sus valores
no se traducen en la interfaz (son datos); en la versión en inglés de la pieza, el lado de
Fleet muestra la misma tabla.

## Checklist
**En este repo (la ruta):**
- [ ] Réplica de la pestaña Variables de la estrella con `data`: encabezado, Colección y
  Modo, árbol de grupos y tabla.
- [ ] Filas de `Stepper / label` a `Phone / label` (las de la captura de Figma), con
  Cardinal en las dos columnas.
- [ ] Sin contorno, con `aria-label` en cada nodo, solo flex y propiedades completas.
- [ ] Nada se desborda; solo la descripción se trunca.
- [ ] `npm run check` pasa. La ruta funciona en es y en.

**En Figma (Augusto):**
- [ ] Figma y Fleet lado a lado, con el mismo grupo y las mismas filas.
- [ ] El contorno de `Header / title` en los dos lados.
- [ ] PNG exportado.
