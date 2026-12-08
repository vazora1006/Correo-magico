
(() => {
  "use strict";

  const config = window.CORREO_CONFIG || {};
  const etapas = Array.isArray(config.etapas) ? config.etapas : [];
  const $ = (selector) => document.querySelector(selector);

  const RUTA_MASCOTA =
    "https://raw.githubusercontent.com/joujua1006-create/Correo-magico/main/correo_magico_assets/mascota/";

  function etapaActual() {
    const ahora = Date.now();
    let actual = 0;

    etapas.forEach((etapa, indice) => {
      if (!etapa.fecha) return;

      const fecha = new Date(etapa.fecha).getTime();

      if (Number.isFinite(fecha) && ahora >= fecha) {
        actual = indice;
      }
    });

    return Math.max(0, Math.min(actual, etapas.length - 1));
  }

  function formatoFecha(valor) {
    if (!valor) return "";

    const fecha = new Date(valor);

    if (Number.isNaN(fecha.getTime())) return "";

    return new Intl.DateTimeFormat("es-MX", {
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(fecha);
  }

  function mostrarMascota(etapa) {
    const contenedor = $("#status-icon");
    if (!contenedor) return;

    const imagen = document.createElement("img");

    imagen.src = RUTA_MASCOTA + etapa.imagen;
    imagen.alt = etapa.titulo;
    imagen.style.width = "100%";
    imagen.style.height = "100%";
    imagen.style.objectFit = "contain";

    imagen.onerror = () => {
      // Compatibilidad con las dos variantes del nombre.
      if (etapa.imagen === "recibida.png") {
        imagen.onerror = null;
        imagen.src = RUTA_MASCOTA + "recibido.png";
      }
    };

    contenedor.replaceChildren(imagen);
  }

  function renderizarRecorrido() {
    if (!etapas.length) return;

    const actual = etapaActual();
    const etapa = etapas[actual];

    mostrarMascota(etapa);

    const antesDeIniciar =
      actual === 0 &&
      etapas[0].fecha &&
      Date.now() < new Date(etapas[0].fecha).getTime();

    $("#status-title").textContent = antesDeIniciar
      ? etapa.tituloAntes || etapa.titulo
      : etapa.titulo;

    $("#status-description").textContent = antesDeIniciar
      ? etapa.descripcionAntes || etapa.descripcion
      : etapa.descripcion;

    const fechaActual = formatoFecha(etapa.fecha);

    $("#status-date").textContent = antesDeIniciar
      ? `La primera etapa comienza el ${fechaActual}`
      : `Esta etapa comenzó el ${fechaActual}`;

    $("#progress-label").textContent =
      `Etapa ${actual + 1} de ${etapas.length}`;

    document.querySelectorAll(".timeline-item").forEach((item, indice) => {
      item.classList.toggle("completed", indice < actual);
      item.classList.toggle("current", indice === actual);

      const nodo = item.querySelector(".timeline-node");

      if (indice < actual) {
        nodo.textContent = "✓";
      } else {
        nodo.textContent = etapas[indice]?.icono || "✦";
      }
    });
  }

  function crearNieve() {
    const capa = $("#snow-layer");
    if (!capa) return;

    const cantidad = window.matchMedia("(max-width: 600px)").matches
      ? 22
      : 38;

    for (let i = 0; i < cantidad; i++) {
      const copo = document.createElement("span");

      copo.className = "snowflake";
      copo.textContent = Math.random() > 0.5 ? "❄" : "·";
      copo.style.left = `${Math.random() * 100}%`;
      copo.style.setProperty("--size", `${5 + Math.random() * 9}px`);
      copo.style.setProperty("--opacity", `${0.25 + Math.random() * 0.55}`);
      copo.style.setProperty("--duration", `${9 + Math.random() * 13}s`);
      copo.style.setProperty("--delay", `${-Math.random() * 18}s`);
      copo.style.setProperty("--drift", `${-35 + Math.random() * 70}px`);

      capa.appendChild(copo);
    }
  }

  function configurarCarta() {
    const boton = $("#open-letter");
    const mensaje = $("#letter-message");
    const etiqueta = $("#letter-button-label");

    if (!boton || !mensaje) return;

    boton.addEventListener("click", () => {
      const abrir = boton.getAttribute("aria-expanded") !== "true";

      boton.setAttribute("aria-expanded", String(abrir));
      mensaje.hidden = !abrir;

      etiqueta.textContent = abrir
        ? "Cerrar mensaje navideño"
        : "Abrir mensaje navideño";
    });
  }

  crearNieve();
  renderizarRecorrido();
  configurarCarta();

  window.setInterval(renderizarRecorrido, 60000);
})();
