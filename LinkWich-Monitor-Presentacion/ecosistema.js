"use strict";

(() => {
  const panel = document.getElementById("panel-ecosistema");
  const tab = document.getElementById("tab-ecosistema");
  const nodes = [...panel.querySelectorAll("[data-system]")];
  const metrics = document.getElementById("lw-detail-metrics");
  const title = document.getElementById("lw-detail-title");
  const hub = document.getElementById("lw-hub-state");
  const log = document.getElementById("lw-event-log");
  const cameraButton = panel.querySelector('[data-lw-action="camera"]');
  const diskButton = panel.querySelector('[data-lw-action="disk"]');
  const backupButton = panel.querySelector('[data-lw-action="backup"]');
  const systems = {
    video: { title: "Videovigilancia · VMS / NVR" },
    servers: { title: "Servidores Windows y Linux", readings: [["CPU · Windows", "32 %"], ["RAM · Linux", "46 %"], ["Servicios", "8 / 8 operativos"]] },
    power: { title: "Energía · UPS", readings: [["Batería", "100 %"], ["Carga", "38 %"], ["Autonomía", "42 min"]] },
    switches: { title: "Switches · SW-CORE-01" },
    routers: { title: "Routers · WAN", readings: [["Enlace", "Disponible"], ["Latencia", "17 ms"], ["Pérdida", "0 %"]] },
    phone: { title: "Telefonía IP · PBX", readings: [["Conmutador", "En línea"], ["Troncales", "2 / 2 activas"], ["Extensiones", "38 registradas"]] }
  };
  const backupLabels = {
    idle: "Respaldo programado",
    running: "Guardando configuración…",
    complete: "Respaldo guardado"
  };
  const state = { selected: "video", camera: false, disk: false, backup: "idle", timer: null, minute: 0 };

  function addEvent(message, type = "info") {
    const item = document.createElement("li");
    const clock = document.createElement("time");
    clock.textContent = "10:" + String(state.minute).padStart(2, "0");
    clock.dateTime = clock.textContent;
    state.minute = (state.minute + 1) % 60;
    item.dataset.event = type;
    item.append(clock, document.createTextNode(message));
    log.prepend(item);
    if (log.children.length > 5) log.lastElementChild.remove();
  }

  function getReadings() {
    if (state.selected === "video") {
      return [
        ["Cámaras en línea", state.camera ? "47 / 48 · Cámara 24 caída" : "48 / 48"],
        ["Almacenamiento en uso", state.disk ? "95 % · Umbral superado" : "72 %"],
        ["Retención estimada", "31 días"]
      ];
    }
    if (state.selected === "switches") {
      return [
        ["Enlace de gestión", "Disponible"],
        ["Respaldo", backupLabels[state.backup]],
        ["Archivo de ejemplo", state.backup === "complete" ? "SW-CORE-01.cfg" : "Pendiente"]
      ];
    }
    return systems[state.selected].readings;
  }

  function render() {
    const total = Number(state.camera) + Number(state.disk);
    const alertText = state.camera ? "47 / 48 · Cámara caída" : "95 % · Capacidad alta";
    const backingUp = state.backup !== "idle";
    hub.textContent = total ? total + (total === 1 ? " alerta activa" : " alertas activas") : "6 sistemas supervisados";
    cameraButton.setAttribute("aria-pressed", String(state.camera));
    diskButton.setAttribute("aria-pressed", String(state.disk));
    backupButton.disabled = state.backup === "running";

    for (const node of nodes) {
      const key = node.dataset.system;
      const hasAlert = key === "video" && total > 0;
      const hasBackup = key === "switches" && backingUp;
      node.setAttribute("aria-pressed", String(state.selected === key));
      for (const element of [node, ...panel.querySelectorAll('[data-wire="' + key + '"]')]) {
        element.classList.toggle("is-alert", hasAlert);
        element.classList.toggle("is-backup", hasBackup);
      }
      if (key === "video") node.querySelector("small").textContent = hasAlert ? alertText : "48 / 48 en línea";
      if (key === "switches") node.querySelector("small").textContent = backupLabels[state.backup];
    }

    title.textContent = systems[state.selected].title;
    metrics.replaceChildren(...getReadings().map(([label, value]) => {
      const box = document.createElement("div");
      const term = document.createElement("dt");
      const description = document.createElement("dd");
      term.textContent = label;
      description.textContent = value;
      box.append(term, description);
      return box;
    }));
  }

  function reset() {
    clearTimeout(state.timer);
    Object.assign(state, { selected: "video", camera: false, disk: false, backup: "idle", timer: null, minute: 0 });
    log.replaceChildren();
    addEvent("Los seis sistemas iniciaron en estado operativo.");
    render();
  }

  function setCctvAlert(key, active) {
    if (state[key] !== active) {
      const messages = key === "camera"
        ? ["Cámara 24 sin conexión · aviso generado.", "Cámara 24 volvió a reportar."]
        : ["Grabador al 95 % · aviso generado.", "Almacenamiento del grabador volvió al 72 %."];
      addEvent(messages[active ? 0 : 1], active ? "alert" : "info");
    }
    state[key] = active;
    state.selected = "video";
    render();
  }

  function runBackup() {
    state.selected = "switches";
    state.backup = "running";
    addEvent("Inició el respaldo programado de SW-CORE-01.", "backup");
    render();
    state.timer = setTimeout(() => {
      state.backup = "complete";
      state.timer = null;
      addEvent("Configuración guardada · SW-CORE-01.cfg.", "backup");
      render();
    }, 1800);
  }

  for (const node of nodes) {
    node.addEventListener("click", () => {
      state.selected = node.dataset.system;
      render();
    });
  }

  cameraButton.addEventListener("click", () => setCctvAlert("camera", !state.camera));
  diskButton.addEventListener("click", () => setCctvAlert("disk", !state.disk));
  backupButton.addEventListener("click", runBackup);
  panel.querySelector('[data-lw-action="reset"]').addEventListener("click", reset);
  document.getElementById("reset-demo").addEventListener("click", reset);

  function openEcosystem() {
    tab.click();
    tab.focus({ preventScroll: true });
    tab.scrollIntoView({ block: "start" });
  }

  for (const link of document.querySelectorAll(".lw-tab-link")) {
    link.addEventListener("click", event => {
      event.preventDefault();
      history.replaceState(null, "", link.hash);
      openEcosystem();
      if (link.hasAttribute("data-demo-camera")) setCctvAlert("camera", true);
    });
  }

  window.addEventListener("hashchange", () => {
    if (location.hash === "#panel-ecosistema") openEcosystem();
  });
  reset();
  if (location.hash === "#panel-ecosistema") openEcosystem();
})();
