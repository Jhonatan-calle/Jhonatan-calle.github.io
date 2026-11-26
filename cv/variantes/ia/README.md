# CV · analista funcional y coordinación de IA

Variante **en español** del CV, adaptada al puesto de análisis funcional,
coordinación de agentes de IA y verificación de resultados.

```
variantes/ia/
├── index.html   hoja A4 (español)
├── cv-data.js   ← vista: ids de ../../perfil.js
├── cv.js        render + editor + guardado
├── cv.css       hoja A4 e impresión
└── fonts/       Open Sans
```

Todo el contenido está en `../../perfil.js`. Acá se elige qué se muestra y se
redacta lo específico del puesto (resumen, sección de IA, disponibilidad).

## Editar

Abrir `index.html`, apretar **Editar** y escribir. Los cambios se guardan en
`cv-ia:v1` en este navegador. **Descargar datos** baja un snapshot;
**Restaurar** vuelve al archivo original. Para cambiar la selección, editar
los ids en `cv-data.js`.

## Generar el PDF

```bash
cd ~/Documentos/portfolio/cv/variantes/ia
npx --yes playwright@1.65.1 pdf --paper-format A4 \
  --wait-for-selector '.materia' \
  "file://$PWD/index.html" ../../pdf/cv-jhonatan-ia.pdf
pdfinfo ../../pdf/cv-jhonatan-ia.pdf | grep Pages
```

No se modifican los links del portfolio: este PDF es para la postulación.

## Notas

- Ejemplo de IA confirmado por Jhonatan el 2026-11-26: un agente propuso
  consultar Supabase directo y agregar una dependencia nativa en la app de
  taekwondo; se detectó que rompía `AuthGlobal` y las OTA, se le devolvió la
  spec con esas restricciones y se verificó con `typecheck`/`lint` y BD local.
- Disponibilidad: full time, remoto desde Río Cuarto, puede viajar.
  **Remuneración no incluida**: va en el mail de postulación.
- Los ítems que no van en esta variante (Ayudante de Segunda, ayudantías de
  verano) siguen en `../../perfil.js`.
