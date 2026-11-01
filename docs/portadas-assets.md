# Assets de las portadas para llevar a Figma

Spec del 31 oct / 1 nov 2026 (v2: sitio de banco completo, sin recreación del panel de Figma). La escribió Claude en el chat del proyecto, con las decisiones de
Augusto. El storyboard completo está en el proyecto de Claude, en `claude/portadas-storyboards.md`.
Lo que importa aquí es qué hay que renderizar.

## Para qué sirve
Augusto va a animar las tres portadas (`c1-portada`, `c2-portada`, `c3-portada`) en Figma
Motion. Antes de animar, necesita todas las piezas de interfaz en Figma. Las captura una por una
desde el localhost con un plugin de Chrome que convierte HTML en capas de Figma.

Este repo tiene que servir cada pieza **aislada**, en su propia URL, lista para capturar.

## Reglas
- **No toques ninguna pieza ya exportada** ni nada de mi-portafolio. Todo lo nuevo es opcional y
  va aparte, como la vista `c1-portadas`. Al terminar, verifica igual que la vez anterior que
  las piezas exportadas no cambian.
- **Una URL por asset y por estado.** El plugin captura un estado a la vez, así que cada estado
  es un asset distinto. Formato: `/portadas/<id>?rec=1`.
- **Idioma (decisión de Augusto, 1 nov).** Todo lo del mundo de los bancos va **solo en
  español**, también en la versión en inglés del portafolio: el sitio de Cardinal, las
  pantallas de la app, la tabla del Backoffice y los nombres de empresas. Los datos (llaves,
  valores en bruto, nombres de variables) van **siempre en inglés**, como ya están. Lo único que
  cambia con el idioma es el selector de modo de Fleet: `lang=en` solo existe para
  `c1-selector-cerrado` y `c1-selector-abierto` ("Modo" → "Mode"; los nombres de los modos no
  se traducen).
- **Aislado y centrado.** Con `?rec=1`, solo el asset, centrado en una página con fondo
  `#EDEDED`. Ese fondo no es parte del asset. El asset va en un contenedor con `id="asset"`.
- **Tamaño nativo**, el mismo de las recreaciones. Augusto escala en Figma.
- **Tokens del repo.** Nada de colores ni medidas nuevos salvo lo que esta spec define. Las
  fuentes tienen que estar cargadas al abrir la URL.
- **Capas limpias para el plugin.** Todo lo que se vaya a animar por separado es su propio
  elemento, no un texto dentro de otro. Por ejemplo, cada valor del snippet de c3 o cada celda
  de la fila que se llena.
- **Índice.** `/portadas` muestra la lista de todos los enlaces, agrupados por portada. Es la guía de captura de Augusto. Incluye también las pantallas de `/c1-portadas`,
  **solo en español** (Augusto, 1 nov): los PNG en inglés siguen en el repo y en su URL
  actual, pero no en la guía.
- **Entrada desde la raíz.** En `localhost:5173/` agrega un enlace visible a `/portadas`.
- Lo que esta spec marca 🟡 es propuesta: se construye así, pero se anota como 🟡 en
  DECISIONS.md para que Augusto lo confirme al verlo.

## c1-portada (fondo field)
1. **`c1-selector-cerrado`**, 3 estados: valor `Default`, `Banco Norte` y `Banco Cardinal`.
   Es el mismo select de la pestaña Variables de `c1-instanciar-y-cambiar-banco`, con el
   rótulo "Modo" encima.
2. **`c1-selector-abierto`**, 3 estados: el popover abierto, con el check y el resaltado de
   hover en el valor actual (Default, Banco Norte o Banco Cardinal). Opciones en este orden:
   Default, Banco Norte, Banco Cardinal.
3. **`c1-cursor`**: un puntero de flecha genérico, negro con borde blanco, en SVG, de 24 px
   de alto. No lo copies de ningún sistema operativo.
4. **Pantallas:** ya existen en `/c1-portadas`. Enlázalas desde el índice: ScreenRegister en
   Default y Norte, ScreenOtp en Norte y Cardinal, y ScreenEvaluation en Cardinal y Default.

## c2-portada (fondo mark #B0642C)
5. **`c2-encargo`**, 2 estados: vacío y escrito. Es la caja donde Augusto le escribe a Claude.
   - Una caja de mensaje genérica: esquinas redondeadas, fondo `#FAF9F5`, texto `#1F1D1B` y
     botón de enviar en `#C96442`.
   - 🟡 No copies la interfaz real de Claude. Augusto pone el logo en Figma desde el kit
     oficial. En el lugar del logo, deja un cuadro vacío de 24 × 24 con `id="logo"`.
   - Estado escrito: "Banco Cardinal, Chile".
