# Diseño de Bercky

Esta carpeta junta las decisiones de diseño de Bercky y material de referencia para consultar cuando toquemos la UI. No es código de la app: nada de acá se importa ni se ejecuta.

- Investigación de diseño: https://claude.ai/artifact/QCoP94tf23g8VXkdJQtB5X
- Exploración tipográfica (canvas): https://claude.ai/artifact/Ev9Ajk5nZ4kPryfqP74X6G

## Decisiones tomadas

- Alcance: solo el barrio de Bernal (Quilmes), no todo Quilmes.
- Colores de marca: azul y blanco. Modo claro por defecto, oscuro opcional.
- Salen Paquito, Playfair Display y Noto Sans.
- La zona pasa a ser una lista cerrada de sectores de Bernal, no texto libre.
- Los avistamientos se separan de los comentarios, con lugar y hora estructurados.
- Los refugios tienen su propia sección en `/refugios`.
- Nada de métricas ni testimonios inventados.

## Pendiente

- Elegir tipografía. Candidatas:
  - A: Bricolage Grotesque
  - B: Young Serif + Onest
  - C: Gabarito + Figtree
  - D: Zilla Slab + Public Sans
- Definir la lista de sectores de Bernal.
- Muro de reencuentros: queda para más adelante.

## Referencias

Son material de lectura. A propósito no están instaladas como skills de agente (no viven en `.claude/skills`), así ninguna herramienta las aplica sola y los cambios se hacen de a poco y a mano. Si más adelante querés convertir una en skill, copiá su carpeta a `.claude/skills/`.

Los archivos están copiados tal cual de su repo de origen, sin cambios.

| Carpeta | Para qué sirve en Bercky | Leer primero | Origen | Licencia |
| --- | --- | --- | --- | --- |
| `references/hallmark/` | Dirección visual, tipografía, modo oscuro, estados de interacción y revisión final de pantallas | `SKILL.md`, `references/fonts.md`, `references/dark-mode.md`, `references/interaction-and-states.md`, `references/review-finish.md` | https://github.com/Nutlope/hallmark | MIT |
| `references/taste-skill/` | Textos de la UI sin muletillas de IA, fotos de mascotas, tarjetas de reportes y movimiento | `SKILL.md`, `references/copy-tells.md`, `references/copy-voice.md`, `references/photos.md`, `references/cards.md` | https://github.com/Leonxlnx/taste-skill | MIT |
| `references/jakub/` | Ajuste fino: tipografía, accesibilidad, color, layout, animaciones con Motion y revisión de interfaz | `better-typography/SKILL.md`, `better-accessibility/SKILL.md`, `better-colors/SKILL.md`, `interface-review/SKILL.md`, `make-interfaces-feel-better/SKILL.md` | https://github.com/jakubkrehel/skills y https://github.com/jakubkrehel/make-interfaces-feel-better | MIT |
| `references/ui-ux-pro-max/` | Tablas de combinaciones tipográficas, paletas y razonamiento de UI por tipo de producto | `ui-reasoning.csv`, `colors.csv`, `typography.csv` | https://github.com/nextlevelbuilder/ui-ux-pro-max-skill | MIT |

En `ui-ux-pro-max`, las filas que más aplican a Bercky son Pet Tech App, Non-profit/Charity y Hyperlocal Services. Tomalas como punto de partida, no como receta: la paleta de Bercky ya está decidida (azul y blanco).

De cada repo solo se copiaron archivos Markdown o CSV, más su `LICENSE`. Se dejaron afuera imágenes, scripts y JSON.
