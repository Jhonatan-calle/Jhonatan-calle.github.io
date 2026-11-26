/* ============================================================================
   VISTA · CV de software en español
   Los textos viven en ../../perfil.js. Acá sólo se elige qué se muestra.
   Para editar textos: línea «Editar» de la página; para cambiar la selección,
   agregar/quitar ids en `secciones`.
   ========================================================================== */

var P = window.CV_PERFIL;
if (!P) {
  document.write("<p>No se encontró la base de datos: cargá <code>../../perfil.js</code> antes de este archivo.</p>");
} else {
  window.CV_DATA = P.vista({
    idioma: "es",
    storageKey: "cv-software:es:v1",
    fileName: "cv-data-es.js",
    rol: "INGENIERO DE SOFTWARE",
    pdfTitle: "CV-Jhonatan-Calle-ES",
    contacto: "es",
    secciones: [
      { tipo: "texto", titulo: "Resumen", parrafos: [P.resumenes.software] },
      { tipo: "experiencia", titulo: "Educación", ids: ["educacion"] },
      {
        tipo: "skills",
        titulo: "Habilidades técnicas",
        grupos: ["lenguajesBackend", "frontendMobile", "basesDatos", "herramientas", "ia", "idiomas"]
      },
      {
        tipo: "experiencia",
        titulo: "Experiencia",
        ids: ["extensionUNRC", "chulHakSan", "optica", "ayudanteSegunda"]
      },
      {
        tipo: "experiencia",
        titulo: "Proyectos destacados",
        ids: ["gestionNegocios", "billetera"]
      },
      { tipo: "materias", titulo: "Materias aprobadas (26)", ids: "todas" }
    ]
  });
}
