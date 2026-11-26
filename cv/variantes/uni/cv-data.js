/* ============================================================================
   VISTA · CV para puesto en la UNI
   Los textos viven en ../../perfil.js. Acá se elige qué se muestra.
   Esta es la única variante que incluye las ayudantías de Escuela de Verano.
   ========================================================================== */

var P = window.CV_PERFIL;
if (!P) {
  document.write("<p>No se encontró la base de datos: cargá <code>../../perfil.js</code> antes de este archivo.</p>");
} else {
  window.CV_DATA = P.vista({
    idioma: "es",
    storageKey: "cv-uni:v1",
    fileName: "cv-data.js",
    rol: "LC. EN CS. DE LA COMPUTACIÓN",
    pdfTitle: "CV-Jhonatan-Calle",
    contacto: "es",
    secciones: [
      { tipo: "texto", titulo: "Resumen", parrafos: [P.resumenes.uni] },
      {
        tipo: "experiencia",
        titulo: "Experiencia",
        ids: ["extensionUNRC", "verano2025", "verano2024", "ayudanteSegunda"]
      },
      {
        tipo: "experiencia",
        titulo: "Proyectos destacados",
        ids: ["chulHakSanCorto", "opticaCorto", "billeteraCorto"]
      },
      {
        tipo: "skills",
        titulo: "Habilidades",
        grupos: ["uniBackend", "uniBases", "uniFrontend", "uniOtros", "uniIA"]
      },
      { tipo: "experiencia", titulo: "Educación", ids: ["educacionUni"] }
    ]
  });
}
