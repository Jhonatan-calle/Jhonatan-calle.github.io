# CV de Jhonatan — base única

Todo lo de los CV vive acá. **La fuente es `perfil.js`, no los PDFs**: los PDFs
se regeneran cuando se necesitan.

```
cv/
├── perfil.js      ← BASE DE DATOS: todo el historial, una sola vez
├── README.md      ← este índice + decisiones aprendidas
├── variantes/
│   ├── software/  ← inglés y español
│   ├── ia/        ← analista funcional / coordinación de IA
│   ├── backend/   ← backend developer (PAGOS360), español
│   ├── fullstack/ ← full stack Java/Spring + React (salud/fintech), español
│   └── uni/       ← CV para la universidad
└── pdf/           ← artefactos generados (es, en, ia, backend, fullstack)
```

## Cómo adaptar un CV (el flujo rápido)

1. Copiar una carpeta de `variantes/` y cambiar el nombre.
2. En el `cv-data.js` nuevo, editar sólo `P.vista({...})`: idioma, `storageKey`,
   `rol`, `pdfTitle` y la lista de `secciones`.
3. Cada sección elige ids: `ids: ["chulHakSan", "optica"]`,
   `grupos: ["lenguajesBackend"]`, `ids: "todas"` para las 26 materias.
4. Los textos nuevos se cargan en `perfil.js` (items, resúmenes, grupos,
   disponibilidad), nunca se copian en la variante.
5. Generar el PDF con el comando del README de la variante y verificar con
   `pdfinfo` / `pdftotext`.

`perfil.js.vista()` arma el `window.CV_DATA` que esperan los `cv.js`. Los ids son
estables: no cambiar el id de un item que ya usa una variante.

**Editar en el navegador:** «Editar» escribe sobre el texto y guarda en
`localStorage` con la clave de esa variante (no se pierden ediciones al mover
carpetas). «Descargar datos» baja un snapshot completo: sirve como respaldo,
pero para cambiar la *selección* se edita el `cv-data.js`.

## Decisiones aprendidas (no volver a preguntar)

- Orden por defecto: Resumen → Educación → Habilidades → Experiencia →
  Proyectos → Materias. La variante IA agrega su sección de IA después del
  resumen y cierra con Disponibilidad.
- IA primero en las materias, sin notas ni intentos desaprobados; 86,96 % y
  3295 h visibles en Educación.
- Proyectos con resultado comercial (taekwondo, La Óptica) van en Experiencia y
  no se repiten en Proyectos destacados.
- 2 páginas A4 legibles. Entregable en ES y EN salvo las variantes de un solo
  idioma (IA, backend y fullstack son español).
- Ayudante de Escuela de Verano 2024/2025: **fuera del CV de software y del de
  IA**, pero **dentro de `perfil.js`** (y de la variante uni).
- Sin DNI, sin intentos desaprobados, sin ingresos económicos.
- Remuneración pretendida: no definida; va en el mail, no en el CV.
- Disponibilidad para postulaciones: full time, remoto (Río Cuarto) y puede
  viajar.
- Para puestos backend: **no inventar años de experiencia ni AWS**; Node.js se
  menciona sólo como entorno Next.js (ver `variantes/backend/README.md`).
- Para puestos full stack con Java/Spring: usar `gestionProyecto` como evidencia
  real de Spring Boot y decir «en formación», nunca «experiencia sólida» (ver
  `variantes/fullstack/README.md`).

El perfil cronológico y los datos fijos están en `~/AGENTS.md`, sección
«CV / perfil profesional».
