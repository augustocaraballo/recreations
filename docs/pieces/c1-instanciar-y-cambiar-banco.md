# c1-instanciar-y-cambiar-banco · la pieza estrella

**Caso 1** · Video (MP4) · Abre el caso. Producto: `products/fleet.md`;
`products/app-banco.md` (las 8 pantallas en Norte y en Cardinal). Reusa el listado de
Componentes de `c1-modal-instanciar` y la `ViewHeader`.

## Qué tiene que probar
Caption (ya escrito): "Recreación de cómo un equipo instancia una aplicación entera que hizo
otro equipo, y la adapta a otro banco cambiando estilos y textos."

Que la app llega entera (no se reconstruye nada) y que adaptarla a otro banco es elegir un
modo: la tabla de variables y **todas** las pantallas cambian a la vez, sin abrir ninguna.
Empieza donde termina `c1-modal-instanciar` (después del loading).

## Frame
1040 × 676, frame normal. Sidebar de la app **colapsado** (56 px) desde el inicio: la vista
de Variables necesita el ancho.

## Estado inicial
El listado de Componentes de Squad Cuentas (Banco Cardinal), **ya con la card nueva**
arriba: Flow "Cuenta corriente para empresas", con el ícono de plantilla (puzzle), su miniatura
en Norte y su v1.0 en amarillo (igual que el final de `c1-modal-instanciar`). Header de la
app con Banco Cardinal.

## Recorrido (Augusto graba con su cursor)
1. 1,5 s quieto en el listado.
2. Clic en el botón `ArrowSquareOut` de la fila **v1.0**: se abre el flow en su pestaña por
   defecto, **Configuración** [HECHO].
3. Clic en la pestaña **Variables**.
4. ~1 s quieto: se lee la tabla de `styles` en Banco Norte y la galería en verde.
5. Clic en el **select de modo** → elige **Banco Cardinal**: la tabla y la galería cambian
   juntas (colores, tipografías, radios y textos de las 8 pantallas).
6. ~3 s quieto.
La tecla R vuelve al listado.

## La vista del flow
- **`ViewHeader`**: volver, el **ícono de plantilla** (`PuzzlePiece` royal 5, ver `c1-otp-como-nodo`, ronda 2), "Cuenta
  corriente para empresas", y a la derecha el control segmentado con **tres pestañas:
  Configuración · Diseño · Variables** (las instancias y plantillas tienen la tercera).
- **Footer de Fleet**, como en el canvas.
- **Configuración** (se ve ~1 s, entre el clic y Variables). Basada en la pestaña de
  configuración de DecisionRules, con los datos de Fleet [HECHO, Augusto 26 oct]. Una
  columna de cards, sin interacción:
  - Card de datos: **Nombre** en un input editable ("Cuenta corriente para empresas"; no
    se edita en la toma) · **Versión** v1.0 (badge) · **Estado**: punto amarillo +
    "Pendiente" · **Creado** y **Actualizado** 24 mar 2025, 11:42 · **Plantilla de
    origen** Banco Norte · Squad Onboarding · v2.0 (pares dato/valor de `DESIGN.md`) · a
    la derecha de la card, el botón de tres puntos (no se abre: así no se inventan
    acciones).
  - **Descripción**: en vez del textarea de DecisionRules, el Markdown renderizado (el de
    v2.0 de `c1-modal-instanciar`).
- **Diseño**: no se ve (no se construye).

## La pestaña Variables [HECHO, `fleet.md` §6]
Espejo de la ventana de variables de Figma, con una sola columna de valor.
- **Columna izquierda** (~200 px), sobre el fondo de la vista:
  - Un **contenedor blanco** (card) con los dos selects, uno debajo del otro: **Colección**
    (`styles`) y **Modo** (**Default** / **Banco Norte** / **Banco Cardinal**; al entrar, Banco Norte). Cambiar la colección cambia
    lo que muestra el modo.
  - Debajo, otro contenedor blanco con la **navegación de grupos**, como el sidebar de Figma
    (lista con sangría): Todas · `palette` (`primary`, `background`, `text`) ·
    `typography` · `shape`. "Todas" activo.
- **Main**, dividido 50/50 entre la tabla y la galería:
  - Arriba, una fila: a la izquierda el breadcrumb del grupo ("styles / Todas"); a la
    derecha, el **control segmentado de vista** con íconos (tabla `Table` · tabla + galería
    `Columns` · galería `SquaresFour`), el de **tamaño** (cuadrícula pequeña `GridFour` · una
    grande `Square`) y los **dispositivos** (`Desktop` · `DeviceTablet` · `DeviceMobile`). En
    la toma: tabla + galería, cuadrícula pequeña, desktop. Ninguno se usa.
  - **Tabla**: columnas **Nombre** · **Valor** · **Valor por defecto**. Los grupos como
    encabezados de fila (`palette / primary`…), todo abierto. Colores con su muestra de 16 px
    al lado del hex; tipografías con el nombre de la fuente; radios en px. El Valor por
    defecto, en gray 6 (es la referencia que viene de Figma y no se edita); el Valor, en
    gray 9 (el equipo que instancia puede editarlo; en la toma no se edita). Sin cambios,
    los dos coinciden.
  - **Galería**: las **8 pantallas** de `src/bank/` (las de `app-banco.md` §4) en cuadrícula
    pequeña, con `Scaled`, cada una con su nombre de componente debajo en caption gray 7.
    Scroll propio si no caben; en la toma tienen que verse todas o casi todas.
