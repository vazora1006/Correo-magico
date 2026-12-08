(() => {
  "use strict";

  const config = window.CORREO_CONFIG || {};
  const etapas = Array.isArray(config.etapas) ? config.etapas : [];
  const $ = (selector) => document.querySelector(selector);

  const RUTA_MASCOTA =
    "https://raw.githubusercontent.com/joujua1006-create/Correo-magico/main/correo_magico_assets/mascota/";

  const etapaPreparacion = {
    titulo: "¡Escribe tu carta!",
    descripcion:
      "La magia de la Navidad comienza con tus palabras. Escribe tu carta y prepárala para nuestro correo mágico. El 18 de diciembre pasaremos a recogerla. ¡No olvides tenerla lista!",
    imagen: "escritura.png",
    icono: "✎"
  };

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
    imagen.style.display = "block";

    imagen.onerror = () => {
      contenedor.textContent = etapa.icono || "✦";
    };

    contenedor.replaceChildren(imagen);
  }

  function renderizarRecorrido() {
    if (!etapas.length) return;

    const ahora = Date.now();
    const actual = etapaActual();

    const fechaPrimeraEtapa = new Date(etapas[0].fecha).getTime();

    const antesDeIniciar =
      Number.isFinite(fechaPrimeraEtapa) &&
      ahora < fechaPrimeraEtapa;

    const etapa = antesDeIniciar
      ? etapaPreparacion
      : etapas[actual];

    mostrarMascota(etapa);

    $("#status-title").textContent = etapa.titulo;
    $("#status-description").textContent = etapa.descripcion;

    if (antesDeIniciar) {
      $("#status-date").textContent =
        "El 18 de diciembre pasaremos a recoger tu carta.";
    } else {
      const fechaActual = formatoFecha(etapa.fecha);

      $("#status-date").textContent = fechaActual
        ? `Esta etapa comenzó el ${fechaActual}`
        : "El recorrido está comenzando";
    }

    $("#progress-label").textContent = antesDeIniciar
      ? "¡Prepara tu carta!"
      : `Etapa ${actual + 1} de ${etapas.length}`;

    document.querySelectorAll(".timeline-item").forEach((item, indice) => {
      item.classList.toggle(
        "completed",
        !antesDeIniciar && indice < actual
      );

      item.classList.toggle(
        "current",
        !antesDeIniciar && indice === actual
      );

      const nodo = item.querySelector(".timeline-node");

      if (!nodo) return;

      if (!antesDeIniciar && indice < actual) {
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

      if (etiqueta) {
        etiqueta.textContent = abrir
          ? "Cerrar mensaje navideño"
          : "Abrir mensaje navideño";
      }
    });
  }

  crearNieve();
  renderizarRecorrido();
  configurarCarta();

  window.setInterval(renderizarRecorrido, 60000);
})();
