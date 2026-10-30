# c1-arbol-espejo-de-layers · el editor de un componente

**Caso 1** · Video (MP4) · Producto: `products/fleet.md` §1 y §2; `products/app-banco.md`
(`ScreenRegister` en Banco Norte). Fuentes: Augusto, 27 oct 2026, y
`claude/01-caso-fleet-ui-2-editor.md`.

## Qué tiene que probar
Caption (ya escrito): "Recreación de la herramienta. Al seleccionar un nodo en el árbol el
visualizador lo señala y el panel de la derecha muestra lo que se le puede configurar."

Que el árbol de nodos es un espejo de los layers de Figma (el diseñador y el desarrollador
ven la misma estructura) y que la selección es una sola para los tres paneles: elegir en el
árbol mueve el contorno en el visualizador y cambia el panel de propiedades. El panel cambia
de naturaleza según el nodo: una Screen tiene hooks y ciclos de vida; un botón, props y
triggers.

Lo más realista posible, a escala normal (×1, las mismas medidas de las otras piezas). Si
hace falta un acercamiento, Augusto lo resuelve después en la edición.

## Frame
1040 × 676, frame normal. Sidebar de la app **colapsado**.

## La vista
- Header de la app (Banco Norte) y sidebar colapsado, Componentes activo.
- **`ViewHeader`**: volver; ícono de Screen (`Browser`, royal) + "ScreenRegister" + un badge de
  versión **v1.4** (un componente siempre se abre desde una de sus versiones [HECHO]); a la
  derecha, **Configuración · Diseño**, con Diseño activo (el editor es la pestaña Diseño de
  un componente [HECHO: en Fleet se llamaba Designer]).
- Footer de Fleet.
- Debajo de la cabecera, **tres paneles** de lado a lado, a todo el alto:

### 1. Árbol de nodos (izquierda, 240 px)
Fondo blanco, borde derecho gray 3. 240 px: medido en Poppins, `ButtonContinue` (101,7 px a
13 px) en el nivel 4 necesita 238,7 con la sangría de 12 (ronda 1, 29 oct). Filas de 28 px
con el texto a 13 px (caption) (las de la lista de árbol de
`DESIGN.md`), sangría de 12 px por nivel, chevron gray 5 para expandir. Cada fila: ícono de
tipo + nombre.

Íconos (regla general, también en `fleet.md` §2):
| Tipo | Ícono | Color |
| --- | --- | --- |
| Screen | `Browser` | royal 5 |
| Compuesto | `DiamondsFour` | royal 5 |
| Basic | `Diamond` | royal 5 |
| Nodo que no es componente (contenedor, texto) | `Square` outline | gray 4 |
Reemplazan Compuesto `Rows` y Basic `Square` en todas las piezas.

El árbol de `ScreenRegister` (el de su archivo de Figma; incluye los nodos que no son
componentes):
```
▾ ScreenRegister            Screen
  ▾ Main                    nodo
    ▸ Stepper               Basic
    ▾ Content               nodo
      ▾ Header              nodo
          Title             nodo
          Description       nodo
      ▾ FormRegister        Compuesto
        ▸ BusinessRut       Basic   (contenedor semántico; dentro, Input)
        ▸ ApplicantName     Basic   (dentro, Input)
        ▸ ApplicantRut      Basic   (dentro, Input)
        ▸ Phone             Basic   (dentro, Input)
        ▸ Email             Basic   (dentro, Input)
        ▸ Consent           Basic   (dentro, Checkbox)
        ▸ ButtonContinue    Basic
  ▸ SidebarBrand            Compuesto
```
Ids en el orden del árbol, de `node_01` (ScreenRegister) a `node_16` (SidebarBrand):
`ButtonContinue` es `node_15`.

Nomenclatura de Quest [HECHO]: prefijo solo en `Screen…` y `Form…`; el resto en PascalCase.
Cada campo es un componente con el nombre de su lógica que contiene el input genérico
(`BusinessRut` › `Input`), igual que en `c1-auditoria-de-layers`. Los Basic y
`SidebarBrand` tienen hijos pero quedan colapsados; su chevron se ve y no hace nada. Fila seleccionada: fondo sky 1. Hover: gray 1.

### 2. Visualizador (centro)
- Fondo gray 2. Header propio de 40 px: "ScreenRegister" (label gray 7) a la izquierda; a la
  derecha, un control segmentado de íconos **desktop · tablet · mobile** (`Desktop`,
  `DeviceTablet`, `DeviceMobile`), desktop activo; no cambia nada [HECHO: la primera prop de
  cada Screen y de cada form era `device`].
- La pantalla `ScreenRegister` de `src/bank/` a escala con `Scaled` (368 × 230, ×0,2875: los
  392 px del centro menos 12 a cada lado), centrada, con su sombra
  (shadow-md) para que se lea como una página.
