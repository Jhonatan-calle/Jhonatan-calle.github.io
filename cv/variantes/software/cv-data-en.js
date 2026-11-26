/* ============================================================================
   VIEW · software CV, English version
   Content lives in ../../perfil.js. This file only selects what is shown.
   Edit texts with the page's "Edit" button; to change the selection,
   add/remove ids in `secciones`.
   ========================================================================== */

var P = window.CV_PERFIL;
if (!P) {
  document.write("<p>Data file not found: load <code>../../perfil.js</code> before this file.</p>");
} else {
  window.CV_DATA = P.vista({
    idioma: "en",
    storageKey: "cv-software:en:v1",
    fileName: "cv-data-en.js",
    rol: "SOFTWARE ENGINEER",
    pdfTitle: "CV-Jhonatan-Calle-EN",
    contacto: "en",
    secciones: [
      { tipo: "texto", titulo: "Summary", parrafos: [P.resumenes.software] },
      { tipo: "experiencia", titulo: "Education", ids: ["educacion"] },
      {
        tipo: "skills",
        titulo: "Technical skills",
        grupos: ["lenguajesBackend", "frontendMobile", "basesDatos", "herramientas", "ia", "idiomas"]
      },
      {
        tipo: "experiencia",
        titulo: "Experience",
        ids: ["extensionUNRC", "chulHakSan", "optica", "ayudanteSegunda"]
      },
      {
        tipo: "experiencia",
        titulo: "Selected projects",
        ids: ["gestionNegocios", "billetera"]
      },
      { tipo: "materias", titulo: "Courses passed (26)", ids: "todas" }
    ]
  });
}
