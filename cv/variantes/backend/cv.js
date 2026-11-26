/* ============================================================================
   cv.js — dibuja la hoja a partir de cv-data-es.js / cv-data-en.js y le agrega
   el editor. Cada idioma usa su propio archivo de datos y su propia clave de
   localStorage, así los cambios de uno no pisan los del otro.
   El PDF sale con el diálogo de impresión del navegador (window.print).
   ========================================================================== */

(function () {
  "use strict";

  var DATA = window.CV_DATA || {};
  var U = DATA.ui || {};
  function t(key, fallback) {
    return U[key] || fallback;
  }
  var STORAGE_KEY = DATA.storageKey || "cv-software:v1";
  var PAGE_TITLE = document.title;

  var root = document.getElementById("cv");
  var statusEl = document.getElementById("status");
  var btnEdit = document.getElementById("btnEdit");
  var btnPdf = document.getElementById("btnPdf");
  var btnDownload = document.getElementById("btnDownload");
  var btnImport = document.getElementById("btnImport");
  var btnReset = document.getElementById("btnReset");
  var fileInput = document.getElementById("fileInput");

  if (!window.CV_DATA) {
    root.innerHTML =
      '<p style="padding:20mm;font-family:sans-serif">' +
      t("missingData", "No se encontró el archivo de datos. Tiene que estar en la misma carpeta que el HTML.") +
      "</p>";
    return;
  }

  /* ------------------------------------------------------------- utilidades */

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function node(tag, className, text) {
    var n = document.createElement(tag);
    if (className) n.className = className;
    if (text != null) n.textContent = text;
    return n;
  }

  /** marca el nodo como campo editable y recuerda dónde vive en los datos */
  function field(n, path) {
    n.dataset.path = path;
    return n;
  }

  function getPath(obj, path) {
    return path.split(".").reduce(function (o, key) {
      return o == null ? o : o[key];
    }, obj);
  }

  function setPath(obj, path, value) {
    var keys = path.split(".");
    var target = obj;
    for (var i = 0; i < keys.length - 1; i++) target = target[keys[i]];
    if (target) target[keys[keys.length - 1]] = value;
  }

  function splitLast(path) {
    var i = path.lastIndexOf(".");
    return [path.slice(0, i), path.slice(i + 1)];
  }

  function ensureArray(path) {
    var keys = path.split(".");
    var target = data;
    for (var i = 0; i < keys.length - 1; i++) target = target[keys[i]];
    var last = keys[keys.length - 1];
    if (!Array.isArray(target[last])) target[last] = [];
    return target[last];
  }

  function setStatus(message) {
    statusEl.textContent = message || "";
  }

  function ctlButton(label, action, path, title) {
    var b = node("button", "ctl only-edit", label);
    b.type = "button";
    b.dataset.action = action;
    if (path) b.dataset.path = path;
    b.title = title || label;
    return b;
  }

  /* ------------------------------------------------------------------ datos */

  function loadSaved() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      return parsed && Array.isArray(parsed.secciones) ? parsed : null;
    } catch (e) {
      return null;
    }
  }

  var saved = loadSaved();
  var data = saved || clone(window.CV_DATA);

  var saveTimer = 0;
  function queueSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        setStatus(t("statusSaved", "Guardado en este navegador · «Descargar datos» lo deja en el repo"));
      } catch (e) {
        setStatus(t("statusSaveFail", "No se pudo guardar en el navegador") + ": " + e.message);
      }
    }, 400);
  }

  /* ----------------------------------------------------------------- render */

  var editing = false;

  function render() {
    root.replaceChildren();
    root.appendChild(renderBand());

    var content = node("div", "content");
    data.secciones.forEach(function (section, i) {
      content.appendChild(renderSection(section, i));
    });
    root.appendChild(content);

    applyEditMode();
  }

  function renderBand() {
    var band = node("header", "band");

    var top = node("div", "band-top");
    top.appendChild(field(node("h1", "name", data.nombre), "nombre"));
    top.appendChild(field(node("p", "role", data.rol), "rol"));
    band.appendChild(top);

    band.appendChild(node("div", "band-rule"));

    var list = node("ul", "contact");
    (data.contacto || []).forEach(function (item, i) {
      var li = node("li");
      var text = field(node("span", null, item.texto), "contacto." + i + ".texto");
      if (item.url) {
        var a = node("a");
        a.href = item.url;
        a.target = "_blank";
        a.rel = "noopener";
        a.appendChild(text);
        li.appendChild(a);
      } else {
        li.appendChild(text);
      }
      list.appendChild(li);
    });
    band.appendChild(list);

    return band;
  }

  function renderSection(section, si) {
    var wrap = node("section", "section");

    var head = node("div", "section-head");
    head.appendChild(field(node("h2", "section-title", section.titulo), "secciones." + si + ".titulo"));
    wrap.appendChild(head);

    if (section.tipo === "texto") {
      (section.parrafos || []).forEach(function (text, pi) {
        wrap.appendChild(field(node("p", null, text), "secciones." + si + ".parrafos." + pi));
      });
    } else if (section.tipo === "skills") {
      wrap.appendChild(renderSkills(section, si));
    } else if (section.tipo === "materias") {
      wrap.appendChild(renderMaterias(section, si));
    } else {
      (section.items || []).forEach(function (item, ii) {
        wrap.appendChild(renderItem(item, si, ii));
      });
      wrap.appendChild(
        ctlButton("＋ entrada", "add-item", "secciones." + si, "Agregar una entrada a esta sección")
      );
    }

    return wrap;
  }

  function renderItem(item, si, ii) {
    var base = "secciones." + si + ".items." + ii;
    var art = node("article", "item");

    var head = node("div", "item-head");
    head.appendChild(field(node("h3", "item-title", item.titulo), base + ".titulo"));
    head.appendChild(field(node("p", "item-date", item.fecha), base + ".fecha"));
    art.appendChild(head);

    art.appendChild(field(node("p", "item-sub", item.subtitulo || ""), base + ".subtitulo"));

    var bullets = item.vinetas || [];
    if (bullets.length) {
      var ul = node("ul", "bullets");
      bullets.forEach(function (bullet, vi) {
        var li = node("li", "bullet");
        li.appendChild(field(node("span", null, bullet.texto), base + ".vinetas." + vi + ".texto"));

        if (bullet.enlace && bullet.enlace.url) {
          var a = node("a", "bullet-link", bullet.enlace.texto || "Ver");
          a.href = bullet.enlace.url;
          a.target = "_blank";
          a.rel = "noopener";
          li.appendChild(document.createTextNode(" "));
          li.appendChild(a);
        }

        li.appendChild(ctlButton("✕", "del-bullet", base + ".vinetas." + vi, "Eliminar esta viñeta"));
        ul.appendChild(li);
      });
      art.appendChild(ul);
    }

    art.appendChild(ctlButton("＋ viñeta", "add-bullet", base + ".vinetas", "Agregar una viñeta"));
    art.appendChild(ctlButton("✕ entrada", "del-item", base, "Eliminar esta entrada"));

    return art;
  }

  function renderSkills(section, si) {
    var wrap = node("div", "skills");

    (section.grupos || []).forEach(function (group, gi) {
      var block = node("div", "skill-group");
      var line = node("p", "skill-line");

      line.appendChild(
        field(node("strong", "skill-name", group.nombre || ""), "secciones." + si + ".grupos." + gi + ".nombre")
      );
      line.appendChild(document.createTextNode(": "));
      line.appendChild(
        field(node("span", null, group.detalle || ""), "secciones." + si + ".grupos." + gi + ".detalle")
      );

      block.appendChild(line);
      wrap.appendChild(block);
    });

    return wrap;
  }

  /** lista compacta de materias: cada nombre se edita por separado */
  function renderMaterias(section, si) {
    var wrap = node("div", "materias-wrap");
    var list = node("ol", "materias");
    var base = "secciones." + si + ".materias";

    (section.materias || []).forEach(function (materia, mi) {
      var li = node("li", "materia");
      li.appendChild(field(node("span", null, materia.nombre), base + "." + mi + ".nombre"));
      li.appendChild(
        ctlButton("✕", "del-materia", base + "." + mi, t("delSubject", "Quitar esta materia"))
      );
      list.appendChild(li);
    });

    wrap.appendChild(list);
    wrap.appendChild(
      ctlButton("＋ " + t("addSubject", "materia"), "add-materia", base, t("addSubjectTitle", "Agregar una materia"))
    );
    return wrap;
  }

  /* ---------------------------------------------------------------- edición */

  function applyEditMode() {
    root.querySelectorAll("[data-path]").forEach(function (n) {
      if (editing) n.setAttribute("contenteditable", "true");
      else n.removeAttribute("contenteditable");
    });
    document.body.classList.toggle("is-editing", editing);
    btnEdit.textContent = editing ? t("done", "Listo") : t("edit", "Editar");
    btnEdit.classList.toggle("is-on", editing);
  }

  btnEdit.addEventListener("click", function () {
    editing = !editing;
    applyEditMode();
    setStatus(editing ? t("statusEdit", "Modo edición: hacé clic en cualquier texto y escribí.") : "");
  });

  root.addEventListener("input", function (event) {
    var target = event.target.closest("[data-path]");
    if (!target) return;
    setPath(data, target.dataset.path, target.textContent);
    queueSave();
  });

  // Enter y Escape cierran la edición del campo (evita saltos de línea raros)
  root.addEventListener("keydown", function (event) {
    if (!editing) return;
    if (event.key === "Enter" || event.key === "Escape") {
      event.preventDefault();
      event.target.blur();
    }
  });

  // pegar siempre como texto plano
  root.addEventListener("paste", function (event) {
    if (!editing) return;
    event.preventDefault();
    var text = (event.clipboardData || window.clipboardData).getData("text/plain");
    text = text.replace(/\s+/g, " ").trim();
    document.execCommand("insertText", false, text);
  });

  // en modo edición, los enlaces no navegan; los botones sí actúan
  root.addEventListener("click", function (event) {
    var action = event.target.closest("[data-action]");
    if (action) {
      event.preventDefault();
      handleAction(action);
      return;
    }
    if (editing && event.target.closest("a")) event.preventDefault();
  });

  function handleAction(button) {
    var action = button.dataset.action;
    var path = button.dataset.path;

    if (action === "del-bullet" || action === "del-item" || action === "del-materia") {
      if (!window.confirm(t("confirmDelete", "¿Eliminar? Esta acción no se puede deshacer."))) return;
      var parts = splitLast(path);
      var list = getPath(data, parts[0]);
      if (!Array.isArray(list)) return;
      list.splice(Number(parts[1]), 1);
    } else if (action === "add-bullet") {
      ensureArray(path).push({ texto: t("newBullet", "Nueva viñeta"), enlace: { texto: "", url: "" } });
    } else if (action === "add-materia") {
      ensureArray(path).push({ nombre: t("newSubject", "Nueva materia") });
    } else if (action === "add-item") {
      var section = getPath(data, path);
      if (!section) return;
      if (!Array.isArray(section.items)) section.items = [];
      section.items.push({
        titulo: t("newItem", "Nuevo puesto"),
        fecha: "00/0000 - 00/0000",
        subtitulo: "",
        vinetas: [{ texto: t("newItemBullet", "Descripción de la tarea o del proyecto."), enlace: { texto: "", url: "" } }]
      });
    } else {
      return;
    }

    queueSave();
    render();
  }

  /* ------------------------------------------------------------ guardar datos */

  btnDownload.addEventListener("click", function () {
    var fileName = DATA.fileName || "cv-data.js";
    var header =
      "/* " + fileName + " — contenido del CV\n" +
      "   " + t("generatedOn", "Generado desde la página el") + " " +
      new Date().toLocaleString(DATA.locale || "es-AR") +
      "\n   " + t("downloadComment", "Reemplazá con este archivo el del repo.") + " */\n\n";
    var text = header + "window.CV_DATA = " + JSON.stringify(data, null, 2) + ";\n";

    var blob = new Blob([text], { type: "text/javascript;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);

    setStatus(t("statusDownloaded", "Descargado el archivo de datos · reemplazá el del repo"));
  });

  btnImport.addEventListener("click", function () {
    fileInput.click();
  });

  fileInput.addEventListener("change", function () {
    var file = fileInput.files && fileInput.files[0];
    if (!file) return;

    file.text().then(
      function (raw) {
        try {
          var json = raw
            .replace(/^\s*window\.CV_DATA\s*=\s*/, "")
            .replace(/;\s*$/, "")
            .trim();
          var parsed = JSON.parse(json);
          if (!parsed || !Array.isArray(parsed.secciones)) {
            throw new Error(t("badImport", "el archivo no tiene la forma esperada (falta «secciones»)"));
          }
          data = parsed;
          queueSave();
          render();
          setStatus(t("statusImported", "Datos importados desde") + " " + file.name);
        } catch (err) {
          setStatus(t("statusImportFail", "No se pudo importar") + ": " + err.message);
        }
        fileInput.value = "";
      },
      function () {
        setStatus(t("statusReadFail", "No se pudo leer el archivo"));
        fileInput.value = "";
      }
    );
  });

  btnReset.addEventListener("click", function () {
    if (!window.confirm(t("confirmReset", "¿Volver al archivo original? Se pierden los cambios guardados en este navegador."))) {
      return;
    }
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      /* sin localStorage igual restauramos */
    }
    data = clone(window.CV_DATA);
    render();
    setStatus(t("statusRestored", "Restaurado desde el archivo original"));
  });

  /* --------------------------------------------------------------------- PDF */

  // el nombre del PDF lo toma del <title>: lo cambiamos solo mientras se imprime
  window.addEventListener("beforeprint", function () {
    document.title = t("pdfTitle", "CV-Jhonatan-Calle");
  });
  window.addEventListener("afterprint", function () {
    document.title = PAGE_TITLE;
  });

  btnPdf.addEventListener("click", function () {
    window.print();
  });

  /* ------------------------------------------------------------------ arranque */

  render();

  if (saved) {
    setStatus(t("statusStartSaved", "Mostrando cambios guardados en este navegador · «Restaurar» vuelve al archivo"));
  }
})();