- **Contorno del nodo seleccionado: royal 5, 2 px**, sobre el rectángulo del nodo. **Hover
  cruzado** [HECHO]: al pasar el cursor por una fila del árbol, su nodo se marca en el
  visualizador con un contorno royal 3 de 1 px.

### 3. Panel de propiedades (derecha, 288 px)
Fondo blanco, borde izquierdo gray 3, scroll propio. Nombre [HECHO]: panel de propiedades.
- **Cabecera:** el ícono del tipo, el nombre del nodo (heading.sm) y debajo su id en
  monoespaciada (caption gray 7). Relleno de 8 arriba y abajo, como el panel del canvas.
- **Secciones** con su título en label gray 7 y, a la derecha del título, un botón de ícono
  `Plus` de 24 × 24 ("Añadir…"; no hace nada). Divisores gray 3 entre secciones.
- **Props** (de Figma, solo lectura) [HECHO, con duda]: filas `clave` · `valor`, en
  monoespaciada caption; clave gray 7, valor gray 9. Bajo el título, "Desde Figma" en caption
  gray 6. Sin botón de añadir.
- **Hooks, Ciclos de vida y Triggers**: listas de cards [HECHO: todo se configura en un modal
  y el panel muestra el resumen]. Card blanca, borde gray 3, radio 8, relleno 8 12: título =
  el nombre de la función (monoespaciada, body gray 9); subtítulo = el tipo o qué hace
  (caption gray 7); a la derecha, el botón **fx**: 28 × 28, blanco, shadow-sm, "fx" en
  itálica royal 5 (abre el modal de la función; aquí no hace nada).

**Contenido según el nodo** (propuesta de Claude aprobada por Augusto el 27 oct):
| Sección | `ScreenRegister` · id `node_01` | `ButtonContinue` · id `node_15` |
| --- | --- | --- |
| Props | `device: desktop` | `device: desktop` · `label: "Continuar"` · `hierarchy: primary` · `showIcon: false` |
| Hooks | `useRegisterForm` · Guarda y valida los campos · `useBusinessLookup` · Consulta la empresa por su RUT | — |
| Ciclos de vida | `trackScreenView` · Al montar | — |
| Triggers | — | `submitRegister` · onClick · `trackContinueClick` · onClick |
En los dos subtítulos largos de hook ("Consulta la empresa por su RUT", 207 px) el texto
pasa a dos líneas: el panel se queda en 288 (decisión del 29 oct). Las secciones que no
aplican a un nodo no se muestran. Cualquier otro nodo del árbol que se
elija muestra su cabecera y solo Props con `device: desktop` (o nada, si es un nodo que no
es componente: "Este nodo no es un componente." en caption gray 6).

## Estado inicial
`ScreenRegister` seleccionado: su fila en sky 1, la pantalla entera con el contorno royal y
el panel con sus props, hooks y ciclo de vida.

## Interacciones (Augusto graba con su cursor)
1. 1,5 s quieto.
2. El cursor baja por el árbol (se ve el hover cruzado en el visualizador).
3. Clic en **ButtonContinue**: la fila se marca, el contorno salta al botón en el
   visualizador y el panel cambia (props del botón y sus triggers), en el mismo cuadro.
4. ~3 s quieto. La tecla R vuelve al estado inicial.

Se puede elegir cualquier fila del árbol (la selección funciona para todas). Nada más.

## No se construye
Configuración, los modales (fx y Añadir), expandir los Basic, los breakpoints, seleccionar
desde el visualizador, buscar en el árbol y la versión móvil de la pantalla.

## Textos
| Español | Inglés |
| --- | --- |
| Configuración · Diseño | Settings · Design |
| Props · Hooks · Ciclos de vida · Triggers | Props · Hooks · Lifecycle · Triggers |
| Desde Figma | From Figma |
| Guarda y valida los campos | Stores and validates the fields |
| Consulta la empresa por su RUT | Looks up the business by its RUT |
| Al montar | On mount |
| Este nodo no es un componente. | This node isn't a component. |
| Añadir hook · Añadir ciclo de vida · Añadir trigger (nombres accesibles del +) | Add hook · Add lifecycle · Add trigger |

No se traducen: los nombres de nodos y de funciones, los ids, las props y sus valores,
`onClick` y "fx".

## Checklist
- [ ] El árbol incluye contenedores y textos (nodos grises) además de componentes (royal).
- [ ] Un solo clic en el árbol cambia la fila, el contorno y el panel en el mismo cuadro.
- [ ] Hover cruzado del árbol al visualizador.
- [ ] El panel de la Screen muestra hooks y ciclo de vida; el del botón, props y triggers.
- [ ] Botón fx en cada card.
- [ ] R vuelve al estado inicial.
- [ ] `npm run check` pasa; `npm run shot` en es y en.
