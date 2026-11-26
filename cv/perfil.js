/* ============================================================================
   perfil.js — BASE DE DATOS MAESTRA de los CV de Jhonatan
   ----------------------------------------------------------------------------
   Acá está TODO el historial, una sola vez. Las variantes no copian textos:
   en su cv-data.js eligen qué ids mostrar con CV_PERFIL.vista({...}).

   Para agregar experiencia nueva: sumar un item en items.es y items.en.
   Para crear un CV nuevo: copiar una carpeta de variantes y cambiar la vista.
   La fuente de verdad de preferencias y datos fijos es ~/AGENTS.md.
   ========================================================================== */

window.CV_PERFIL = {
  /* ---------------------------------------------------------------- contacto */
  contacto: {
    es: [
      { texto: "jhonatancallegaleano@gmail.com", url: "mailto:jhonatancallegaleano@gmail.com" },
      { texto: "Portfolio", url: "https://jhonatan-calle.github.io/" },
      { texto: "LinkedIn", url: "https://www.linkedin.com/in/jhonatan-calle-galeano/" },
      { texto: "3585715866", url: "tel:+5493585715866" },
      { texto: "Río Cuarto - Córdoba", url: "" }
    ],
    en: [
      { texto: "jhonatancallegaleano@gmail.com", url: "mailto:jhonatancallegaleano@gmail.com" },
      { texto: "Portfolio", url: "https://jhonatan-calle.github.io/" },
      { texto: "LinkedIn", url: "https://www.linkedin.com/in/jhonatan-calle-galeano/" },
      { texto: "+54 9 358 571 5866", url: "tel:+5493585715866" },
      { texto: "Río Cuarto, Córdoba, Argentina", url: "" }
    ]
  },

  /* ------------------------------------------------------ textos de la ui */
  ui: {
    es: {
      missingData: "No se encontró la base de datos. Cargá perfil.js antes del cv-data.js.",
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
      pdfTitle: "CV-Jhonatan-Calle"
    },
    en: {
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
      pdfTitle: "CV-Jhonatan-Calle"
    }
  },

  /* -------------------------------------------------------------- resúmenes */
  resumenes: {
    software: {
      es: "Ingeniero de software en formación, con el 86,96 % de la Licenciatura en Ciencias de la Computación completada. Experiencia en sistemas web y móviles, APIs REST, bases de datos y Docker, con foco en resolver problemas reales y entregar soluciones mantenibles.",
      en: "Software engineer in training, with 86.96% of the BSc in Computer Science completed. Experience building web and mobile systems, REST APIs, databases and Docker-based workflows, focused on solving real problems and shipping maintainable software."
    },
    ia: {
      es: "Analista funcional con formación en Ciencias de la Computación (86,96 % de la carrera) y experiencia práctica conduciendo agentes de IA en proyectos de software. Trabajo con especificaciones documentadas, mantengo el contexto entre tareas, cuestiono respuestas sin evidencia y verifico el resultado antes de darlo por cerrado."
    },
    uni: {
      es: "Estudiante avanzado de Ciencias de la Computación con experiencia en sistemas web y móviles, manejo de bases de datos y automatización de procesos en herramientas de gestión, procesamiento de datos y soporte técnico a usuarios."
    },
    backend: {
      es: "Desarrollador de software en formación (86,96 % de la Licenciatura en Ciencias de la Computación), con experiencia práctica entre 2024 y 2026 diseñando APIs REST, modelos de datos y servicios web y móviles con Java, Python, PostgreSQL y Docker. Uso agentes de IA en el flujo de desarrollo: doy contexto, reviso cada cambio y verifico con typecheck/lint y pruebas locales antes de cerrar."
    },
    fullstack: {
      es: "Desarrollador full stack en formación (86,96 % de la Licenciatura en Ciencias de la Computación). Trabajé con Java y Spring Boot en un proyecto grupal y con React, Next.js, TypeScript y PostgreSQL en aplicaciones web y móviles. Evolución y corrección de aplicaciones existentes, con asistentes de IA (Claude, OpenCode) y verificación de cada cambio."
    }
  },

  disponibilidad: {
    es: "Full time · Remoto (vivo en Río Cuarto, Córdoba) · Disponibilidad para viajar: sí.",
    en: "Full time · Remote (based in Río Cuarto, Córdoba) · Available to travel: yes."
  },

  /* ------------------------------------------------------------------ items
     Cada item existe una vez por idioma. Las variantes los eligen por id.
     Los ids son estables: nunca cambiar el id de un item ya usado.
  -------------------------------------------------------------------------- */
  items: {
    es: {
      educacion: {
        titulo: "Licenciatura en Ciencias de la Computación",
        fecha: "2021 - presente",
        subtitulo: "Universidad Nacional de Río Cuarto — 86,96 % de la carrera completada (3295 h)",
        vinetas: []
      },
      educacionUni: {
        titulo: "Licenciatura en Ciencias de la Computación",
        fecha: "2021 - presente",
        subtitulo: "Universidad Nacional de Río Cuarto — 86,96 % de la carrera aprobada",
        vinetas: []
      },
      extensionUNRC: {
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
      chulHakSan: {
        titulo: "App Chul Hak San — Escuela de Taekwondo",
        fecha: "2025 - 2026",
        subtitulo: "Expo · React Native · TypeScript · Supabase — Publicada en Google Play",
        vinetas: [
          {
            texto: "App para alumnos, instructores y directivos: interfaz interactiva para alumnos y, para instructores y directivos, registro de clases, asistencia, pedidos de indumentaria, auditoría y estadísticas poblacionales.",
            enlace: { texto: "Ver en Play Store", url: "https://play.google.com/store/apps/details?id=com.obvio.chsalfa" }
          }
        ]
      },
      chulHakSanCorto: {
        titulo: "App Chul Hak San — Escuela de Taekwondo",
        fecha: "2025 - 2026",
        subtitulo: "Publicada en Google Play",
        vinetas: [
          {
            texto: "App para alumnos, instructores y directivos: interfaz interactiva para alumnos y, para instructores y directivos, registro de clases, asistencia, pedidos de indumentaria, auditoría y estadísticas poblacionales.",
            enlace: { texto: "Ver en Play Store", url: "https://play.google.com/store/apps/details?id=com.obvio.chsalfa" }
          }
        ]
      },
      optica: {
        titulo: "La Óptica — E-commerce",
        fecha: "2025 - 2026",
        subtitulo: "Next.js · TypeScript · Prisma · PostgreSQL · MercadoPago",
        vinetas: [
          {
            texto: "Tienda en línea para óptica: catálogo de lentes y accesorios, carrito, pagos con MercadoPago, cotización de envíos en tiempo real y panel de administración con roles, órdenes y control de stock.",
            enlace: { texto: "Ver repo", url: "https://github.com/Jhonatan-calle/web-optica" }
          }
        ]
      },
      opticaCorto: {
        titulo: "La Óptica — E-commerce",
        fecha: "2025 - 2026",
        subtitulo: "",
        vinetas: [
          {
            texto: "Tienda en línea para óptica: catálogo de lentes y accesorios, carrito, pagos con MercadoPago, cotización de envíos en tiempo real y panel de administración con roles, órdenes y control de stock.",
            enlace: { texto: "Ver repo", url: "https://github.com/Jhonatan-calle/web-optica" }
          }
        ]
      },
      ayudanteSegunda: {
        titulo: "Ayudante de Segunda",
        fecha: "03/2024 - 06/2024",
        subtitulo: "",
        vinetas: [
          {
            texto: "Ayudante de segunda en la materia [3410] Introducción a la Computación y Programación I, a cargo de la comisión del profesor Guillermo Rojo.",
            enlace: { texto: "", url: "" }
          }
        ]
      },
      verano2025: {
        titulo: "Ayudante de Escuela de Verano",
        fecha: "2025",
        subtitulo: "La Rio",
        vinetas: []
      },
      verano2024: {
        titulo: "Ayudante de Escuela de Verano",
        fecha: "2024",
        subtitulo: "La Rio",
        vinetas: []
      },
      gestionNegocios: {
        titulo: "App de gestión de negocios",
        fecha: "Finalizado",
        subtitulo: "React Native · Expo · Supabase",
        vinetas: [
          {
            texto: "Diseño e implementación de una app móvil para gestión de negocios: turnos, administración de clientes y estadísticas orientadas a marketing.",
            enlace: { texto: "Ver repo", url: "https://github.com/Jhonatan-calle/mobile-scheduling-app" }
          }
        ]
      },
      billetera: {
        titulo: "Billetera virtual web",
        fecha: "03/2025 - 06/2025",
        subtitulo: "Docker · tests · encriptación de datos sensibles",
        vinetas: [
          {
            texto: "Proyecto universitario de billetera virtual: creación de base de datos con modelos de cada identidad, con tests y validaciones para cada una. Uso de Docker en desarrollo y encriptamiento de información sensible.",
            enlace: { texto: "Ver repo", url: "https://github.com/AlieniAgustin/obvio-wallet" }
          }
        ]
      },
      billeteraCorto: {
        titulo: "Billetera virtual web",
        fecha: "03/2025 - 06/2025",
        subtitulo: "",
        vinetas: [
          {
            texto: "Proyecto universitario de billetera virtual: creación de base de datos con modelos de cada identidad, con tests y validaciones para cada una. Uso de Docker en desarrollo y encriptamiento de información sensible.",
            enlace: { texto: "Ver repo", url: "https://github.com/AlieniAgustin/obvio-wallet" }
          }
        ]
      },
      iaAgentes: {
        titulo: "Conducción de agentes y verificación",
        fecha: "2026",
        subtitulo: "App Chul Hak San · specs cerradas en Markdown",
        vinetas: [
          {
            texto: "Contratos funcionales: specs cerradas en Markdown con alcance, reglas de negocio y criterios de aceptación (app Chul Hak San).",
            enlace: { texto: "", url: "" }
          },
          {
            texto: "Conducción de agentes: Claude, Gemini Pro y OpenCode; repregunto ante instrucciones ambiguas o respuestas sin evidencia.",
            enlace: { texto: "", url: "" }
          },
          {
            texto: "Verificación: revisión de cambios, typecheck/lint y prueba en entorno local antes de cerrar; no doy por terminada una tarea porque la IA lo afirme.",
            enlace: { texto: "", url: "" }
          },
          {
            texto: "Ejemplo concreto: en la app de taekwondo, un agente propuso resolver una pantalla consultando Supabase directamente y sumando una dependencia nativa. Detecté que rompía dos reglas del proyecto: las pantallas pasan por la capa de datos AuthGlobal y los cambios nativos cortan las OTA. Le devolví la spec cerrada con esas restricciones como contexto, y comprobé el resultado con typecheck/lint y en la BD local antes de cerrar la tarea.",
            enlace: { texto: "", url: "" }
          }
        ]
      },
      iaBackend: {
        titulo: "IA en el flujo de desarrollo",
        fecha: "2026",
        subtitulo: "Generación, revisión y verificación asistida",
        vinetas: [
          {
            texto: "Generación y revisión asistida: Claude, Gemini Pro y OpenCode para planes, código y documentación; descarto salidas que no respetan la arquitectura del proyecto.",
            enlace: { texto: "", url: "" }
          },
          {
            texto: "Caso concreto: un agente propuso consultar Supabase directo y agregar una dependencia nativa en la app de taekwondo; detecté que rompía la capa AuthGlobal y las OTA, ajusté la spec y verifiqué con typecheck/lint y la BD local.",
            enlace: { texto: "", url: "" }
          },
          {
            texto: "Verificación: no doy por terminada una tarea porque la IA lo afirme; reviso el diff y ejecuto pruebas en local antes de reportar el avance.",
            enlace: { texto: "", url: "" }
          }
        ]
      },
      /* Agregados tras el relevamiento del 2026-11-26: historial disponible,
         no se muestran en las variantes actuales hasta que se elijan. */
      launcher: {
        titulo: "obvioLauncher — launcher Android",
        fecha: "2026",
        subtitulo: "Kotlin · Jetpack Compose Material 3 · Gradle/AGP · JDK 21",
        vinetas: [
          {
            texto: "Launcher minimalista con hora, fecha, buscador, lista de aplicaciones y dock. Compila con assembleDebug (APK de 11,5 MB); pendiente de prueba en dispositivo.",
            enlace: { texto: "", url: "" }
          }
        ]
      },
      gestionProyecto: {
        titulo: "Gestión de procesos de negocio (UNRC)",
        fecha: "2026",
        subtitulo: "Java 21 · Spring Boot · Flowable BPMN/DMN · PostgreSQL · Docker Compose · GitHub Actions",
        vinetas: [
          {
            texto: "Proyecto final grupal de Gestión de Tecnologías y Procesos de Negocios: modelado BPMN/DMN con Flowable, persistencia en PostgreSQL, contenedores con Docker Compose e integración continua con Maven.",
            enlace: { texto: "Ver repo", url: "https://github.com/julivarea/BPMN-Proyecto" }
          },
          {
            texto: "Minería de procesos con PM4Py sobre los eventos del flujo de trabajo.",
            enlace: { texto: "", url: "" }
          }
        ]
      },
      redesProyecto: {
        titulo: "Chat distribuido (Sistemas Distribuidos)",
        fecha: "2026",
        subtitulo: "Node.js · WebSocket (ws) · HTML/JavaScript",
        vinetas: [
          {
            texto: "Trabajo práctico grupal: servidor de chat multi-sala con Node.js y WebSocket, con servidores interconectados.",
            enlace: { texto: "", url: "" }
          }
        ]
      },
      qaCatalogo: {
        titulo: "Catálogo de pruebas — App Chul Hak San",
        fecha: "2026",
        subtitulo: "248+ casos · 82 Smoke · ejecución en dispositivo",
        vinetas: [
          {
            texto: "Documentación de QA con catálogo de casos de prueba y conjunto Smoke para la app de taekwondo.",
            enlace: { texto: "", url: "" }
          }
        ]
      },
      /* Historial disponible para futuras variantes (no se muestra por defecto) */
      planEstudio: {
        titulo: "Plan de estudio (Flutter)",
        fecha: "",
        subtitulo: "Flutter · Firebase",
        vinetas: []
      },
      prestamosClientes: {
        titulo: "App de préstamos y clientes",
        fecha: "",
        subtitulo: "React · Node.js · MongoDB · Expo",
        vinetas: []
      },
      juegoBurbujas: {
        titulo: "Juego de burbujas + clima",
        fecha: "",
        subtitulo: "JavaScript · Canvas · REST API",
        vinetas: []
      }
    },

    en: {
      educacion: {
        titulo: "BSc in Computer Science",
        fecha: "2021 - present",
        subtitulo: "Universidad Nacional de Río Cuarto — 86.96% of the degree completed (3295 hours)",
        vinetas: []
      },
      educacionUni: {
        titulo: "BSc in Computer Science",
        fecha: "2021 - present",
        subtitulo: "Universidad Nacional de Río Cuarto — 86.96% of the degree passed",
        vinetas: []
      },
      extensionUNRC: {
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
      chulHakSan: {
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
      chulHakSanCorto: {
        titulo: "Chul Hak San App — Taekwondo School",
        fecha: "09/2026 - present",
        subtitulo: "Published on Google Play",
        vinetas: [
          {
            texto: "App for students, instructors and directors: an interactive interface for students, plus class logging, attendance, merchandise orders, auditing and population statistics for staff.",
            enlace: { texto: "View on Play Store", url: "https://play.google.com/store/apps/details?id=com.obvio.chsalfa" }
          }
        ]
      },
      optica: {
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
      opticaCorto: {
        titulo: "La Óptica — E-commerce",
        fecha: "08/2026 - present",
        subtitulo: "",
        vinetas: [
          {
            texto: "Online store for an optical shop: lens and accessory catalog, cart, MercadoPago payments, real-time shipping quotes and an admin panel with roles, orders and stock control.",
            enlace: { texto: "View repo", url: "https://github.com/Jhonatan-calle/web-optica" }
          }
        ]
      },
      ayudanteSegunda: {
        titulo: "Teaching Assistant",
        fecha: "03/2024 - 06/2024",
        subtitulo: "",
        vinetas: [
          {
            texto: "Teaching assistant for [3410] Introduction to Computing and Programming I, for Prof. Guillermo Rojo's course.",
            enlace: { texto: "", url: "" }
          }
        ]
      },
      verano2025: {
        titulo: "Summer School Assistant",
        fecha: "2025",
        subtitulo: "La Rio",
        vinetas: []
      },
      verano2024: {
        titulo: "Summer School Assistant",
        fecha: "2024",
        subtitulo: "La Rio",
        vinetas: []
      },
      gestionNegocios: {
        titulo: "Business Management Mobile App",
        fecha: "Completed",
        subtitulo: "React Native · Expo · Supabase",
        vinetas: [
          {
            texto: "Design and implementation of a mobile app for business management: appointment scheduling, client management and marketing-oriented statistics.",
            enlace: { texto: "View repo", url: "https://github.com/Jhonatan-calle/mobile-scheduling-app" }
          }
        ]
      },
      billetera: {
        titulo: "Web Virtual Wallet",
        fecha: "03/2025 - 06/2025",
        subtitulo: "Docker · testing · encryption of sensitive data",
        vinetas: [
          {
            texto: "University project: database design with models for each identity, tests and validations, Docker in development and encryption of sensitive information.",
            enlace: { texto: "View repo", url: "https://github.com/AlieniAgustin/obvio-wallet" }
          }
        ]
      },
      billeteraCorto: {
        titulo: "Web Virtual Wallet",
        fecha: "03/2025 - 06/2025",
        subtitulo: "",
        vinetas: [
          {
            texto: "University project: database design with models for each identity, tests and validations, Docker in development and encryption of sensitive information.",
            enlace: { texto: "View repo", url: "https://github.com/AlieniAgustin/obvio-wallet" }
          }
        ]
      },
      iaAgentes: {
        titulo: "AI agent coordination and verification",
        fecha: "2026",
        subtitulo: "Chul Hak San App · closed specs in Markdown",
        vinetas: [
          {
            texto: "Functional contracts: closed Markdown specs with scope, business rules and acceptance criteria (Chul Hak San app).",
            enlace: { texto: "", url: "" }
          },
          {
            texto: "Agent coordination: Claude, Gemini Pro and OpenCode; I ask follow-up questions on ambiguous instructions or answers without evidence.",
            enlace: { texto: "", url: "" }
          },
          {
            texto: "Verification: change review, typecheck/lint and local testing before closing; I don't mark a task done just because the AI says so.",
            enlace: { texto: "", url: "" }
          },
          {
            texto: "Concrete example: in the taekwondo app, an agent proposed querying Supabase directly from a screen and adding a native dependency. I detected it broke two project rules: screens go through the AuthGlobal data layer and native changes break OTA updates. I handed back the closed spec with those constraints as context, and verified the result with typecheck/lint and the local database before closing.",
            enlace: { texto: "", url: "" }
          }
        ]
      },
      iaBackend: {
        titulo: "AI in the development workflow",
        fecha: "2026",
        subtitulo: "Assisted generation, review and verification",
        vinetas: [
          {
            texto: "Assisted generation and review: Claude, Gemini Pro and OpenCode for plans, code and documentation; I discard output that does not respect the project architecture.",
            enlace: { texto: "", url: "" }
          },
          {
            texto: "Concrete case: in the taekwondo app an agent proposed querying Supabase directly and adding a native dependency. I detected it broke the AuthGlobal data layer and OTA updates, handed back the spec with those constraints and verified the result with typecheck/lint and the local database.",
            enlace: { texto: "", url: "" }
          },
          {
            texto: "Verification: I don't mark a task done just because the AI says so; I review the diff and run local tests before reporting progress.",
            enlace: { texto: "", url: "" }
          }
        ]
      },
      launcher: {
        titulo: "obvioLauncher — Android launcher",
        fecha: "2026",
        subtitulo: "Kotlin · Jetpack Compose Material 3 · Gradle/AGP · JDK 21",
        vinetas: [
          {
            texto: "Minimalist launcher with clock, date, search, app list and dock. Builds with assembleDebug (11.5 MB APK); device testing still pending.",
            enlace: { texto: "", url: "" }
          }
        ]
      },
      gestionProyecto: {
        titulo: "Business process management (UNRC)",
        fecha: "2026",
        subtitulo: "Java 21 · Spring Boot · Flowable BPMN/DMN · PostgreSQL · Docker Compose · GitHub Actions",
        vinetas: [
          {
            texto: "Group final project for Business Technologies and Process Management: BPMN/DMN modeling with Flowable, PostgreSQL persistence, Docker Compose containers and Maven-based CI.",
            enlace: { texto: "View repo", url: "https://github.com/julivarea/BPMN-Proyecto" }
          },
          {
            texto: "Process mining with PM4Py over workflow events.",
            enlace: { texto: "", url: "" }
          }
        ]
      },
      redesProyecto: {
        titulo: "Distributed chat (Distributed Systems)",
        fecha: "2026",
        subtitulo: "Node.js · WebSocket (ws) · HTML/JavaScript",
        vinetas: [
          {
            texto: "Group practical work: multi-room chat server with Node.js and WebSocket, with interconnected servers.",
            enlace: { texto: "", url: "" }
          }
        ]
      },
      qaCatalogo: {
        titulo: "Test catalog — Chul Hak San App",
        fecha: "2026",
        subtitulo: "248+ cases · 82 Smoke cases · on-device execution",
        vinetas: [
          {
            texto: "QA documentation with a test case catalog and a Smoke suite for the taekwondo app.",
            enlace: { texto: "", url: "" }
          }
        ]
      },
      planEstudio: {
        titulo: "Study planner (Flutter)",
        fecha: "",
        subtitulo: "Flutter · Firebase",
        vinetas: []
      },
      prestamosClientes: {
        titulo: "Loans and clients app",
        fecha: "",
        subtitulo: "React · Node.js · MongoDB · Expo",
        vinetas: []
      },
      juegoBurbujas: {
        titulo: "Bubble game + weather",
        fecha: "",
        subtitulo: "JavaScript · Canvas · REST API",
        vinetas: []
      }
    }
  },

  /* --------------------------------------------------------------- grupos */
  grupos: {
    es: {
      lenguajesBackend: { nombre: "Lenguajes y backend", detalle: "Java, Python, C, Dart, TypeScript, JavaScript, API REST, Docker, Postman" },
      frontendMobile: { nombre: "Frontend y mobile", detalle: "React, Next.js, Flutter, React Native, HTML, CSS, JSP" },
      basesDatos: { nombre: "Bases de datos", detalle: "PostgreSQL, MySQL, MongoDB, Firebase, Prisma" },
      herramientas: { nombre: "Herramientas y prácticas", detalle: "Git, Linux, Scrum, Agile development, testing" },
      ia: { nombre: "IA y desarrollo asistido", detalle: "Claude, Gemini Pro, OpenCode; planes, criterios de aceptación y revisión de código" },
      idiomas: { nombre: "Idiomas", detalle: "Español nativo · Inglés B2 avanzado" },
      analisis: { nombre: "Análisis y documentación", detalle: "Especificaciones funcionales, criterios de aceptación, reglas de negocio, Markdown, reportes de avance" },
      iaAgentes: { nombre: "IA y agentes", detalle: "Claude, Gemini Pro, OpenCode; contexto, instrucciones, repreguntas y revisión de código" },
      verificacion: { nombre: "Verificación", detalle: "Typecheck, lint, pruebas en entorno local, revisión de cambios" },
      backendDatos: { nombre: "Backend y datos", detalle: "Java, Python, PostgreSQL, Docker, API REST, Git, GitHub, Linux" },
      frontend: { nombre: "Frontend", detalle: "React, Next.js, React Native, TypeScript, JavaScript, HTML, CSS" },
      backendJava: { nombre: "Backend", detalle: "Java, Python, TypeScript, JavaScript, API REST, Docker, Postman" },
      nodeNext: { nombre: "Entorno Node.js", detalle: "Next.js sobre Node.js, TypeScript, JavaScript, React" },
      practicasBackend: { nombre: "Prácticas", detalle: "Diseño de APIs REST, modelado de datos, tests, revisión de código, documentación en Markdown, Git, GitHub, Linux" },
      kotlinAndroid: { nombre: "Android nativo", detalle: "Kotlin, Jetpack Compose Material 3, Gradle, AGP, JDK 21" },
      springFlowable: { nombre: "Backend Java", detalle: "Java 21, Spring Boot, Spring Security, Thymeleaf, JDBC, Flyway, Flowable BPMN/DMN, Maven" },
      nodeWs: { nombre: "Node.js", detalle: "Node.js, WebSocket (ws), HTML/JavaScript, servidores interconectados" },
      qaTesting: { nombre: "Testing y QA", detalle: "Vitest, JUnit 5, Jest, catálogo de 248+ casos y 82 Smoke, pruebas en dispositivo" },
      prismaFintech: { nombre: "Datos y pagos", detalle: "Prisma 7 (adapter-pg), PostgreSQL, webhooks idempotentes de MercadoPago, cotización de envíos" },
      idiomasIA: { nombre: "Idiomas", detalle: "Español nativo (idioma de trabajo) · Inglés B2" },
      uniBackend: { nombre: "Backend", detalle: "Java, API REST, C, Python, Dart, Docker, Postman" },
      uniBases: { nombre: "Bases de datos", detalle: "MySQL, Firebase, MongoDB, PostgreSQL" },
      uniFrontend: { nombre: "Frontend", detalle: "HTML, CSS, JavaScript, JSP, React, Flutter" },
      uniOtros: { nombre: "Otros", detalle: "Git, Linux, Scrum, Agile development, Inglés B2 avanzado" },
      uniIA: { nombre: "IA y desarrollo asistido", detalle: "Claude, Gemini Pro, OpenCode Go; especificación de planes, criterios de aceptación y revisión de código" }
    },
    en: {
      lenguajesBackend: { nombre: "Languages & backend", detalle: "Java, Python, C, Dart, TypeScript, JavaScript, REST APIs, Docker, Postman" },
      frontendMobile: { nombre: "Frontend & mobile", detalle: "React, Next.js, Flutter, React Native, HTML, CSS, JSP" },
      basesDatos: { nombre: "Databases", detalle: "PostgreSQL, MySQL, MongoDB, Firebase, Prisma" },
      herramientas: { nombre: "Tools & practices", detalle: "Git, Linux, Scrum, Agile development, testing" },
      ia: { nombre: "AI-assisted development", detalle: "Claude, Gemini Pro, OpenCode; planning, acceptance criteria and code review" },
      idiomas: { nombre: "Languages", detalle: "Spanish (Native) · English (B2 Upper-Intermediate)" },
      analisis: { nombre: "Analysis & documentation", detalle: "Functional specs, acceptance criteria, business rules, Markdown, progress reports" },
      iaAgentes: { nombre: "AI & agents", detalle: "Claude, Gemini Pro, OpenCode; context, instructions, follow-up questions and code review" },
      verificacion: { nombre: "Verification", detalle: "Typecheck, lint, local testing, change review" },
      backendDatos: { nombre: "Backend & data", detalle: "Java, Python, PostgreSQL, Docker, REST APIs, Git, GitHub, Linux" },
      frontend: { nombre: "Frontend", detalle: "React, Next.js, React Native, TypeScript, JavaScript, HTML, CSS" },
      backendJava: { nombre: "Backend", detalle: "Java, Python, TypeScript, JavaScript, REST APIs, Docker, Postman" },
      nodeNext: { nombre: "Node.js environment", detalle: "Next.js on Node.js, TypeScript, JavaScript, React" },
      practicasBackend: { nombre: "Practices", detalle: "REST API design, data modeling, testing, code review, Markdown documentation, Git, GitHub, Linux" },
      kotlinAndroid: { nombre: "Native Android", detalle: "Kotlin, Jetpack Compose Material 3, Gradle, AGP, JDK 21" },
      springFlowable: { nombre: "Java backend", detalle: "Java 21, Spring Boot, Spring Security, Thymeleaf, JDBC, Flyway, Flowable BPMN/DMN, Maven" },
      nodeWs: { nombre: "Node.js", detalle: "Node.js, WebSocket (ws), HTML/JavaScript, interconnected servers" },
      qaTesting: { nombre: "Testing & QA", detalle: "Vitest, JUnit 5, Jest, 248+ test cases and 82 Smoke cases, on-device testing" },
      prismaFintech: { nombre: "Data & payments", detalle: "Prisma 7 (adapter-pg), PostgreSQL, idempotent MercadoPago webhooks, shipping quotes" },
      idiomasIA: { nombre: "Languages", detalle: "Spanish (native, working language) · English B2" },
      uniBackend: { nombre: "Backend", detalle: "Java, REST APIs, C, Python, Dart, Docker, Postman" },
      uniBases: { nombre: "Databases", detalle: "MySQL, Firebase, MongoDB, PostgreSQL" },
      uniFrontend: { nombre: "Frontend", detalle: "HTML, CSS, JavaScript, JSP, React, Flutter" },
      uniOtros: { nombre: "Other", detalle: "Git, Linux, Scrum, Agile development, English (B2 Upper-Intermediate)" },
      uniIA: { nombre: "AI-assisted development", detalle: "Claude, Gemini Pro, OpenCode Go; planning, acceptance criteria and code review" }
    }
  },

  /* ------------------------------------------------------------- materias
     [id, español, inglés]. Orden = relevancia industrial (IA primero).
  ------------------------------------------------------------------------ */
  materias: [
    ["ia", "Inteligencia Artificial", "Artificial Intelligence"],
    ["alg1", "Algoritmos I", "Algorithms I"],
    ["alg2", "Algoritmos II", "Algorithms II"],
    ["progAvanzada", "Programación Avanzada", "Advanced Programming"],
    ["analisisDiseno", "Análisis y Diseño de Sistemas", "Systems Analysis and Design"],
    ["ingSoftware", "Ingeniería de Software", "Software Engineering"],
    ["tallerDiseno", "Taller de Diseño de Software", "Software Design Workshop"],
    ["bd", "Bases de Datos", "Databases"],
    ["introAlg", "Introducción a la Algorítmica y Programación", "Introduction to Algorithms and Programming"],
    ["comparativo", "Análisis Comparativo de Lenguajes", "Comparative Language Analysis"],
    ["so", "Sistemas Operativos", "Operating Systems"],
    ["orgProcesador", "Organización del Procesador", "Processor Organization"],
    ["computabilidad", "Computabilidad y Complejidad", "Computability and Complexity"],
    ["automatas", "Autómatas y Lenguajes", "Automata and Languages"],
    ["simulacion", "Simulación", "Simulation"],
    ["estadistica", "Estadística", "Statistics"],
    ["calculo1", "Cálculo I", "Calculus I"],
    ["calculo2", "Cálculo II", "Calculus II"],
    ["logica", "Lógica Matemática Elemental", "Elementary Mathematical Logic"],
    ["introAlgebra", "Introducción al Álgebra", "Introduction to Algebra"],
    ["algebra", "Álgebra", "Algebra"],
    ["geometria", "Geometría y Álgebra Lineal", "Geometry and Linear Algebra"],
    ["metodologia", "Metodología de la Investigación", "Research Methodology"],
    ["redaccion", "Seminario de Redacción Informativa", "Informative Writing Seminar"],
    ["realidad", "Estudio de la Realidad Nacional", "National Reality Studies"],
    ["ingles", "Inglés", "English"]
  ],

  /* --------------------------------------------------------------- helper
     Construye un objeto CV_DATA a partir de una vista:
       CV_PERFIL.vista({
         idioma: "es", storageKey: "cv-x:v1", fileName: "cv-data.js",
         rol: "...", pdfTitle: "...", contacto: "es",
         secciones: [
           { tipo: "texto", titulo: "Resumen", parrafos: [P.resumenes.software] },
           { tipo: "experiencia", titulo: "Educación", ids: ["educacion"] },
           { tipo: "skills", titulo: "Habilidades", grupos: ["lenguajesBackend"] },
           { tipo: "materias", titulo: "Materias aprobadas (26)", ids: "todas" }
         ]
       })
  ------------------------------------------------------------------------ */
  vista: function (conf) {
    var P = this;
    var lang = conf.idioma || "es";
    var idx = lang === "en" ? 2 : 1;

    function clone(value) {
      return JSON.parse(JSON.stringify(value));
    }

    function resolveText(value) {
      if (typeof value === "string") return value;
      return value && value[lang] !== undefined ? value[lang] : value;
    }

    function resolveItems(ids) {
      return (ids || []).map(function (id) {
        var item = P.items[lang][id];
        if (!item) throw new Error("CV_PERFIL: no existe el item '" + id + "'");
        return clone(item);
      });
    }

    function resolveGrupos(keys) {
      return (keys || []).map(function (key) {
        var grupo = P.grupos[lang][key];
        if (!grupo) throw new Error("CV_PERFIL: no existe el grupo '" + key + "'");
        return clone(grupo);
      });
    }

    function resolveMaterias(ids) {
      var seleccion = ids === "todas"
        ? P.materias
        : P.materias.filter(function (m) { return (ids || []).indexOf(m[0]) !== -1; });
      return seleccion.map(function (m) { return { nombre: m[idx] }; });
    }

    var secciones = (conf.secciones || []).map(function (seccion) {
      var salida = { tipo: seccion.tipo, titulo: seccion.titulo };
      if (seccion.tipo === "texto") {
        salida.parrafos = (seccion.parrafos || []).map(resolveText);
      } else if (seccion.tipo === "experiencia") {
        salida.items = resolveItems(seccion.ids);
      } else if (seccion.tipo === "skills") {
        salida.grupos = resolveGrupos(seccion.grupos);
      } else if (seccion.tipo === "materias") {
        salida.materias = resolveMaterias(seccion.ids);
      }
      return salida;
    });

    var ui = clone(P.ui[lang] || P.ui.es);
    if (conf.pdfTitle) ui.pdfTitle = conf.pdfTitle;

    return {
      idioma: lang,
      storageKey: conf.storageKey,
      fileName: conf.fileName || "cv-data.js",
      locale: conf.locale || (lang === "en" ? "en-US" : "es-AR"),
      ui: ui,
      nombre: conf.nombre || "JHONATAN CALLE",
      rol: conf.rol,
      contacto: typeof conf.contacto === "string" ? clone(P.contacto[conf.contacto]) : clone(P.contacto[lang]),
      secciones: secciones
    };
  }
};
