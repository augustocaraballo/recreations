# c1-espejo-de-variables

**Caso 1** · PNG · Producto: `products/fleet.md`; la pestaña Variables de
`c1-instanciar-y-cambiar-banco`. **Bloqueada** hasta tener la captura de Figma: necesita
Figma Pro (el plan gratis permite un solo modo por colección). Se arma con el conector de
Figma el mes de Pro, junto con `c1-auditoria-de-layers`.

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
  ficticio (`src/assets/figma/variables-data.png`).
- **Derecha: la pestaña Variables de Fleet** (la de la estrella) en vista **solo tabla**,
  recortada a la columna izquierda (selects y grupos) y la tabla.
- Los dos lados a la misma altura, con **el mismo grupo seleccionado** y las mismas filas en
  el mismo orden, para que el ojo compare solo. Sin líneas por ahora; Claude Code puede
  proponer un recurso mínimo (p. ej. la misma fila resaltada en los dos lados) y Augusto lo
  decide al verlo.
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
  árbol abierto. La fila destacada: **`FormRegister / ButtonContinue / label`**, el mismo
  `label: "Continuar"` que muestra el panel de propiedades en `c1-arbol-espejo-de-layers`.

| Variable (dentro de `BusinessChecking / ScreenRegister`) | Default | Banco Norte | Banco Cardinal |
| --- | --- | --- | --- |
| `Header / title` | Register your business | Registra tu empresa | Registre su empresa |
| `Header / description` | We'll use these details to verify your business. | Usaremos estos datos para validar tu empresa y crear tu cuenta. | Usaremos estos datos para validar su empresa y crear su cuenta. |
| `FormRegister / BusinessRut / label` | Business ID | RUT de la empresa | RUT de la empresa |
| `FormRegister / ApplicantName / label` | Applicant name | Nombre del solicitante | Nombre del solicitante |
| `FormRegister / ApplicantRut / label` | Applicant ID | RUT del solicitante | RUT del solicitante |
| `FormRegister / Phone / prefix` | +1 | +56 | +56 |
| `FormRegister / Phone / label` | Mobile phone | Teléfono celular | Teléfono celular |
| `FormRegister / Email / label` | Email | Correo electrónico | Correo electrónico |
| `FormRegister / Consent / text` | I agree to the processing of my personal data. | Acepto el tratamiento de mis datos personales. | Acepto el tratamiento de mis datos personales. |
| `FormRegister / ButtonContinue / label` | Continue | Continuar | Continuar |
(El modo Default, en inglés y sin país, es una propuesta 🟡: la estructura sin marca.)

### Lado de Figma (lo arma Claude con el conector)
Ventana de variables, colección `data`, columnas **Default · Banco Norte · Banco Cardinal**.
Sidebar de grupos con `BusinessChecking` › `ScreenRegister` (seleccionado) › `Header`,
`FormRegister`… Los valores, los de la tabla.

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
- [ ] Captura de Figma real con los tres modos lado a lado.
- [ ] Mismo grupo, mismas filas, mismo orden en los dos lados.
- [ ] Fleet con un solo modo (Banco Cardinal) y la columna Valor por defecto.
- [ ] La fila `ButtonContinue / label` se reconoce en los dos lados.
- [ ] `npm run check` pasa; `npm run capture` en es y en.
