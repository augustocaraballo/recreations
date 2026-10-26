# Producto: Fleet UI (caso 1)

Etiquetas:
- **[HECHO]**: lo recuerda Augusto del producto real.
- **[RECREACIÓN]**: se decidió así para la pieza, aunque el producto no fuera así.
- **Sin etiqueta**: decisión de diseño de la recreación.

Lo que se describe y no aparece en ninguna pieza es contexto: **no se construye**.

## Qué es
La herramienta interna de Datamart con la que los equipos construyen el front de las apps
que los bancos publican. Reemplazó a Quest: toma los componentes de Figma y el
desarrollador les pone la lógica encima. Una app es un **Flow**: un canvas donde cada
pantalla se conecta con la siguiente. Las pantallas de la app están en
`products/app-banco.md`.

- Comparte el sistema de diseño de las recreaciones (`DESIGN.md`) tal cual. Lo nuevo es el
  canvas (§3).
- Fleet es solo de escritorio.
- En Fleet se tutea, en todas las piezas.

## 1. Shell
Orden: header de la app · sidebar · main (cabecera de la vista, canvas y footer).

### 1.1 Header de la app
El del Backoffice con "Fleet" y el ícono Stack. A la derecha, igual: avatar "AC", Banco
Norte y la bandera de Chile.

### 1.2 Sidebar
El mismo sidebar gris colapsable del Backoffice (mismos ítems, íconos y estados). De arriba
abajo:
1. **Selector de cuenta** [HECHO]: la cuenta está ligada a un banco. "Banco Norte", con el
   ícono `Buildings` en royal 5, como el del espacio (sin bandera: la bandera de Chile queda solo en el header).
   - **Cuenta y espacio van juntos en una sola caja**, porque son dos niveles de lo mismo
     (si cambias de cuenta, cambia el espacio): fondo royal 1 con borde royal 3 de 1 px (royal
     1 solo no se distinguía del gray 2), radio 8. Colapsado: la caja
     centrada con los dos íconos uno encima del otro (botones de 32 × 32). Abierto
     (contexto, sin construir): una fila por nivel, ícono + nombre + chevron, con un
     divisor royal 2 entre las dos.
2. **Selector de espacio** [HECHO]: dentro de la cuenta. Un espacio es **UI** o **Logic**, con
   su ícono y su color (royal para UI, verde aguamarina para Logic). En las piezas siempre
   está seleccionado un espacio UI: ícono `PencilRuler` en royal 5, que se lee como la parte
   de front y diseño. Logic no se construye; si aparece, `Function` en aguamarina.
   - [HECHO] El espacio lleva el nombre del equipo. [RECREACIÓN] **Squad Onboarding**.
3. **Menú del espacio**:
   - **Componentes** [HECHO]: screens, compuestos, basics y flows. Siempre activo: abrir un
     flow es estar dentro de Componentes.
   - [RECREACIÓN, inspirada en DecisionRules] Una sección **Espacio**: Información ·
     Usuarios y permisos · APIs · Pruebas · Registro de actividad. Ninguno se abre.
4. Íconos (Phosphor Regular, 20 px): Componentes `SquaresFour` · Información `Info` ·
   Usuarios y permisos `UsersThree` · APIs `PlugsConnected` · Pruebas `TestTube` · Registro
   de actividad `ClockCounterClockwise`.

### 1.3 Cabecera de la vista (un flow) [HECHO]
La del Backoffice (`DESIGN.md` › Cabecera de la vista: heading.md, 8 px arriba y abajo): botón volver (`ArrowLeft`) y el título del flow, con su ícono de tipo
(`FlowArrow`, 20 px, royal 5), a la izquierda; a la
derecha, el control segmentado **Configuración / Diseño**. Diseño es el canvas. **Sin
Guardar**: Guardar vive en el footer.
- Contexto: los flows que son plantilla tienen una tercera pestaña, **Variables**.

### 1.4 Footer [HECHO]
Barra bajo el canvas, de toda la vista (la misma en Configuración y en Diseño): **Test
bench** (ícono `Play`, nunca abierto) a la izquierda; a la derecha, **DevTools** (`Code`),
el selector de ambiente (**dev**, homo, prod; se ve "dev"; abre hacia arriba), **Compilar**
(secundario) y **Guardar** (primario). Test bench y DevTools van sin borde. Relleno de 8 px
arriba y abajo y 16 a los lados.

## 2. Íconos de tipo [HECHO: cada tipo tiene su ícono y lo acompaña siempre]
| Tipo | Ícono (Phosphor) |
| --- | --- |
| Flow | `FlowArrow` |
| Screen | `Browser` |
| Compuesto | `Rows` |
| Basic | `Square` |
| Nodo que no es componente | `Circle` |

Indicador de plantilla o instancia [HECHO, poco recordado]: en el listado de Componentes,
un ícono propio va al lado del ícono del tipo. Dentro del canvas no se muestra. Se define
con `c1-modal-instanciar`.

## 3. Canvas del flow [HECHO]
- **Fondo:** gris muy claro con una retícula de puntos casi imperceptible. Gray 1, puntos
  gray 3 de 1 px cada 16 px.
- **Botón +** abajo a la derecha, fijo, flotando sobre el canvas: abre un popover con los
  tipos de nodo. Es el llamado a la acción del canvas: **degradado en diagonal**, de sky 6
  abajo a la izquierda a #40E0D0 arriba a la derecha, para no competir con Guardar.
  [Prueba de Augusto] #40E0D0 está fuera de los tokens: es una constante con nombre en el
  código hasta que se apruebe. **Hover:** el mismo degradado, más oscuro y sutil, de
  #2F6BC4 (mitad entre sky 6 y royal 6) a #2BB8CC (mitad entre #40E0D0 y sky 5), con una
  transición de 150 ms; también son constantes de prueba.
