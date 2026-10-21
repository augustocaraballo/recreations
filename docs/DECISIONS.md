# Bitácora de decisiones

Una entrada por decisión: fecha, qué y porqué. La más reciente va arriba y manda.
Si una corrección es una regla general, también se actualiza `DESIGN.md` en el mismo
commit. Claude lee solo las 10 entradas más recientes.

## 2026-10-21
- **Ancho de diseño único de 1040 px** (antes 800), exportado a 1600. Label y caption pasan
  a 13/18 y la regla es "ningún texto por debajo de 10 px en el sitio", en lugar de "texto
  mínimo de 14 px a 1x". Las alturas de las specs de c3 se reescalaron ×1,3 (siguen siendo
  provisionales) y el escalado de la pieza 16, de ×1,5 a ×1,95. Se documenta la excepción
  "panorámica" de 1280 px, sin usarla. *Porqué: las interfaces enterprise se usan a
  1280–1440 y comprimirlas a 800 las hace ver falsas; un solo ancho mantiene el sistema
  consistente entre piezas.*
- **TypeScript 7 y Vite 8.** Son las versiones que instaló npm en el scaffold. Si algo raro
  falla (un error de tipos que no tiene sentido, un plugin que no carga), lo primero que se
  sospecha es la versión. *Porqué: las dos son recientes y es posible que todavía no todo el
  ecosistema esté al día con ellas.*
- **Valores de partida.** Los valores de DESIGN.md que no se han visto renderizados (alto
  de cada frame, margen de la hoja, switch, control segmentado, foco de los campos, escala
  ×1,5 de la pieza 16) son una propuesta. Augusto los valida en la primera revisión de cada
  pieza. *Porqué: el sistema se definió por escrito, sin Figma.*
- **Repo aparte, Vite y una sola rama (main).** *Porqué: no hay rutas, SEO ni servidor. Vite
  arranca al instante y ahorra a Claude leer la documentación de Next. Nada se publica, así
  que no hace falta una rama de trabajo.*
- **Español e inglés desde el día uno**, con las cadenas en `src/i18n/` y el glosario.
  *Porqué: traducir el MDX y los diagramas es barato; volver a abrir las recreaciones cada
  vez que cambie el MDX, no.*
- **"Estado", nunca "Situación"**, en la columna y en el filtro. *Porqué: es el nombre por
  defecto y la palabra que usan los PM.*
- **Pieza 17: el arrastre ocurre en el panel izquierdo**, no en la cabecera de la tabla.
  *Porqué: en el MVP no se arrastraban las cabeceras.*
- **Pieza 17 selecciona Solicitante**, la misma columna de la pieza 16. *Porqué: la 17 da
  el contexto y la 16 el detalle; se leen como una secuencia.*
- **Pieza 18: la pestaña nueva es "Riesgo", tipo API.** *Porqué: Riesgo y Firma eran las
  pestañas que solían ser API, y así se ve el select de APIs.*
- **Filtros sin botón propio; un "Aplicar filtros" para todos.** *Porqué: así funcionaba el
  producto real.*
- **Sin filtro de producto.** *Porqué: hay flujos en que el solicitante no elige producto.*

## 2026-10-19
- **Chile y Banco Norte**; el documento de la empresa es el RUT. *Porqué: el caso 3 muestra
  un cliente concreto con su país.*
- **Poppins, Phosphor y tokens propios**, con Atlassian/Jira como referencia de estructura.
  *Porqué: que no se reconozca shadcn ni Atlassian.*
- **El cursor es el de Augusto**: los videos se graban a mano, no con animaciones
  programadas. *Porqué: realismo.*
