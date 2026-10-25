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
1. **Selector de cuenta** [HECHO]: la cuenta está ligada a un banco. "Banco Norte" con la
   bandera de Chile.
2. **Selector de espacio** [HECHO]: dentro de la cuenta. Un espacio es **UI** o **Logic**, con
   su ícono y su color (royal para UI, verde aguamarina para Logic). En las piezas siempre
   está seleccionado un espacio UI: ícono `Layout` en royal 5. Logic no se construye.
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
La del Backoffice: botón volver (`ArrowLeft`) y el título del flow a la izquierda; a la
derecha, el control segmentado **Configuración / Diseño**. Diseño es el canvas. **Sin
Guardar**: Guardar vive en el footer.
- Contexto: los flows que son plantilla tienen una tercera pestaña, **Variables**.

### 1.4 Footer [HECHO]
Barra bajo el canvas, de toda la vista (la misma en Configuración y en Diseño): **Test
bench** (nunca abierto) a la izquierda; a la derecha, **DevTools**, el selector de ambiente
(**dev**, homo, prod; se ve "dev"), **Compilar** (secundario) y **Guardar** (primario).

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
  tipos de nodo.
- **Panel de propiedades:** al seleccionar un nodo aparece encima del botón +, fijo, hasta
  la esquina superior derecha del canvas.
- **Botón del navegador de nodos** arriba a la izquierda, fijo. [RECREACIÓN] Siempre
  cerrado.

### 3.1 Nodos
Todos claros, con un borde un paso más oscuro. Seleccionado: outline royal 5 de 2 px.

| Nodo | Forma | Color | Ícono |
| --- | --- | --- | --- |
| Screen | Título arriba (ícono + nombre del componente) y debajo la miniatura de la pantalla | Título sin fondo; miniatura con borde gray 3 | `Browser` |
| Decisión | Rombo | green 1, borde green 3 | `ArrowsSplit` |
| Acción | Cuadrado, con su nombre | red 1, borde red 3 | `Lightning` |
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
nodo, mitad dentro y mitad fuera. 12 px, relleno blanco y borde gray 5; con hover o con
un cable conectado, relleno gray 6. La Entrada solo tiene salida; la Salida, solo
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
