# CV · puesto en la UNI

CV editable en el navegador, pensado para puestos en la universidad. Es la
variante que **sí muestra** las ayudantías de Escuela de Verano 2024/2025.

```
variantes/uni/
├── index.html   la página (A4)
├── cv.css       estilos de pantalla e impresión
├── cv-data.js   ← vista: ids de ../../perfil.js
├── cv.js        dibuja la hoja, editor y botones
└── fonts/       Open Sans (400, 600, 700 e itálica)
```

## Ver y editar

Abrir `index.html` con doble clic (funciona sin servidor). **Editar** permite
escribir sobre el texto; **Descargar datos** baja un snapshot y **Restaurar**
vuelve al archivo del repo. Los cambios se guardan en `cv-uni:v1`.

Para cambiar qué se muestra, editar los ids en `cv-data.js`. Para cambiar un
texto, editarlo en `../../perfil.js`.

## Descargar el PDF

```bash
cd ~/Documentos/portfolio/cv/variantes/uni
npx --yes playwright@1.65.1 pdf --paper-format A4 \
  "file://$PWD/index.html" /tmp/opencode/cv-uni.pdf
```

También sirve **Descargar PDF** → *Guardar como PDF* (A4, sin márgenes).

## Publicación

Antes vivía en `https://jhonatan-calle.github.io/cv-uni/`. Al unificar los CV
en `cv/`, la ruta pasó a `https://jhonatan-calle.github.io/cv/variantes/uni/`.
El link viejo ya no apunta al CV.

## Notas

- Tipografía Open Sans; medidas (banda de 46 mm, línea teal a 23 mm, nombre
  25 pt, cuerpo 11 pt) se ajustan en las variables de `cv.css`.
- `../../perfil.js` conserva todo el historial; esta variante elige sólo lo
  relevante para la UNI.
