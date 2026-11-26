/* ============================================================================
   VISTA · CV Full Stack (Java/Spring + React), en español
   Perfil honesto: no dice «experiencia sólida» ni años. Los textos viven en
   ../../perfil.js; acá sólo se elige qué se muestra.
   ========================================================================== */

var P = window.CV_PERFIL;
if (!P) {
  document.write("<p>No se encontró la base de datos: cargá <code>../../perfil.js</code> antes de este archivo.</p>");
} else {
  window.CV_DATA = P.vista({
    idioma: "es",
    storageKey: "cv-fullstack:v1",
    fileName: "cv-data.js",
    rol: "FULL STACK DEVELOPER · JAVA / REACT",
    pdfTitle: "CV-Jhonatan-Calle-FullStack",
    contacto: "es",
    secciones: [
      { tipo: "texto", titulo: "Resumen", parrafos: [P.resumenes.fullstack] },
      { tipo: "experiencia", titulo: "IA en el flujo de desarrollo", ids: ["iaBackend"] },
      { tipo: "experiencia", titulo: "Educación", ids: ["educacion"] },
      {
        tipo: "skills",
        titulo: "Habilidades técnicas",
        grupos: ["springFlowable", "frontend", "basesDatos", "practicasBackend", "iaAgentes", "idiomas"]
      },
      {
        tipo: "experiencia",
        titulo: "Experiencia",
        ids: ["gestionProyecto", "optica", "chulHakSan", "extensionUNRC"]
      },
      {
        tipo: "experiencia",
        titulo: "Proyectos destacados",
        ids: ["gestionNegocios", "billetera"]
      },
      {
        tipo: "materias",
        titulo: "Formación relevante",
        ids: ["ia", "ingSoftware", "bd", "analisisDiseno"]
      },
      { tipo: "texto", titulo: "Disponibilidad", parrafos: [P.disponibilidad] }
    ]
  });
}
