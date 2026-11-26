# CV · Full Stack (Java/Spring + React)

Variante **en español** para el puesto de Desarrollador Full Stack (Java,
Spring, React, código existente y migración). Sale de `../../perfil.js`.

```
variantes/fullstack/
├── index.html   hoja A4 (español)
├── cv-data.js   ← vista: ids de ../../perfil.js
├── cv.js        render + editor + guardado
├── cv.css       hoja A4 e impresión
└── fonts/       Open Sans
```

## Generar el PDF

```bash
cd ~/Documentos/portfolio/cv/variantes/fullstack
npx --yes playwright@1.65.1 pdf --paper-format A4 \
  --wait-for-selector '.materia' \
  "file://$PWD/index.html" ../../pdf/cv-jhonatan-fullstack.pdf
pdfinfo ../../pdf/cv-jhonatan-fullstack.pdf | grep Pages
```

## Criterios (verificables)

- Java aparece por el proyecto grupal `BPMN-Proyecto` (Java 21, Spring Boot,
  Flyway, PostgreSQL, GitHub Actions) y por trabajos académicos. **No se afirma
  «experiencia sólida» ni una cantidad de años**: el resumen dice «en formación».
- React y Next.js están respaldados por La Óptica y projects del portfolio.
- «Trabajo sobre aplicaciones existentes» se apoya en la evolución de la app de
  taekwondo y en la continuación de proyectos ya iniciados.
- Modalidad del anuncio: híbrido 2x3 en CABA. El CV mantiene la disponibilidad
  real («remoto desde Río Cuarto, puede viajar»): **si aceptás mudarte, cambiar
  `P.disponibilidad` en `../../perfil.js` o pasar un texto propio en la vista**.
- Remuneración: no definida, va en el mail.

Para cambiar qué se muestra, editar los ids de `cv-data.js`; para cambiar un
texto, editar `../../perfil.js`.
