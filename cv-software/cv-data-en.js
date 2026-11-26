/* ============================================================================
   cv-data-en.js — CONTENT of the CV (software engineering, English version)
   Editable from index_en.html: "Save data" downloads this same file.
   ========================================================================== */

window.CV_DATA = {
  idioma: "en",
  storageKey: "cv-software:en:v1",
  fileName: "cv-data-en.js",
  locale: "en-US",

  ui: {
    missingData: "Data file not found. It must be in the same folder as the HTML file.",
    edit: "Edit",
    done: "Done",
    statusEdit: "Edit mode: click any text and start typing.",
    statusSaved: "Saved in this browser · \"Save data\" writes it back to the repo",
    statusSaveFail: "Could not save in this browser",
    confirmDelete: "Delete? This cannot be undone.",
    newBullet: "New bullet",
    newItem: "New position",
    newItemBullet: "Description of the task or project.",
    newSubject: "New course",
    addSubject: "course",
    addSubjectTitle: "Add a course",
    delSubject: "Remove this course",
    generatedOn: "Generated from the page on",
    downloadComment: "Replace the file in the repo with this one.",
    statusDownloaded: "Data file downloaded · replace the one in the repo",
    badImport: "the file does not have the expected shape (missing \"secciones\")",
    statusImported: "Data imported from",
    statusImportFail: "Could not import",
    statusReadFail: "Could not read the file",
    confirmReset: "Go back to the original file? Changes saved in this browser will be lost.",
    statusRestored: "Restored from the original file",
    statusStartSaved: "Showing changes saved in this browser · \"Restore\" goes back to the file",
    pdfTitle: "CV-Jhonatan-Calle-EN"
  },

  nombre: "JHONATAN CALLE",
  rol: "SOFTWARE ENGINEER",

  contacto: [
    { texto: "jhonatancallegaleano@gmail.com", url: "mailto:jhonatancallegaleano@gmail.com" },
    { texto: "Portfolio", url: "https://jhonatan-calle.github.io/" },
    { texto: "LinkedIn", url: "https://www.linkedin.com/in/jhonatan-calle-galeano/" },
    { texto: "+54 9 358 571 5866", url: "tel:+5493585715866" },
    { texto: "Río Cuarto, Córdoba, Argentina", url: "" }
  ],

  secciones: [
    {
      tipo: "texto",
      titulo: "Summary",
      parrafos: [
        "Software engineer in training, with 86.96% of the BSc in Computer Science completed. Experience building web and mobile systems, REST APIs, databases and Docker-based workflows, focused on solving real problems and shipping maintainable software."
      ]
    },

    {
      tipo: "skills",
      titulo: "Technical skills",
      grupos: [
        { nombre: "Languages & backend", detalle: "Java, Python, C, Dart, TypeScript, JavaScript, REST APIs, Docker, Postman" },
        { nombre: "Frontend & mobile", detalle: "React, Next.js, Flutter, React Native, HTML, CSS, JSP" },
        { nombre: "Databases", detalle: "PostgreSQL, MySQL, MongoDB, Firebase, Prisma" },
        { nombre: "Tools & practices", detalle: "Git, Linux, Scrum, Agile development, testing" },
        { nombre: "AI-assisted development", detalle: "Claude, Gemini Pro, OpenCode; planning, acceptance criteria and code review" },
        { nombre: "Languages", detalle: "Spanish (Native) · English (B2 Upper-Intermediate)" }
      ]
    },

    {
      tipo: "experiencia",
      titulo: "Experience",
      items: [
        {
          titulo: "UNRC Extension Project",
          fecha: "06/2025 - 12/2025",
          subtitulo: "For Club Juan Bautista Alberdi (Sports Club Platform)",
          vinetas: [
            {
              texto: "Web application for managing and querying reservations of Club Alberdi in Río Cuarto. The project was supervised by faculty but led and built by a group of students from the program.",
              enlace: { texto: "View repo", url: "https://github.com/ddalio/proyecto-alberdi-unrc-2025" }
            }
          ]
        },
        {
          titulo: "Chul Hak San App — Taekwondo School",
          fecha: "09/2026 - present",
          subtitulo: "Expo · React Native · TypeScript · Supabase — Published on Google Play",
          vinetas: [
            {
              texto: "App for students, instructors and directors: an interactive interface for students, plus class logging, attendance, merchandise orders, auditing and population statistics for staff.",
              enlace: { texto: "View on Play Store", url: "https://play.google.com/store/apps/details?id=com.obvio.chsalfa" }
            }
          ]
        },
        {
          titulo: "La Óptica — E-commerce",
          fecha: "08/2026 - present",
          subtitulo: "Next.js · TypeScript · Prisma · PostgreSQL · MercadoPago",
          vinetas: [
            {
              texto: "Online store for an optical shop: lens and accessory catalog, cart, MercadoPago payments, real-time shipping quotes and an admin panel with roles, orders and stock control.",
              enlace: { texto: "View repo", url: "https://github.com/Jhonatan-calle/web-optica" }
            }
          ]
        },
        {
          titulo: "Teaching Assistant",
          fecha: "03/2024 - 06/2024",
          subtitulo: "",
          vinetas: [
            {
              texto: "Teaching assistant for [3410] Introduction to Computing and Programming I, for Prof. Guillermo Rojo's course.",
              enlace: { texto: "", url: "" }
            }
          ]
        }
      ]
    },

    {
      tipo: "experiencia",
      titulo: "Selected projects",
      items: [
        {
          titulo: "Business Management Mobile App",
          fecha: "In progress",
          subtitulo: "React Native · Expo · Supabase",
          vinetas: [
            {
              texto: "Design and implementation of a mobile app for business management: appointment scheduling, client management and marketing-oriented statistics.",
              enlace: { texto: "View repo", url: "https://github.com/Jhonatan-calle/mobile-scheduling-app" }
            }
          ]
        },
        {
          titulo: "Web Virtual Wallet",
          fecha: "03/2025 - 06/2025",
          subtitulo: "Docker · testing · encryption of sensitive data",
          vinetas: [
            {
              texto: "University project: database design with models for each identity, tests and validations, Docker in development and encryption of sensitive information.",
              enlace: { texto: "View repo", url: "https://github.com/AlieniAgustin/obvio-wallet" }
            }
          ]
        }
      ]
    },

    {
      tipo: "experiencia",
      titulo: "Education",
      items: [
        {
          titulo: "BSc in Computer Science",
          fecha: "2021 - present",
          subtitulo: "Universidad Nacional de Río Cuarto — 86.96% of the degree completed (3295 hours)",
          vinetas: []
        }
      ]
    },

    {
      tipo: "materias",
      titulo: "Courses passed (26)",
      materias: [
        { nombre: "Artificial Intelligence" },
        { nombre: "Algorithms I" },
        { nombre: "Algorithms II" },
        { nombre: "Advanced Programming" },
        { nombre: "Systems Analysis and Design" },
        { nombre: "Software Engineering" },
        { nombre: "Software Design Workshop" },
        { nombre: "Databases" },
        { nombre: "Introduction to Algorithms and Programming" },
        { nombre: "Comparative Language Analysis" },
        { nombre: "Operating Systems" },
        { nombre: "Processor Organization" },
        { nombre: "Computability and Complexity" },
        { nombre: "Automata and Languages" },
        { nombre: "Simulation" },
        { nombre: "Statistics" },
        { nombre: "Calculus I" },
        { nombre: "Calculus II" },
        { nombre: "Elementary Mathematical Logic" },
        { nombre: "Introduction to Algebra" },
        { nombre: "Algebra" },
        { nombre: "Geometry and Linear Algebra" },
        { nombre: "Research Methodology" },
        { nombre: "Informative Writing Seminar" },
        { nombre: "National Reality Studies" },
        { nombre: "English" }
      ]
    }
  ]
};
