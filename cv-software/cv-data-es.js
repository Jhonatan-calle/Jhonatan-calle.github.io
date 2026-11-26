/* ============================================================================
   cv-data-es.js — CONTENIDO del CV (software engineering, versión en español)
   Editable desde index_es.html: «Descargar datos» baja este mismo archivo.
   ========================================================================== */

window.CV_DATA = {
  idioma: "es",
  storageKey: "cv-software:es:v1",
  fileName: "cv-data-es.js",
  locale: "es-AR",

  ui: {
    missingData: "No se encontró el archivo de datos. Tiene que estar en la misma carpeta que el HTML.",
    edit: "Editar",
    done: "Listo",
    statusEdit: "Modo edición: hacé clic en cualquier texto y escribí.",
    statusSaved: "Guardado en este navegador · «Descargar datos» lo deja en el repo",
    statusSaveFail: "No se pudo guardar en el navegador",
    confirmDelete: "¿Eliminar? Esta acción no se puede deshacer.",
    newBullet: "Nueva viñeta",
    newItem: "Nuevo puesto",
    newItemBullet: "Descripción de la tarea o del proyecto.",
    newSubject: "Nueva materia",
    addSubject: "materia",
    addSubjectTitle: "Agregar una materia",
    delSubject: "Quitar esta materia",
    generatedOn: "Generado desde la página el",
    downloadComment: "Reemplazá con este archivo el del repo.",
    statusDownloaded: "Descargado el archivo de datos · reemplazá el del repo",
    badImport: "el archivo no tiene la forma esperada (falta «secciones»)",
    statusImported: "Datos importados desde",
    statusImportFail: "No se pudo importar",
    statusReadFail: "No se pudo leer el archivo",
    confirmReset: "¿Volver al archivo original? Se pierden los cambios guardados en este navegador.",
    statusRestored: "Restaurado desde el archivo original",
    statusStartSaved: "Mostrando cambios guardados en este navegador · «Restaurar» vuelve al archivo",
    pdfTitle: "CV-Jhonatan-Calle-ES"
  },

  nombre: "JHONATAN CALLE",
  rol: "INGENIERO DE SOFTWARE",

  contacto: [
    { texto: "jhonatancallegaleano@gmail.com", url: "mailto:jhonatancallegaleano@gmail.com" },
    { texto: "Portfolio", url: "https://jhonatan-calle.github.io/" },
    { texto: "LinkedIn", url: "https://www.linkedin.com/in/jhonatan-calle-galeano/" },
    { texto: "3585715866", url: "tel:+5493585715866" },
    { texto: "Río Cuarto - Córdoba", url: "" }
  ],

  secciones: [
    {
      tipo: "texto",
      titulo: "Resumen",
      parrafos: [
        "Ingeniero de software en formación, con el 86,96 % de la Licenciatura en Ciencias de la Computación completada. Experiencia en sistemas web y móviles, APIs REST, bases de datos y Docker, con foco en resolver problemas reales y entregar soluciones mantenibles."
      ]
    },

    {
      tipo: "skills",
      titulo: "Habilidades técnicas",
      grupos: [
        { nombre: "Lenguajes y backend", detalle: "Java, Python, C, Dart, TypeScript, JavaScript, API REST, Docker, Postman" },
        { nombre: "Frontend y mobile", detalle: "React, Next.js, Flutter, React Native, HTML, CSS, JSP" },
        { nombre: "Bases de datos", detalle: "PostgreSQL, MySQL, MongoDB, Firebase, Prisma" },
        { nombre: "Herramientas y prácticas", detalle: "Git, Linux, Scrum, Agile development, testing" },
        { nombre: "IA y desarrollo asistido", detalle: "Claude, Gemini Pro, OpenCode; planes, criterios de aceptación y revisión de código" },
        { nombre: "Idiomas", detalle: "Español nativo · Inglés B2 avanzado" }
      ]
    },

    {
      tipo: "experiencia",
      titulo: "Experiencia",
      items: [
        {
          titulo: "Proyecto de extensión UNRC",
          fecha: "06/2025 - 12/2025",
          subtitulo: "A beneficio del club Juan Bautista Alberdi (Plataforma Club Deportivo)",
          vinetas: [
            {
              texto: "Aplicación web para la administración y consulta de reservas del Club Alberdi de la ciudad de Río Cuarto. El proyecto fue supervisado por docentes, pero liderado y ejecutado por un grupo de estudiantes beneficiarios del programa.",
              enlace: { texto: "Ver repo", url: "https://github.com/ddalio/proyecto-alberdi-unrc-2025" }
            }
          ]
        },
        {
          titulo: "App Chul Hak San — Escuela de Taekwondo",
          fecha: "09/2026 - presente",
          subtitulo: "Expo · React Native · TypeScript · Supabase — Publicada en Google Play",
          vinetas: [
            {
              texto: "App para alumnos, instructores y directivos: interfaz interactiva para alumnos y, para instructores y directivos, registro de clases, asistencia, pedidos de indumentaria, auditoría y estadísticas poblacionales.",
              enlace: { texto: "Ver en Play Store", url: "https://play.google.com/store/apps/details?id=com.obvio.chsalfa" }
            }
          ]
        },
        {
          titulo: "La Óptica — E-commerce",
          fecha: "08/2026 - presente",
          subtitulo: "Next.js · TypeScript · Prisma · PostgreSQL · MercadoPago",
          vinetas: [
            {
              texto: "Tienda en línea para óptica: catálogo de lentes y accesorios, carrito, pagos con MercadoPago, cotización de envíos en tiempo real y panel de administración con roles, órdenes y control de stock.",
              enlace: { texto: "Ver repo", url: "https://github.com/Jhonatan-calle/web-optica" }
            }
          ]
        },
        {
          titulo: "Ayudante de Segunda",
          fecha: "03/2024 - 06/2024",
          subtitulo: "",
          vinetas: [
            {
              texto: "Ayudante de segunda en la materia [3410] Introducción a la Computación y Programación I, a cargo de la comisión del profesor Guillermo Rojo.",
              enlace: { texto: "", url: "" }
            }
          ]
        }
      ]
    },

    {
      tipo: "experiencia",
      titulo: "Proyectos destacados",
      items: [
        {
          titulo: "App de gestión de negocios",
          fecha: "En curso",
          subtitulo: "React Native · Expo · Supabase",
          vinetas: [
            {
              texto: "Diseño e implementación de una app móvil para gestión de negocios: turnos, administración de clientes y estadísticas orientadas a marketing.",
              enlace: { texto: "Ver repo", url: "https://github.com/Jhonatan-calle/mobile-scheduling-app" }
            }
          ]
        },
        {
          titulo: "Billetera virtual web",
          fecha: "03/2025 - 06/2025",
          subtitulo: "Docker · tests · encriptación de datos sensibles",
          vinetas: [
            {
              texto: "Proyecto universitario de billetera virtual: creación de base de datos con modelos de cada identidad, con tests y validaciones para cada una. Uso de Docker en desarrollo y encriptamiento de información sensible.",
              enlace: { texto: "Ver repo", url: "https://github.com/AlieniAgustin/obvio-wallet" }
            }
          ]
        }
      ]
    },

    {
      tipo: "experiencia",
      titulo: "Educación",
      items: [
        {
          titulo: "Licenciatura en Ciencias de la Computación",
          fecha: "2021 - presente",
          subtitulo: "Universidad Nacional de Río Cuarto — 86,96 % de la carrera completada (3295 h)",
          vinetas: []
        }
      ]
    },

    {
      tipo: "materias",
      titulo: "Materias aprobadas (26)",
      materias: [
        { nombre: "Inteligencia Artificial" },
        { nombre: "Algoritmos I" },
        { nombre: "Algoritmos II" },
        { nombre: "Programación Avanzada" },
        { nombre: "Análisis y Diseño de Sistemas" },
        { nombre: "Ingeniería de Software" },
        { nombre: "Taller de Diseño de Software" },
        { nombre: "Bases de Datos" },
        { nombre: "Introducción a la Algorítmica y Programación" },
        { nombre: "Análisis Comparativo de Lenguajes" },
        { nombre: "Sistemas Operativos" },
        { nombre: "Organización del Procesador" },
        { nombre: "Computabilidad y Complejidad" },
        { nombre: "Autómatas y Lenguajes" },
        { nombre: "Simulación" },
        { nombre: "Estadística" },
        { nombre: "Cálculo I" },
        { nombre: "Cálculo II" },
        { nombre: "Lógica Matemática Elemental" },
        { nombre: "Introducción al Álgebra" },
        { nombre: "Álgebra" },
        { nombre: "Geometría y Álgebra Lineal" },
        { nombre: "Metodología de la Investigación" },
        { nombre: "Seminario de Redacción Informativa" },
        { nombre: "Estudio de la Realidad Nacional" },
        { nombre: "Inglés" }
      ]
    }
  ]
};