- **Panel de propiedades:** al seleccionar un nodo aparece encima del botón +, fijo, hasta
  la esquina superior derecha del canvas.
- **Botón del navegador de nodos** arriba a la izquierda, fijo. [RECREACIÓN] Siempre
  cerrado.
- **Zoom y pan:** el canvas se arrastra (cursor `grab`; `grabbing` mientras se arrastra) y
  todo su contenido va a la misma escala. Los cables mantienen 1,5 px en pantalla a
  cualquier zoom. El navegador, el + y el footer quedan fijos.
  - [RECREACIÓN] En las piezas, pan libre en los dos ejes, como en Fleet, con tope: el flow
    no sale del todo de la vista; se permiten como mucho 160 px de pantalla de canvas
    vacío junto al flow, en los cuatro lados. Sin zoom: la escala es fija y la fija el
    estado inicial de cada pieza, con el flow centrado en vertical y **al menos 32 px de
    canvas libre arriba y abajo**.

### 3.1 Nodos
Todos claros, con un borde un paso más oscuro. Seleccionado: outline royal 5 de 2 px.

| Nodo | Forma | Color | Ícono |
| --- | --- | --- | --- |
| Screen | Título arriba (ícono + nombre del componente) y debajo la miniatura de la pantalla | Título sin fondo; miniatura con borde gray 3 | `Browser` |
| Decisión | Rombo (caja de 64, su diagonal), con su nombre (su id) arriba, centrado | green 1, borde green 3 | `ArrowsSplit` girado −90° desde el original: el tallo a la izquierda, donde entra el cable, y las ramas abriéndose hacia la derecha, con las puntas de flecha a la derecha, en la dirección del flow |
| Acción | Cuadrado de lado 0,75 de la diagonal del rombo (48), para que pese lo mismo que la Decisión, con su nombre arriba, centrado | red 1, borde red 3 | `Lightning` (mismo tamaño que el de la Decisión) |
| Entrada · Salida | Píldora con el texto, sin ícono | royal 1, borde royal 3, texto royal 7 | — |
| Subflujo (plantilla) | Recuadro con borde royal 5, fondo transparente, el nombre del flow arriba y sus screens dentro | royal | — |

- **La miniatura es la pantalla real** del componente de Figma (con zoom se ve con todo
  detalle): la pantalla de `app-banco.md` a escala. Casi siempre, la versión de escritorio.
- **Subflujo:** muestra todas sus screens. Tenía un botón para expandir y colapsar cuando
  eran muchas; con dos no se dibuja.
- Contexto, sin construir: la Screen seleccionada pasaba su título a una etiqueta azul con
  texto blanco.

### 3.2 Conectores
Dos círculos en cada nodo: **entrada a la izquierda, salida a la derecha**, por encima del
nodo, mitad dentro y mitad fuera. 12 px, **siempre con relleno blanco** (conectados o libres) y borde gray 5; con hover o
con un cable arrastrándose sobre él, borde gray 7. La Entrada solo tiene salida; la Salida, solo
entrada.

### 3.3 Cables
Curvos, de 1,5 px, gray 5; presionados, gray 7. Los que salen de una Decisión llevan en el
medio una **etiqueta de condición**: rectángulo green 1 con borde green 3 y texto caption
green 8. [RECREACIÓN] Las etiquetas dicen `approved` y `rejected`: son identificadores, no
se traducen.

### 3.4 Panel de propiedades (contexto para los videos)
- Screen: select de las screens del espacio · id del nodo · botón Mapa de datos (modal) ·
  lista de avisos de error o advertencia.
- Decisión: id · mapa de datos · lista de condiciones, una por cable, cada una con su
  función (code snippet o constructor).
- Acción: id y mapa de datos.

## 4. El flow de las piezas
- Título: **Cuenta corriente para empresas**. Cuenta: Banco Norte. Espacio: Squad Onboarding.
- De izquierda a derecha:
  1. Entrada
  2. `ScreenRegister`
  3. Subflujo **OTP** (plantilla de otro equipo): `ScreenOtp` y `ModalOtpError`. La salida
     de error termina dentro del subflujo.
  4. `ScreenEvaluation`
  5. Decisión, con dos cables:
     - `approved` → `ScreenOffer` → `ScreenDocuments` → Acción **`ElectronicSignature`**
       [HECHO: la firma biométrica la hacía un proveedor externo, fuera de Fleet] →
       `ScreenConfirmation` → Salida.
     - `rejected` → `ModalEvaluationError` → la misma Salida.
  - La Decisión se llama **`EvaluationDecision`**.
  - La Salida va **entre las dos filas**, a la derecha de `ScreenConfirmation`: los dos
    cables que llegan a ella son curvas en S suaves, sin cruzar nodos.

## 5. Textos en inglés
| Español | Inglés |
| --- | --- |
| Cuenta corriente para empresas (título del flow) | Business checking account |
| Componentes | Components |
| Espacio · Información · Usuarios y permisos · APIs · Pruebas · Registro de actividad | Space · Info · Users & permissions · APIs · Tests · Activity log |
| Configuración / Diseño | Settings / Design |
| Test bench · DevTools · Compilar · Guardar | Test bench · DevTools · Compile · Save |
| Entrada · Salida | Start · End |
| OTP (subflujo) | OTP |

No se traducen: Fleet, Banco Norte, Squad Onboarding, dev / homo / prod y los nombres de
componentes y nodos.