- **El select de modo cambia `data-bank` del contenedor de la galería** y los valores de la
  tabla, en el mismo cuadro.

### Variables de `styles` (de los tokens de cada banco, `app-banco.md` §1 y §7.1)
| Nombre | Banco Norte | Banco Cardinal |
| --- | --- | --- |
| `palette/primary/main` | #008668 | #B33F76 |
| `palette/primary/dark` | #006D52 | #95295F |
| `palette/primary/light` | #23AA8A | #DA6399 |
| `palette/primary/contrastText` | #FFFFFF | #FFFFFF |
| `palette/background/default` | #FFFFFF | #FFFFFF |
| `palette/text/primary` | gray 9 | gray 9 |
| `typography/h1/fontFamily` | Manrope | Source Serif 4 |
| `typography/body1/fontFamily` | Manrope | IBM Plex Sans |
| `shape/borderRadius` | 12 | 4 |
| `shape/buttonRadius` | 999 | 4 |
Nombres al estilo de MUI [HECHO: `styles` venía de la estructura de MUI]. No se traducen.

## No se construye
Diseño, editar valores, cambiar de colección, la navegación de grupos (se ve, no filtra),
los controles de vista, tamaño y dispositivo, y la versión móvil de las pantallas.

## Textos
| Español | Inglés |
| --- | --- |
| Configuración · Diseño · Variables | Settings · Design · Variables |
| Plantilla de origen | Source template |
| Nombre · Versión · Estado · Creado · Actualizado | Name · Version · Status · Created · Updated |
| Publicada · Pendiente | Published · Pending |
| Descripción | Description |
| Colección · Modo | Collection · Mode |
| Todas | All |
| Nombre · Valor · Valor por defecto | Name · Value · Default value |

## Checklist
- [ ] El estado inicial es el final de `c1-modal-instanciar`.
- [ ] Tres pestañas en la cabecera y el ícono de plantilla (puzzle).
- [ ] Al cambiar a Banco Cardinal, tabla y galería cambian en el mismo cuadro.
- [ ] En la galería se ven las 8 pantallas, o casi todas, sin abrir ninguna.
- [ ] Valor por defecto en gris, distinto del Valor.
- [ ] R vuelve al listado.
- [ ] `npm run check` pasa; `npm run shot` en es y en.

## Ronda 1 de correcciones (Augusto, 29 oct 2026)
Rediseño de Augusto en Figma (Variables y Configuración). Reemplaza lo que diga arriba.

### General
1. **Fondo de la vista blanco**, no gray 1. Texto de la vista a 13 px; títulos de grupo y
   labels en semibold.
2. **`ViewHeader` más compacta**: título ~16 px semibold, control segmentado más bajo (como
   en el Figma). Si ya existe una variante compacta en `src/system`, se reusa.
3. **Sin barra de scroll visible** en ninguna pestaña durante la toma: lo que no cabe queda
   cortado por el footer.

### Variables: tres paneles de borde a borde
4. **Sin cards ni relleno exterior**: tres paneles blancos separados por divisores
   verticales gray 3, de alto completo entre la `ViewHeader` y el footer.
   Anchos aprox.: grupos **176** · tabla **~436** · galería **~308**.
5. **Panel de grupos**: arriba, "Colección" + select y "Modo" + select (selects de 32 px,
   labels en caption semibold). Un divisor gray 3 a todo el ancho. Debajo, el árbol suelto,
   sin card: Todas (activo, relleno sky 1, radio 8) · palette abierto (primary, background,
   text) · typography · shape.
6. **Sin la fila de breadcrumb ni el control de vista** (tabla / tabla + galería / galería):
   Augusto no recuerda cómo era, así que la galería está siempre visible. Se quitan sus
   textos e íconos.
7. **Tabla**:
   - Encabezado sin fondo gris: **Nombre · Valor · Por defecto**, en caption gray 6
     regular, con borde inferior gray 3.
   - Grupos como filas, con aire antes de cada grupo, **como Figma**: la ruta en gray 6
     regular y el último nivel en gray 9 semibold ("palette / " gris, "primary" oscuro).
     Si el grupo tiene un solo nivel ("typography"), va entero en gray 9 semibold.
   - Variables con sangría, solo la última parte del nombre, **sin líneas entre filas**,
     32 px.
   - Por defecto: el hex en gray 5 y la muestra en su color.
8. **Galería**:
   - Arriba, a la izquierda, dos controles segmentados: **dispositivo** (desktop activo ·
     tablet · móvil) y **tamaño** (varias, `GridFour`, activo · una, `Square`). No se usan.
   - Dos columnas; **el nombre va arriba de la miniatura** (caption gray 8). Miniatura con
     borde gray 3, radio 6.
   - Se ven 6 enteras y las dos últimas (ScreenDocuments, ScreenConfirmation) cortadas.

### Configuración
9. **Card de datos**: "Nombre" + input (~320 px, 32 px de alto). Debajo, **una sola fila**
   con Versión · Estado · Creado · Actualizado · **Plantilla de origen** (ya no va abajo).
   Tres puntos arriba a la derecha, 32 × 32.
10. **Card de Descripción: editor de Markdown en dos paneles iguales** [HECHO: así era]. A la
    izquierda un textarea con el Markdown en crudo (el de v2.0, con su sintaxis: `## …`,
    `### …`, `- …`); a la derecha el resultado renderizado. Los dos con borde gray 3 y
    radio 8, y cortados por el footer. No se edita.

### Textos
| Español | Inglés |
| --- | --- |
| Por defecto | Default |
(Se quitan "Valor por defecto" y el breadcrumb.)
