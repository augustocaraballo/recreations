# Recreaciones: instrucciones para Claude Code

Este repo produce las **piezas visuales** del portafolio de Augusto: recreaciones de
interfaces internas (el Backoffice del caso 3 y Fleet UI del caso 1). Son prototipos de
alta fidelidad con **solo** las interacciones que muestra cada pieza. No son aplicaciones.
Cada pieza termina como un PNG o un MP4 que se copia al repo del sitio (`mi-portafolio`).

## Quién soy
Product Designer híbrido (diseño + front-end). Estoy aprendiendo Git, React y Vite.

## Cómo trabajamos
- Respóndeme en español, corto y directo. Explica cada decisión técnica en una o dos frases.
- Código, nombres y comentarios en inglés. Commits en español, con Conventional Commits
  (`feat:`, `fix:`, `docs:`, `chore:`, `content:` para textos de interfaz y traducciones).
- **Planifica antes de construir.** Para cada pieza, primero un plan corto (qué
  componentes reutilizas, cuáles creas y qué interacciones tiene). Nada de código sin que
  yo lo apruebe.
- Commits pequeños. Antes de cada uno, resume en una o dos frases qué cambia y por qué.
  El push lo hago yo.
- No instales dependencias fuera de la lista de `docs/ARCHITECTURE.md` sin decirme para
  qué sirven y esperar mi aprobación.

## Qué leer, y nada más
Lee solo lo que la tarea necesita. Cada archivo de más gasta tokens.

| Siempre, al empezar | Para construir una pieza | Solo cuando haga falta |
| --- | --- | --- |
| `docs/ARCHITECTURE.md` | `docs/PLAN.md` (cuál toca y su estado) | `docs/GLOSSARY.md`, al escribir textos en inglés |
| `docs/DESIGN.md` | `docs/pieces/<id>.md` | `docs/DECISIONS.md`: las 10 entradas más recientes |
| | `docs/products/<producto>.md`: solo las secciones que cita la spec | |

- No leas `node_modules/`, `exports/` ni los archivos de otras piezas.
- Antes de crear un componente, mira qué hay en `src/system/`. Primero se reutiliza.
- Si dos fuentes se contradicen, manda la primera: `DECISIONS.md` (la entrada más
  reciente) > `pieces/<id>.md` > `DESIGN.md` > `products/<producto>.md`.

## Flujo de una pieza
1. Lee la spec y propón el plan. Espera mi aprobación.
2. Construye solo lo que la spec dice que se ve o se usa.
3. Revisa tu trabajo: `npm run check` y `npm run shot <id>` (en es y en en). Mira las
   capturas y compáralas con la checklist de la spec antes de pasármela.
4. Dime qué URL abrir con `npm run dev`. Yo la reviso y corrijo.
5. Cada corrección mía va a `docs/DECISIONS.md` (fecha, qué y porqué). Si es una regla
   general, como "el azul de los botones más claro", actualiza también `DESIGN.md` en el
   mismo commit. Así la pieza siguiente la aplica sin releer la bitácora.
6. Cuando la apruebe: commit, estado en `docs/PLAN.md` y captura final
   (`npm run capture -- <id>` y `npm run capture -- <id> --lang en`) o, si es video, te
   aviso cuando haya grabado para correr `npm run encode`.

### Si la pieza es video
- Grabo con Cmd+Shift+5 en Chrome, pantalla completa, en `?rec=1`, y recorto en
  QuickTime. No cambio nada de color: la curva de `encode.sh` vale para todos los videos.
- Comando: `npm run encode -- <grabación> <id> [--lang en] [--hold-start s] [--end s] [--cut a-b]… [--speed f] [--full]`.
  Siempre con `--`; sin él, npm se come las opciones. Lo mismo en
  `npm run capture -- <id> --lang en`. `--cut` se repite, uno por tramo.
- **Grabaciones de apps reales** (Figma, Claude desktop), no de una pieza en `?rec=1`:
  van con `--full`. No busca el frame: deja la pantalla completa y saca el alto de la
  grabación (3024 × 1724 da 1600 × 912). La pieza no necesita carpeta en `src/pieces/`.
  Si se ven las esquinas redondeadas de la ventana con el fondo de pantalla detrás, se
  agrega `--crop <px>`: recorta lo mismo por los cuatro lados (12 en una ventana de macOS
  a 2x, radio ~40 px) y el alto sale de la nueva proporción. Revisa las cuatro esquinas.
  La curva de color es la misma, y la tolerancia al verificar es ±5 en vez de ±2: se
  miden colores conocidos de la app (por ejemplo, el lienzo de Figma y el primary del
  banco), porque no hay campo ni hoja. Ver `DECISIONS.md` (14 nov).
- Ritmo por defecto: 1,5 s quieto al inicio, unos 3 s quietos después de la última acción
  y más de 5 s en total (así el sitio muestra el botón de pausa). Si la toma no los trae,
  ajústalos con `--hold-start` y `--end` (y `--cut` para acortar en el medio), sin
  pedirme que regrabe.
- `--speed` acelera solo la toma; los quietos del inicio y del final quedan iguales.
  Máximo 1,4×, y un factor menor si hay un arrastre.
- Verificación obligatoria antes de pasármelo:
  - campo, hoja y un color de acento medidos **en Chrome** (Playwright con
    `channel: 'chrome'`), no en Vista Previa ni con ffmpeg, a ±2 del token (±5 en
    grabaciones de apps reales, con `--full`);
  - MP4 y póster de 1600 × el alto exacto del frame;
  - póster sin etiquetas de color;
  - confirmar, mirando los cuadros, que la última acción se ve completa antes del quieto
    final (el póster muestra su resultado).
- Si algo no cuadra, se corrige el script, no la grabación.

Una pieza por sesión. Al terminar, yo hago `/clear` y la siguiente arranca desde estos
documentos, no desde la conversación.

## Reglas de contenido
- Datos ficticios, solo los de `docs/products/`. No inventes datos, nombres, cifras ni
  textos de interfaz nuevos. Si falta uno, pregúntame.
- Ningún banco ni cliente real. El banco es Banco Norte, en Chile.
- La interfaz no debe reconocerse como shadcn/ui ni como Atlassian.
- Toda cadena visible va en los archivos de idioma (es y en), nunca escrita en el JSX.
