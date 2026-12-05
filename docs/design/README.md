# Diseño de Bercky

Esta carpeta junta las decisiones de diseño de Bercky y una selección corta de referencias para consultar cuando toquemos la UI. No es código de la app: nada de acá se importa ni se ejecuta.

- Investigación de diseño: https://claude.ai/artifact/QCoP94tf23g8VXkdJQtB5X
- Exploración tipográfica y diseño del home (canvas): https://claude.ai/artifact/Ev9Ajk5nZ4kPryfqP74X6G

## Decisiones tomadas

- Alcance: solo el barrio de Bernal (Quilmes), no todo Quilmes.
- Tipografía: Gabarito para titulares y Figtree para texto.
- Colores: azul (`#1E3A8A`) y blanco, con tokens en `app/globals.css` (`brand`, `brand-soft`, `photo` y los estados `lost`, `found`, `transit`). Modo claro por defecto.
- Nada de métricas ni testimonios inventados: la franja "Hoy en Bernal" usa datos reales y se oculta si da cero.

## Pendiente

- Lista cerrada de sectores de Bernal para la zona (sin cambiar tablas, se sigue guardando en `zonereport`).
- Avistamientos separados de los comentarios, con lugar y hora (requiere cambio de esquema).
- Página propia de refugios en `/refugios`.
- Muro de reencuentros, cuando haya historias reales.

## Referencias

Son material de lectura, no skills instaladas. Se dejaron solo las que sirven para una app mobile hecha con Next, Tailwind y Motion. Están copiadas tal cual de su repo de origen.

| Archivo | Para qué sirve en Bercky |
| --- | --- |
| `references/hallmark/SKILL.md` | Las reglas de piso (sección The Floor): tokens, foco visible, nada inventado, nada de estética IA |
| `references/hallmark/references/craft.md` | Detalles de terminación |
| `references/hallmark/references/interaction-and-states.md` | Estados de botones, links y formularios |
| `references/hallmark/references/microinteractions.md` | Hover, press y transiciones chicas |
| `references/hallmark/references/responsive.md` | Comportamiento en mobile y desktop |
| `references/hallmark/references/imagery.md` | Fotos y placeholders |
| `references/hallmark/references/layout.md` | Grillas, anchos y ritmo vertical |
| `references/taste-skill/references/copy-tells.md` | Frases que delatan texto generado, para revisar el copy |
| `references/taste-skill/references/copy-voice.md` | Cómo darle voz propia a los textos |
| `references/taste-skill/references/cards.md` | Diseño de cards, aplica a las de reportes |
| `references/jakub/better-typography/` | Escala, interlineado, cortes de línea y accesibilidad del texto |
| `references/jakub/better-accessibility/` | Foco, teclado, formularios, áreas táctiles y lectores de pantalla |
| `references/jakub/better-colors/contrast.md` | Contraste mínimo de texto y estados |
| `references/jakub/better-layout/` | Agrupación, alineación y espaciado |
| `references/jakub/better-motion/` | Entradas y salidas con Motion |
| `references/jakub/make-interfaces-feel-better/` | Pulido: radios, sombras, íconos, animaciones |

Origen y licencias (todas MIT): https://github.com/Nutlope/hallmark, https://github.com/Leonxlnx/taste-skill, https://github.com/jakubkrehel/skills y https://github.com/jakubkrehel/make-interfaces-feel-better. Cada carpeta conserva su `LICENSE`.