6. **`c2-sitio-cardinal`**: el sitio web ficticio de Banco Cardinal dentro de un navegador.
   - **Un sitio web, no un formulario.** Es la portada (home) de un banco tradicional, con mucho
     menú y un banner con personas. Así se distingue a primera vista del componente de Figma.
   - Es el mismo sitio que va a leer la skill en `c2-skill-a-modo-figma`. Hazlo como una ruta
     propia, `/sitio-cardinal`, con la página completa. El asset de la portada es la parte de
     arriba vista dentro de un navegador.
   - Usa los patrones comunes de las webs de bancos chilenos (revisados el 1 nov), **sin copiar
     a ningún banco real**: ni su diagramación particular, ni sus colores, ni sus textos.
   - Con los tokens de Cardinal: Source Serif 4 en títulos, IBM Plex Sans en texto, primary
     `#B33F76`, radios 4 y fondo blanco. Trata de usted. Íconos de Phosphor, como el resto
     del repo.
   - Secciones, de arriba abajo. Los textos son 🟡; los productos salen de base-a2:
     1. **Barra de segmentos**, delgada: Personas, Empresas (activo), Inversiones y Banca
        Privada. A la derecha, Sucursales y Ayuda.
     2. **Header:** logo de Cardinal (círculo frambuesa con la C y "Banco Cardinal"). Menú:
        Cuentas, Tarjetas, Créditos, Inversiones, Seguros y Comercio exterior. Un buscador.
        Botones "Hágase cliente" (secundario) y "Banca en línea" (primario).
     3. **Banner principal** con personas: la foto que ya usa app-banco. Titular "Cuenta
        Corriente Pyme", bajada "Ábrala 100 % en línea en pocos minutos." (los textos de la
        app), botón "Abrir mi cuenta" y enlace "Ver requisitos". Indicadores de carrusel
        01 · 02 · 03 con el primero activo.
     4. **Accesos rápidos**, "¿Qué necesita hoy?": seis tarjetas con ícono. Abrir una cuenta,
        Pedir un crédito, Tarjetas de crédito, Leasing, Pagar a proveedores y Sucursales.
     5. **Productos destacados:** tres tarjetas con Capital de trabajo, Leasing y Tarjeta de
        crédito empresas. Cada una con una línea de texto y un enlace "Conocer más".
     6. **Aviso de seguridad:** una banda con "Banco Cardinal nunca le pedirá sus claves por
        correo ni por teléfono."
     7. **Pie de página** con mapa del sitio: Conózcanos, Productos, Ayuda, Información legal y
        Encuéntrenos. Sin teléfonos ni direcciones (podrían ser reales). Íconos de redes
        genéricos, sin enlace.
   - Solo en español.
   - Marco del navegador para el asset: barra gris con tres puntos y una barra de dirección
     **sin texto**. Ningún dominio, porque podría existir.
   - Assets: `c2-sitio-cardinal` (el navegador con la vista de 1440 × 900, desde arriba) y
     `c2-sitio-cardinal-completo` (la página entera sin navegador, a 1440 de ancho).
7. **`c2-valores`**: los tres valores que flotan, cada uno como asset propio.
   - `c2-valor-tipografia`: "Source Serif 4", escrito en Source Serif 4.
   - `c2-valor-color`: muestra cuadrada de `#B33F76` y el texto "#B33F76".
   - `c2-valor-radio`: "4px", solo el valor, como "#B33F76" y "Source Serif 4" (Augusto,
     1 nov; antes "borderRadius 4"). Es igual en los dos idiomas.
   - Estilo de los tres: fondo blanco, texto `#1F1D1B` en M PLUS 1 Code de 15 px (salvo el de
     tipografía), relleno de 8 × 14, radio de 6 y sombra suave
     (`0 8px 22px rgba(0,0,0,.28), 0 2px 4px rgba(0,0,0,.12)`).
8. **Datos para el panel de variables (no es un asset).** Augusto captura el panel real de
   Figma con el plugin y agrega a mano las columnas de modo. Para eso necesita la lista de
   variables que se ven en la portada.
   - En `/portadas`, agrega una sección "Variables de la portada c2" con una tabla de texto
     simple: nombre exacto de la variable, tipo y valor en Default, Banco Norte y Banco
     Cardinal.
   - De 5 a 8 filas, las primeras de `styles` según `docs/figma-archivo-design-system.md`.
     Tienen que estar las tres que reciben los valores: el primary main, el radio del botón y
     la tipografía h1. El radio del botón es `button/borderRadius`, el del grupo `button`, y
     no `shape/buttonRadius` (Augusto, 1 nov). Nombres exactos de ese documento.
   - No recrees la interfaz de Figma en código.
9. **Vista previa del formulario:** ScreenRegister en Default y en Cardinal. Agrega la
   combinación ScreenRegister + Cardinal a `/c1-portadas` y a `npm run covers`.

## c3-portada (fondo on-field-muted #C3D0CF)
10. **`c3-snippet`**: el JSON de la solicitud `a41f-90c2` de base-a2, en modo oscuro.
    - Llaves y valores, en este orden: requestId "a41f-90c2", applicantName "Panadería Los
      Almendros", applicantDocument "76.482.193-9", product ["capital_trabajo"], stage
      "evaluacion" y state "activa".
    - M PLUS 1 Code. 🟡 Colores: fondo `#1F1D1B`, llaves `#EAE4DA`, valores `#9CC3CF`,
      comillas y puntuación `#9E9992`. Esquinas redondeadas.
    - **Cada valor, con sus comillas, es su propio elemento.**
11. **`c3-valores`**: los seis valores en bruto que flotan, cada uno como asset propio, con el
    mismo estilo de los valores de c2: `a41f-90c2`, `Panadería Los Almendros`, `76.482.193-9`,
    `capital_trabajo`, `evaluacion` y `activa`.
12. **`c3-tabla`**, 2 estados: con la fila de `a41f-90c2` vacía y con la fila llena.
    - Es la tabla de `c3-backoffice-chile`, sin filtros ni el resto de la pantalla.
    - Cabecera más cinco filas de base-a2: d4e7-1b5a, b95d-2a47, **a41f-90c2**, 5a0e-d73f y
      7c03-e1b8.
    - En el estado vacío, la fila de a41f-90c2 conserva su alto y su borde, pero no tiene texto.
    - Cada celda de esa fila es su propio elemento.

## Cierre
- Una entrada en DECISIONS.md con lo marcado 🟡, una fila en PLAN.md y un commit `feat:`.
- Al final, la lista de URLs del índice con sus estados.
