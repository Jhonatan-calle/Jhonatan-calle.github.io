/* ============================================================================
   VISTA · CV para puesto backend (PAGOS360), en español
   Criterios confirmados: perfil honesto en formación, Node.js sólo como
   entorno Next.js, sin AWS, disponibilidad en el CV y remuneración en el mail.
   Los textos viven en ../../perfil.js.
   ========================================================================== */

var P = window.CV_PERFIL;
if (!P) {
  document.write("<p>No se encontró la base de datos: cargá <code>../../perfil.js</code> antes de este archivo.</p>");
} else {
  window.CV_DATA = P.vista({
    idioma: "es",
    storageKey: "cv-backend:v1",
    fileName: "cv-data.js",
    rol: "BACKEND DEVELOPER · JAVA / APIs REST",
    pdfTitle: "CV-Jhonatan-Calle-Backend",
    contacto: "es",
    secciones: [
      { tipo: "texto", titulo: "Resumen", parrafos: [P.resumenes.backend] },
      { tipo: "experiencia", titulo: "IA en el flujo de desarrollo", ids: ["iaBackend"] },
      { tipo: "experiencia", titulo: "Educación", ids: ["educacion"] },
      {
        tipo: "skills",
        titulo: "Habilidades técnicas",
        grupos: ["backendJava", "nodeNext", "basesDatos", "practicasBackend", "iaAgentes", "idiomas"]
      },
      {
        tipo: "experiencia",
        titulo: "Experiencia",
        ids: ["optica", "chulHakSan", "billetera", "extensionUNRC", "ayudanteSegunda"]
      },
      { tipo: "experiencia", titulo: "Proyectos destacados", ids: ["gestionNegocios"] },
      {
        tipo: "materias",
        titulo: "Formación relevante",
        ids: ["ia", "ingSoftware", "bd", "alg1", "alg2", "progAvanzada", "so"]
      },
      { tipo: "texto", titulo: "Disponibilidad", parrafos: [P.disponibilidad] }
    ]
  });
}
