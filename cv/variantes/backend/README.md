# CV · backend developer (PAGOS360)

Variante **en español** para el puesto de backend developer con Java/Node.js e
IA en el flujo de desarrollo. Sale de `../../perfil.js` como las demás.

```
variantes/backend/
├── index.html   hoja A4 (español)
├── cv-data.js   ← vista: ids de ../../perfil.js
├── cv.js        render + editor + guardado
├── cv.css       hoja A4 e impresión
└── fonts/       Open Sans
```

## Generar el PDF

```bash
cd ~/Documentos/portfolio/cv/variantes/backend
npx --yes playwright@1.65.1 pdf --paper-format A4 \
  --wait-for-selector '.materia' \
  "file://$PWD/index.html" ../../pdf/cv-jhonatan-backend.pdf
pdfinfo ../../pdf/cv-jhonatan-backend.pdf | grep Pages
```

## Decisiones de esta variante (confirmadas 2026-11-26)

- El puesto pide 3+ años de backend Ssr/Sr. **No se inventan**: el resumen
  dice «desarrollador en formación» y experiencia práctica entre 2024 y 2026.
- Node.js aparece como **entorno Next.js**, no como dominio: no se incluye el
  proyecto de préstamos (React/Node/MongoDB) que figura en el maestro.
- **No se menciona AWS**: no hay evidencia en el perfil.
- La remuneración va en el mail, no en el CV. Disponibilidad: full time,
  remoto desde Río Cuarto, puede viajar.

Para editar textos o sumar experiencia real, tocar `../../perfil.js`; para
cambiar qué se muestra, tocar los ids de `cv-data.js`.
