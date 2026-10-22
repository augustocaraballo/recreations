# c3-estilos-de-etapa · Pieza 14

**Caso 3** · Imagen fija (PNG) · Producto: `products/backoffice.md` §1, §4 y §6

## Qué tiene que probar
Caption: "Recreación de un color y una jerarquía. El PM ve cómo queda la etapa antes de guardarla."
Que son dos clics y que el resultado se ve antes de guardar.

## Frame
1040 × 624 a 1x (alto provisional).

## Contenido
- Header de la app y sidebar **colapsado** (Etapas y estados activo).
- Header de la vista: "Etapas y estados" · control segmentado con **Diseño** activo · botón primario **Guardar**.
- **Árbol de etapas**:
  - `registro` Registro, con `otp` OTP debajo y con sangría.
  - `evaluacion` Evaluación, **seleccionada** (fondo sky 1).
  - `oferta` Oferta.
  - `firma` Firma.
- **Panel derecho**, de arriba abajo:
  1. Vista previa: el badge "Evaluación" en relleno claro amarillo, sobre fondo gray 1.
  2. **Jerarquía**: 4 botones con un badge de muestra cada uno; **relleno claro** elegido.
  3. **Color**: 7 muestras circulares; **amarillo** elegido, con anillo sky 5.

## Interacciones
Ninguna. Es una imagen: el estado elegido se monta fijo.

## No puede aparecer
Estados en el árbol, selección múltiple, conexiones entre etapas ni el modo Configuración.

## Checklist
- [ ] El badge de la vista previa usa exactamente los tokens de relleno claro amarillo (fondo yellow 1, texto yellow 8).
- [ ] Guardar está en el header, no en el panel.
- [ ] En inglés: Stages & statuses, Setup / Style, Save, Emphasis, Solid · Subtle · Outline · Text only, Underwriting.

## Export
`npm run capture -- c3-estilos-de-etapa` y `npm run capture -- c3-estilos-de-etapa --lang en`.
