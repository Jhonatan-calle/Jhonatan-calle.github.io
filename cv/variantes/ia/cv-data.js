/* ============================================================================
   VISTA · CV para analista funcional / coordinación de IA (español)
   Los textos viven en ../../perfil.js. Acá se elige qué se muestra.
   ========================================================================== */

var P = window.CV_PERFIL;
if (!P) {
  document.write("<p>No se encontró la base de datos: cargá <code>../../perfil.js</code> antes de este archivo.</p>");
} else {
  window.CV_DATA = P.vista({
    idioma: "es",
    storageKey: "cv-ia:v1",
    fileName: "cv-data.js",
    rol: "ANALISTA FUNCIONAL · COORDINACIÓN DE IA",
    pdfTitle: "CV-Jhonatan-Calle-IA",
    contacto: "es",
    secciones: [
      { tipo: "texto", titulo: "Resumen", parrafos: [P.resumenes.ia] },
      { tipo: "experiencia", titulo: "IA y coordinación de agentes", ids: ["iaAgentes"] },
      { tipo: "experiencia", titulo: "Educación", ids: ["educacion"] },
      {
        tipo: "skills",
        titulo: "Habilidades",
        grupos: ["analisis", "iaAgentes", "backendDatos", "frontend", "verificacion", "idiomasIA"]
      },
      {
        tipo: "experiencia",
        titulo: "Experiencia",
        ids: ["chulHakSan", "gestionNegocios", "optica", "extensionUNRC"]
      },
      { tipo: "experiencia", titulo: "Proyectos destacados", ids: ["billetera"] },
      {
        tipo: "materias",
        titulo: "Formación relevante",
        ids: ["ia", "ingSoftware", "analisisDiseno", "bd", "alg1", "so"]
      },
      { tipo: "texto", titulo: "Disponibilidad", parrafos: [P.disponibilidad] }
    ]
  });
}
