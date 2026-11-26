# CV · software engineering (ES / EN)

Dos versiones del mismo CV, **editables desde el navegador**, con el mismo
sistema que `cv-uni/` pero enfocado en puestos de software. `cv-uni/` queda
intacto: es el CV para la universidad.

```
cv-software/
├── index_es.html   hoja A4 en español
├── index_en.html   hoja A4 en inglés
├── cv-data-es.js   ← contenido editable en español
├── cv-data-en.js   ← contenido editable en inglés
├── cv.js           render + editor + guardado
├── cv.css          hoja A4, Impresión y lista de materias
└── fonts/          Open Sans 400/600/700 + itálica
```

## Editar

Abrí `index_es.html` o `index_en.html` con doble clic (funciona sin servidor).

1. **Editar** habilita la escritura sobre cualquier texto del CV.
2. Aparecen **＋ viñeta**, **＋ entrada**, **＋ materia** y **✕** para agregar
   o borrar ítems. Las 26 materias se editan una por una.
3. Los cambios se guardan solos en **ese navegador**. Cada idioma usa su propia
   clave (`cv-software:es:v1` / `cv-software:en:v1`), así no se pisan.
4. Para dejarlos en el repo: **Descargar datos** baja `cv-data-es.js` o
   `cv-data-en.js`; reemplazá el archivo correspondiente. **Restaurar** vuelve
   al del repo.

## Generar los PDFs

Los PDFs publicados viven en `../assets/`. Para regenerarlos:

```bash
cd ~/Documentos/portfolio/cv-software
npx --yes playwright@1.65.1 pdf --paper-format A4 \
  --wait-for-selector '.materias li' \
  "file://$PWD/index_es.html" ../assets/cv-jhonatan_es.pdf
npx --yes playwright@1.65.1 pdf --paper-format A4 \
  --wait-for-selector '.materias li' \
  "file://$PWD/index_en.html" ../assets/cv-jhonatan_en.pdf
```

La primera vez Playwright descarga Chromium. También se puede usar
**Descargar PDF** en la página y elegir *Guardar como PDF*.

Resultado esperado: 2 páginas A4 por idioma, sin recortes. Verificar con:

```bash
pdfinfo ../assets/cv-jhonatan_es.pdf | grep Pages
pdftotext -layout ../assets/cv-jhonatan_en.pdf - | head
```

## Links del portfolio

- `index.html` (inglés) → `assets/cv-jhonatan_en.pdf`
- `index_es.html` (español) → `assets/cv-jhonatan_es.pdf`

## Contenido

El porcentaje de carrera (86,96 %) sale del rendimiento académico de UNRC
(26 materias aprobadas, 3295 h). La lista de materias está ordenada por
relevancia para la industria, con **Inteligencia Artificial** primero, y no
incluye notas ni intentos desaprobados. Los proyectos con resultado comercial
(app de taekwondo y La Óptica) figuran en **Experiencia**, no se repiten en
Proyectos destacados.

Las ayudantías de Escuela de Verano 2024/2025 **no se incluyen en este CV** por
no aportar a un puesto de software, pero **no se eliminaron del perfil**:
siguen en `../cv-uni/cv-data.js` y en `~/AGENTS.md` para futuras versiones.
Los demás datos y preferencias están centralizados en `~/AGENTS.md` bajo
«CV / perfil profesional».
