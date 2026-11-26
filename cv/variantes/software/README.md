# CV · software engineering (ES / EN)

Dos versiones del mismo CV, editables desde el navegador. Es la variante
general para puestos de software; `../ia/` y `../uni/` son adaptaciones
específicas.

```
variantes/software/
├── index_es.html    hoja A4 en español
├── index_en.html    hoja A4 en inglés
├── cv-data-es.js    ← vista en español (selecciona ids de ../../perfil.js)
├── cv-data-en.js    ← vista en inglés
├── cv.js            render + editor + guardado
├── cv.css           hoja A4, impresión y lista de materias
└── fonts/           Open Sans 400/600/700 + itálica
```

## Editar

Abrir `index_es.html` o `index_en.html`. **Editar** habilita la escritura;
aparecen **＋ viñeta**, **＋ entrada**, **＋ materia** y **✕**. Los cambios se
guardan solos en ese navegador con clave propia por idioma
(`cv-software:es:v1` / `cv-software:en:v1`). **Descargar datos** baja un
snapshot; **Restaurar** vuelve al archivo del repo.

Para cambiar *qué se muestra*, editar los ids en `cv-data-es.js` /
`cv-data-en.js`. Para cambiar *un texto*, editarlo en `../../perfil.js`.

## Generar los PDFs

```bash
cd ~/Documentos/portfolio/cv/variantes/software
npx --yes playwright@1.65.1 pdf --paper-format A4 \
  --wait-for-selector '.materias li' \
  "file://$PWD/index_es.html" ../../pdf/cv-jhonatan_es.pdf
npx --yes playwright@1.65.1 pdf --paper-format A4 \
  --wait-for-selector '.materias li' \
  "file://$PWD/index_en.html" ../../pdf/cv-jhonatan_en.pdf
pdfinfo ../../pdf/cv-jhonatan_es.pdf | grep Pages
```

Resultado esperado: 2 páginas A4 por idioma.

## Links del portfolio

- `index.html` → `cv/pdf/cv-jhonatan_en.pdf`
- `index_es.html` → `cv/pdf/cv-jhonatan_es.pdf`

## Contenido

El 86,96 % sale del rendimiento de UNRC (26 materias aprobadas, 3295 h). Las
materias están ordenadas por relevancia industrial, con Inteligencia
Artificial primero, sin notas ni intentos desaprobados. Los proyectos con
resultado comercial figuran en **Experiencia**, no se repiten en Proyectos
destacados.

Las ayudantías de Escuela de Verano 2024/2025 **no se muestran acá**, pero siguen
en `../../perfil.js` (`verano2024`, `verano2025`) y en `../uni/`. Los datos fijos
y preferencias están en `~/AGENTS.md`.
