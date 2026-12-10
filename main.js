/* ==========================================================================
   DATOS SEGMENTO 1: RUTAS, TRAMOS Y PARADEROS
   ========================================================================== */
const ROUTES_DATA = [
  {
    id: "ruta-expreso-1",
    name: "Expreso Metropolitano + Corredor Azul",
    destination: "Miraflores - Parque Kennedy",
    totalMinutes: 26,
    transfers: 1,
    fare: "S/ 3.50",
    aiNote: "Evita congestión en Av. Arequipa usando carril exclusivo hasta Estación Angamos.",
    legs: [
      {
        mode: "Metropolitano Expreso 5",
        from: "Estación Central",
        to: "Estación Angamos",
        minutes: 18,
        type: "primary",
        coords: [
          { name: "Estación Central", x: 190, y: 110, info: "Embarque Subterráneo Sur" },
          { name: "Estación Javier Prado", x: 380, y: 215, info: "Paradero intermedio fluido" },
          { name: "Estación Angamos", x: 420, y: 330, info: "Descenso para combinación" }
        ]
      },
      {
        mode: "Corredor Azul 301",
        from: "Paradero Angamos",
        to: "Óvalo Miraflores",
        minutes: 8,
        type: "secondary",
        coords: [
          { name: "Estación Angamos", x: 420, y: 330, info: "Conexión peatonal 40 m" },
          { name: "Óvalo Miraflores", x: 355, y: 385, info: "Destino final - Parque Kennedy" }
        ]
      }
    ]
  },
  {
    id: "ruta-corredor-rojo",
    name: "Corredor Rojo 201 + Línea 1 Metro",
    destination: "San Isidro - Centro Financiero",
    totalMinutes: 32,
    transfers: 1,
    fare: "S/ 3.70",
    aiNote: "Frecuencia de buses cada 4 minutos en hora punta.",
    legs: [
      {
        mode: "Línea 1 Metro de Lima",
        from: "Estación Grau",
        to: "Estación La Cultura",
        minutes: 15,
        type: "primary",
        coords: [
          { name: "Estación Grau", x: 260, y: 120, info: "Ingreso Av. Grau" },
          { name: "Estación La Cultura", x: 560, y: 235, info: "Interconexión Javier Prado" }
        ]
      },
      {
        mode: "Corredor Rojo 201",
        from: "Paradero Aviación",
        to: "Paradero Rivera Navarrete",
        minutes: 17,
        type: "secondary",
        coords: [
          { name: "Estación La Cultura", x: 560, y: 235, info: "Paradero troncal" },
          { name: "Paradero Rivera Navarrete", x: 475, y: 245, info: "Destino Centro Financiero" }
        ]
      }
    ]
  },
  {
    id: "ruta-directa-arequipa",
    name: "Corredor Azul 306 Directo",
    destination: "Barranco - Puente de los Suspiros",
    totalMinutes: 41,
    transfers: 0,
    fare: "S/ 2.20",
    aiNote: "Sin transbordos, tarifa única económica.",
    legs: [
      {
        mode: "Corredor Azul 306",
        from: "Paradero Tacna",
        to: "Paradero Plaza Butters",
        minutes: 41,
        type: "primary",
        coords: [
          { name: "Paradero Tacna", x: 165, y: 95, info: "Inicio recorrido" },
          { name: "Paradero Risso", x: 330, y: 205, info: "Paradero Lince" },
          { name: "Paradero Pardo", x: 350, y: 375, info: "Paradero Miraflores" },
          { name: "Plaza Butters - Barranco", x: 465, y: 465, info: "Destino final Barranco" }
        ]
      }
    ]
  },
  {
    id: "ruta-convencional-lenta",
    name: "Línea Convencional C-14 (Surco)",
    destination: "Surco - Óvalo Higuereta",
    totalMinutes: 64,
    transfers: 1,
    fare: "S/ 2.50",
    aiNote: "Demora elevada por obras en Av. Benavides.",
    legs: [
      {
        mode: "Bus Urbano C-14",
        from: "Plaza Bolognesi",
        to: "Óvalo Higuereta",
        minutes: 64,
        type: "primary",
        coords: [
          { name: "Plaza Bolognesi", x: 145, y: 140, info: "Paradero inicial" },
          { name: "Paradero Canadá", x: 410, y: 200, info: "Tráfico denso" },
          { name: "Óvalo Higuereta", x: 595, y: 355, info: "Destino final Surco" }
        ]
      }
    ]
  }
];

const seg1State = {
  searchQuery: "",
  searchFocused: false,
  selectedRouteId: ROUTES_DATA[0].id,
  filtersEnabled: true,
  sortByFastest: true,
  hideExcessive: false,
  maxRoutes: "all",
  aiEnabled: true,
  zoom: 1,
  panX: 0,
  panY: 0,
  isDragging: false,
  startDragX: 0,
  startDragY: 0
};

const searchWrapper = document.getElementById("searchWrapper");
const searchStatusPill = document.getElementById("searchStatusPill");
const searchStatusText = document.getElementById("searchStatusText");
const routeSearchInput = document.getElementById("routeSearchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const fastestRouteContainer = document.getElementById("fastestRouteContainer");
const tramosContainer = document.getElementById("tramosContainer");
const tramosCount = document.getElementById("tramosCount");
const otherRoutesContainer = document.getElementById("otherRoutesContainer");
const toggleFiltersMaster = document.getElementById("toggleFiltersMaster");
const filtersBody = document.getElementById("filtersBody");
const filterFastestOrder = document.getElementById("filterFastestOrder");
const filterHideExcessive = document.getElementById("filterHideExcessive");
const filterMaxRoutes = document.getElementById("filterMaxRoutes");
const toggleAiAssistant = document.getElementById("toggleAiAssistant");
const aiContentContainer = document.getElementById("aiContentContainer");
const mapViewport = document.getElementById("mapViewport");
const mapTransformGroup = document.getElementById("mapTransformGroup");
const routeLegsLayer = document.getElementById("routeLegsLayer");
const stopsLayer = document.getElementById("stopsLayer");
const stopInfoBar = document.getElementById("stopInfoBar");

function updateSearchStatus() {
  const isActive = seg1State.searchFocused || seg1State.searchQuery.trim().length > 0;
  searchWrapper.classList.toggle("is-active", isActive);
  searchStatusPill.classList.toggle("active", isActive);
  searchStatusText.textContent = isActive ? "Activado" : "Inactivo";
}

routeSearchInput.addEventListener("focus", () => { seg1State.searchFocused = true; updateSearchStatus(); });
routeSearchInput.addEventListener("blur", () => { seg1State.searchFocused = false; updateSearchStatus(); });
routeSearchInput.addEventListener("input", (e) => { seg1State.searchQuery = e.target.value; updateSearchStatus(); renderSeg1(); });
clearSearchBtn.addEventListener("click", () => {
  seg1State.searchQuery = "";
  routeSearchInput.value = "";
  seg1State.searchFocused = false;
  updateSearchStatus();
  renderSeg1();
});

toggleFiltersMaster.addEventListener("change", (e) => {
  seg1State.filtersEnabled = e.target.checked;
  filtersBody.classList.toggle("disabled", !seg1State.filtersEnabled);
  renderSeg1();
});
filterFastestOrder.addEventListener("change", (e) => { seg1State.sortByFastest = e.target.checked; renderSeg1(); });
filterHideExcessive.addEventListener("change", (e) => { seg1State.hideExcessive = e.target.checked; renderSeg1(); });
filterMaxRoutes.addEventListener("change", (e) => { seg1State.maxRoutes = e.target.value; renderSeg1(); });
toggleAiAssistant.addEventListener("change", (e) => { seg1State.aiEnabled = e.target.checked; renderSeg1Ai(getFilteredSeg1Routes()); });

function getFilteredSeg1Routes() {
  const q = seg1State.searchQuery.trim().toLowerCase();
  let list = ROUTES_DATA.filter((r) => {
    if (!q) return true;
    return (
      r.name.toLowerCase().includes(q) ||
      r.destination.toLowerCase().includes(q) ||
      r.legs.some((leg) => leg.coords.some((c) => c.name.toLowerCase().includes(q)))
    );
  });
  if (seg1State.filtersEnabled) {
    if (seg1State.hideExcessive) list = list.filter((r) => r.totalMinutes <= 45);
    if (seg1State.sortByFastest) list = [...list].sort((a, b) => a.totalMinutes - b.totalMinutes);
    if (seg1State.maxRoutes !== "all") list = list.slice(0, Number(seg1State.maxRoutes));
  }
  return list;
}

function renderSeg1() {
  const filteredRoutes = getFilteredSeg1Routes();
  if (filteredRoutes.length === 0) {
    fastestRouteContainer.innerHTML = `<div class="fastest-name">Sin coincidencias</div><div class="fastest-meta">No hay rutas disponibles con este criterio.</div>`;
    tramosContainer.innerHTML = "";
    tramosCount.textContent = "0 tramos";
    otherRoutesContainer.innerHTML = "";
    renderSeg1Ai([]);
    routeLegsLayer.innerHTML = "";
    stopsLayer.innerHTML = "";
    return;
  }

  if (!filteredRoutes.some((r) => r.id === seg1State.selectedRouteId)) {
    seg1State.selectedRouteId = filteredRoutes[0].id;
  }

  const fastest = [...filteredRoutes].sort((a, b) => a.totalMinutes - b.totalMinutes)[0];
  fastestRouteContainer.innerHTML = `
    <span class="fastest-badge">⚡ Ruta más rápida</span>
    <div class="fastest-header">
      <div class="fastest-name">${fastest.name}</div>
      <div class="fastest-time">${fastest.totalMinutes} min</div>
    </div>
    <div class="fastest-meta">Destino: <strong>${fastest.destination}</strong> · Tarifa: ${fastest.fare}</div>
  `;

  const activeRoute = filteredRoutes.find((r) => r.id === seg1State.selectedRouteId) || fastest;
  tramosCount.textContent = `${activeRoute.legs.length} ${activeRoute.legs.length === 1 ? "tramo" : "tramos"}`;
  tramosContainer.innerHTML = activeRoute.legs.map((leg, idx) => `
    <div class="tramo-item" onclick="focusLegOnMap('${activeRoute.id}', ${idx})">
      <div class="tramo-top">
        <span>Tramo ${idx + 1}: ${leg.mode}</span>
        <span style="color: var(--green-dark);">${leg.minutes} min</span>
      </div>
      <div class="tramo-desc">${leg.from} → ${leg.to}</div>
    </div>
  `).join("");

  otherRoutesContainer.innerHTML = filteredRoutes.map((route) => {
    const isExcessive = route.totalMinutes > 45;
    const isSelected = route.id === activeRoute.id;
    return `
      <div class="route-card ${isSelected ? "selected" : ""} ${isExcessive ? "excessive-time" : ""}" onclick="selectSeg1Route('${route.id}')">
        <div class="route-card-top">
          <span class="route-card-title">${route.name}</span>
          <span class="route-time-badge">${route.totalMinutes} min</span>
        </div>
        <div class="route-card-sub">Destino: ${route.destination} · ${route.transfers} transbordo(s)</div>
        ${isExcessive ? `<div class="exclamation-tag">! Demasiado tiempo de llegada</div>` : ""}
      </div>
    `;
  }).join("");

  renderSeg1Ai(filteredRoutes);
  renderMapRoute(activeRoute);
}

function renderSeg1Ai(routes) {
  if (!seg1State.aiEnabled) {
    aiContentContainer.innerHTML = `<div class="ai-inactive-msg">IA <strong>desactivada</strong>. Activa el interruptor para recibir recomendaciones de tiempo.</div>`;
    return;
  }
  if (!routes.length) {
    aiContentContainer.innerHTML = `<div class="ai-inactive-msg">Sin rutas para analizar.</div>`;
    return;
  }
  const best = [...routes].sort((a, b) => a.totalMinutes - b.totalMinutes)[0];
  const worst = [...routes].sort((a, b) => b.totalMinutes - a.totalMinutes)[0];
  const saved = Math.max(0, worst.totalMinutes - best.totalMinutes);
  const now = new Date();
  now.setMinutes(now.getMinutes() + best.totalMinutes);
  const eta = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  aiContentContainer.innerHTML = `
    <div class="ai-recommendation-card">
      <div class="ai-rec-header">✓ Ruta Óptima IA (Llegada ${eta})</div>
      <p class="ai-rec-text">
        Toma <strong>${best.name}</strong> (${best.totalMinutes} min). ${saved > 0 ? `Ahorras <strong>${saved} min</strong> frente a las opciones lentas.` : ""}
        <br/><span style="color: var(--text-muted); font-size: 0.78rem;">${best.aiNote}</span>
      </p>
      <button type="button" class="btn-apply-ai" onclick="selectSeg1Route('${best.id}')">Aplicar en el mapa</button>
    </div>
  `;
}

window.selectSeg1Route = function (id) {
  seg1State.selectedRouteId = id;
  renderSeg1();
};

function renderMapRoute(route) {
  routeLegsLayer.innerHTML = "";
  stopsLayer.innerHTML = "";
  const ns = "http://www.w3.org/2000/svg";

  route.legs.forEach((leg) => {
    const polyline = document.createElementNS(ns, "polyline");
    polyline.setAttribute("points", leg.coords.map((c) => `${c.x},${c.y}`).join(" "));
    polyline.setAttribute("fill", "none");
    polyline.setAttribute("stroke", leg.type === "primary" ? "#1D5FA7" : "#10B981");
    polyline.setAttribute("stroke-width", "6");
    polyline.setAttribute("stroke-linecap", "round");
    polyline.setAttribute("stroke-linejoin", "round");
    if (leg.type === "secondary") polyline.setAttribute("stroke-dasharray", "10,6");
    polyline.style.cursor = "pointer";
    polyline.addEventListener("click", () => {
      stopInfoBar.innerHTML = `<span><strong>Tramo:</strong> ${leg.mode} (${leg.from} → ${leg.to})</span><span style="color: var(--blue-primary); font-weight: 700;">${leg.minutes} min</span>`;
    });
    routeLegsLayer.appendChild(polyline);
  });

  const renderedStops = new Set();
  let idxCounter = 1;
  route.legs.forEach((leg) => {
    leg.coords.forEach((stop) => {
      const key = `${stop.x}-${stop.y}`;
      if (renderedStops.has(key)) return;
      renderedStops.add(key);

      const g = document.createElementNS(ns, "g");
      g.style.cursor = "pointer";

      const circle = document.createElementNS(ns, "circle");
      circle.setAttribute("cx", stop.x);
      circle.setAttribute("cy", stop.y);
      circle.setAttribute("r", "11");
      circle.setAttribute("fill", "#FFFFFF");
      circle.setAttribute("stroke", "#0F3D6E");
      circle.setAttribute("stroke-width", "3.5");

      const num = document.createElementNS(ns, "text");
      num.setAttribute("x", stop.x);
      num.setAttribute("y", stop.y + 4);
      num.setAttribute("text-anchor", "middle");
      num.setAttribute("font-size", "10");
      num.setAttribute("font-weight", "800");
      num.setAttribute("fill", "#0F3D6E");
      num.textContent = idxCounter++;

      const rect = document.createElementNS(ns, "rect");
      rect.setAttribute("x", stop.x + 15);
      rect.setAttribute("y", stop.y - 11);
      rect.setAttribute("width", stop.name.length * 6.5 + 12);
      rect.setAttribute("height", "20");
      rect.setAttribute("rx", "4");
      rect.setAttribute("fill", "#0F3D6E");

      const label = document.createElementNS(ns, "text");
      label.setAttribute("x", stop.x + 21);
      label.setAttribute("y", stop.y + 3);
      label.setAttribute("font-size", "11");
      label.setAttribute("font-weight", "600");
      label.setAttribute("fill", "#FFFFFF");
      label.textContent = stop.name;

      g.append(circle, num, rect, label);
      g.addEventListener("click", () => {
        stopInfoBar.innerHTML = `<span><strong>Paradero:</strong> ${stop.name} — ${stop.info}</span><span style="color: var(--green-dark); font-weight: 700;">Ruta activa</span>`;
      });
      stopsLayer.appendChild(g);
    });
  });
}

window.focusLegOnMap = function (routeId, legIdx) {
  const route = ROUTES_DATA.find((r) => r.id === routeId);
  if (!route || !route.legs[legIdx]) return;
  const stop = route.legs[legIdx].coords[0];
  seg1State.zoom = 1.35;
  seg1State.panX = 400 - stop.x * seg1State.zoom;
  seg1State.panY = 270 - stop.y * seg1State.zoom;
  applyMapTransform();
};

function applyMapTransform() {
  mapTransformGroup.setAttribute("transform", `translate(${seg1State.panX}, ${seg1State.panY}) scale(${seg1State.zoom})`);
}

document.getElementById("zoomInBtn").addEventListener("click", () => { seg1State.zoom = Math.min(2.4, seg1State.zoom + 0.2); applyMapTransform(); });
document.getElementById("zoomOutBtn").addEventListener("click", () => { seg1State.zoom = Math.max(0.7, seg1State.zoom - 0.2); applyMapTransform(); });
document.getElementById("resetMapBtn").addEventListener("click", () => { seg1State.zoom = 1; seg1State.panX = 0; seg1State.panY = 0; applyMapTransform(); });
mapViewport.addEventListener("wheel", (e) => {
  e.preventDefault();
  seg1State.zoom = Math.min(2.4, Math.max(0.7, seg1State.zoom + (e.deltaY < 0 ? 0.12 : -0.12)));
  applyMapTransform();
});
mapViewport.addEventListener("mousedown", (e) => {
  if (e.target.closest(".map-btn")) return;
  seg1State.isDragging = true;
  seg1State.startDragX = e.clientX - seg1State.panX;
  seg1State.startDragY = e.clientY - seg1State.panY;
});
window.addEventListener("mousemove", (e) => {
  if (!seg1State.isDragging) return;
  seg1State.panX = e.clientX - seg1State.startDragX;
  seg1State.panY = e.clientY - seg1State.startDragY;
  applyMapTransform();
});
window.addEventListener("mouseup", () => { seg1State.isDragging = false; });

/* ==========================================================================
   DATOS Y LÓGICA SEGMENTO 2: MOVILIDAD REDUCIDA Y ACOMPAÑANTE
   ========================================================================== */
const STATIONS_ACCESSIBILITY = [
  {
    id: "st-central",
    name: "Estación Central (Metropolitano)",
    is100Accessible: true,
    location: "Av. Paseo de la República cuadra 2, Cercado de Lima — Acceso Norte y Sur con ascensor operativo.",
    hasEscalators: true,
    hasSteepSlopes: false,
    incident: {
      hasIssue: false,
      reason: "Todos los sistemas mecánicos (4 escaleras eléctricas y 2 ascensores) funcionan con normalidad. Sin obstrucciones para sillas de ruedas ni acompañantes.",
      cameraLabel: "CAM-01 · Hall Central Nivel -1 · Estado Óptimo",
      photoType: "ok"
    }
  },
  {
    id: "st-javier-prado",
    name: "Estación Javier Prado",
    is100Accessible: false,
    location: "Cruce Av. Paseo de la República con Av. Javier Prado Este, San Isidro.",
    hasEscalators: false,
    hasSteepSlopes: true,
    incident: {
      hasIssue: true,
      reason: "Escalera mecánica sur fuera de servicio por mantenimiento preventivo de motor y rampa peatonal auxiliar presenta inclinación pronunciada (>10%). Se recomienda asistencia de personal de estación.",
      cameraLabel: "CAM-04 · Acceso Puente Javier Prado · Alerta IA",
      photoType: "broken"
    }
  },
  {
    id: "st-la-cultura",
    name: "Estación La Cultura (Línea 1)",
    is100Accessible: true,
    location: "Intersección Av. Aviación con Av. Javier Prado Este, San Borja.",
    hasEscalators: true,
    hasSteepSlopes: false,
    incident: {
      hasIssue: false,
      reason: "Escaleras mecánicas operativas en ambos sentidos y piso podotáctil continuo sin desniveles.",
      cameraLabel: "CAM-09 · Mezzanine La Cultura · Verificado",
      photoType: "ok"
    }
  },
  {
    id: "st-canaval",
    name: "Estación Canaval y Moreyra",
    is100Accessible: false,
    location: "Av. Paseo de la República cdra. 34, Centro Financiero San Isidro.",
    hasEscalators: false,
    hasSteepSlopes: true,
    incident: {
      hasIssue: true,
      reason: "No cuenta con escaleras mecánicas en el acceso oeste y el puente peatonal tiene pendiente elevada en hora punta.",
      cameraLabel: "CAM-12 · Acceso Oeste Canaval · Alerta IA",
      photoType: "broken"
    }
  }
];

const seg2State = {
  onlyEscalators: false,
  noSteepSlopes: false,
  selectedIncidentStationId: "st-javier-prado"
};

const stationsListContainer = document.getElementById("stationsListContainer");
const stationsCountBadge = document.getElementById("stationsCountBadge");
const filterEscalatorsOnly = document.getElementById("filterEscalatorsOnly");
const filterNoSlopesOnly = document.getElementById("filterNoSlopesOnly");
const incidentStationSelector = document.getElementById("incidentStationSelector");
const incidentAiContainer = document.getElementById("incidentAiContainer");

filterEscalatorsOnly.addEventListener("change", (e) => {
  seg2State.onlyEscalators = e.target.checked;
  renderSeg2Stations();
});

filterNoSlopesOnly.addEventListener("change", (e) => {
  seg2State.noSteepSlopes = e.target.checked;
  renderSeg2Stations();
});

incidentStationSelector.innerHTML = STATIONS_ACCESSIBILITY.map(
  (st) => `<option value="${st.id}" ${st.id === seg2State.selectedIncidentStationId ? "selected" : ""}>${st.name}</option>`
).join("");

incidentStationSelector.addEventListener("change", (e) => {
  seg2State.selectedIncidentStationId = e.target.value;
  renderSeg2Incident();
});

function renderSeg2Stations() {
  let filtered = STATIONS_ACCESSIBILITY.filter((st) => {
    if (seg2State.onlyEscalators && !st.hasEscalators) return false;
    if (seg2State.noSteepSlopes && st.hasSteepSlopes) return false;
    return true;
  });

  stationsCountBadge.textContent = `${filtered.length} estación(es)`;

  if (filtered.length === 0) {
    stationsListContainer.innerHTML = `
      <div class="station-card">
        <div class="station-name">No hay estaciones que cumplan ambos filtros</div>
        <div class="station-location">Desactiva alguno de los filtros de la derecha para ver más estaciones.</div>
      </div>
    `;
    return;
  }

  stationsListContainer.innerHTML = filtered.map((st) => `
    <article class="station-card">
      <div class="station-card-header">
        <span class="station-name">${st.name}</span>
        ${
          st.is100Accessible
            ? `<span class="acc-badge-100">✓ 100% Accesible</span>`
            : `<span class="acc-badge-warn">⚠ Precaución</span>`
        }
      </div>

      <p class="station-location">
        <strong>Ubicación:</strong> ${st.location}
      </p>

      <div class="station-checks-grid">
        <div class="check-item-box">
          <span>Escaleras mecánicas:</span>
          ${
            st.hasEscalators
              ? `<span class="badge-check">✓ Disponibles</span>`
              : `<span class="badge-cross">✕ No disponibles</span>`
          }
        </div>

        <div class="check-item-box">
          <span>Desniveles pronunciados:</span>
          ${
            st.hasSteepSlopes
              ? `<span class="badge-cross">✓ Sí presenta</span>`
              : `<span class="badge-check">✕ Sin desniveles</span>`
          }
        </div>
      </div>
    </article>
  `).join("");
}

function renderSeg2Incident() {
  const st = STATIONS_ACCESSIBILITY.find((s) => s.id === seg2State.selectedIncidentStationId) || STATIONS_ACCESSIBILITY[1];
  const isBroken = st.incident.photoType === "broken";

  const svgEvidence = isBroken
    ? `
      <svg width="100%" height="150" viewBox="0 0 420 150" style="border-radius: 6px; display: block;">
        <rect width="420" height="150" fill="#E2E8F0"/>
        <rect x="20" y="15" width="380" height="120" rx="6" fill="#CBD5E1"/>
        <polygon points="85,125 235,35 285,35 135,125" fill="#475569"/>
        <line x1="95" y1="118" x2="242" y2="35" stroke="#94A3B8" stroke-width="4" stroke-dasharray="8,5"/>
        <line x1="125" y1="125" x2="275" y2="35" stroke="#94A3B8" stroke-width="4" stroke-dasharray="8,5"/>
        <rect x="75" y="102" width="90" height="12" fill="#DC2626"/>
        <line x1="80" y1="102" x2="92" y2="114" stroke="#FFFFFF" stroke-width="4"/>
        <line x1="104" y1="102" x2="116" y2="114" stroke="#FFFFFF" stroke-width="4"/>
        <line x1="128" y1="102" x2="140" y2="114" stroke="#FFFFFF" stroke-width="4"/>
        <line x1="152" y1="102" x2="164" y2="114" stroke="#FFFFFF" stroke-width="4"/>
        <rect x="255" y="95" width="135" height="28" rx="4" fill="#0F3D6E"/>
        <text x="322" y="113" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700">IA: ESCALERA DETENIDA</text>
      </svg>
    `
    : `
      <svg width="100%" height="150" viewBox="0 0 420 150" style="border-radius: 6px; display: block;">
        <rect width="420" height="150" fill="#EBF3FA"/>
        <rect x="20" y="15" width="380" height="120" rx="6" fill="#DCE6F2"/>
        <polygon points="85,125 235,35 285,35 135,125" fill="#1D5FA7"/>
        <line x1="95" y1="118" x2="242" y2="35" stroke="#10B981" stroke-width="4"/>
        <line x1="125" y1="125" x2="275" y2="35" stroke="#10B981" stroke-width="4"/>
        <rect x="245" y="95" width="145" height="28" rx="4" fill="#059669"/>
        <text x="317" y="113" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700">IA: ACCESO LIBRE ✓</text>
      </svg>
    `;

  incidentAiContainer.innerHTML = `
    <div class="incident-card">
      <div class="incident-station-title">Estación analizada: ${st.name}</div>
      <div class="incident-reason" style="${!isBroken ? "background-color: var(--green-tint); border-left-color: var(--green-accent);" : ""}">
        <strong>Diagnóstico IA:</strong> ${st.incident.reason}
      </div>
      <div class="evidence-frame">
        ${svgEvidence}
        <div class="evidence-caption">
          <span>📷 Evidencia fotográfica</span>
          <span>${st.incident.cameraLabel}</span>
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   DATOS Y LÓGICA SEGMENTO 3: RUTAS SALUDABLES / ECONÓMICAS
   ========================================================================== */
const HEALTHY_ROUTES = [
  {
    id: "hr-ciclovia-arequipa",
    name: "Ruta Verde Ciclovía Av. Arequipa + Paseo Peatonal",
    isBestHealthyAndCheap: true,
    tramosSummary: "Tramo 1: Ciclovía Av. Arequipa (Miraflores → Lince) + Tramo 2: Caminata Parque Cervantes",
    effortLabel: "Moderado (210 kcal · 4.8 km)",
    effortScore: 2,
    totalCost: 0.00,
    hasSafetyAndLighting: true,
    legs: [
      { name: "Tramo 1: Óvalo Miraflores → Parque Risso", mode: "Bicicleta", cost: 0.00 },
      { name: "Tramo 2: Parque Risso → Parque Cervantes", mode: "Caminando", cost: 0.00 }
    ]
  },
  {
    id: "hr-bici-publica-malecon",
    name: "Ruta Costera Malecón Cisneros + Bici Compartida",
    isBestHealthyAndCheap: false,
    tramosSummary: "Tramo 1: Malecón de la Reserva + Tramo 2: Ciclovía Av. Larco",
    effortLabel: "Bajo (145 kcal · 3.2 km)",
    effortScore: 1,
    totalCost: 1.50,
    hasSafetyAndLighting: true,
    legs: [
      { name: "Tramo 1: Parque del Amor → Faro La Marina", mode: "Caminando", cost: 0.00 },
      { name: "Tramo 2: Faro La Marina → Óvalo Miraflores", mode: "Bicicleta", cost: 1.50 }
    ]
  },
  {
    id: "hr-parques-san-isidro",
    name: "Circuito El Olivar + Alquiler Bicicleta Urbana",
    isBestHealthyAndCheap: false,
    tramosSummary: "Tramo 1: Bosque El Olivar + Tramo 2: Av. Camino Real + Tramo 3: Calle Los Libertadores",
    effortLabel: "Alto (320 kcal · 6.5 km)",
    effortScore: 3,
    totalCost: 2.50,
    hasSafetyAndLighting: true,
    legs: [
      { name: "Tramo 1: Bosque El Olivar", mode: "Caminando", cost: 0.00 },
      { name: "Tramo 2: Av. Camino Real → Óvalo Gutiérrez", mode: "Bicicleta", cost: 2.50 }
    ]
  },
  {
    id: "hr-auxiliar-nocturna",
    name: "Ruta Auxiliar Av. República de Panamá",
    isBestHealthyAndCheap: false,
    tramosSummary: "Tramo 1: Calle Cantuarias + Tramo 2: Av. República de Panamá",
    effortLabel: "Alto (290 kcal · 5.9 km)",
    effortScore: 3,
    totalCost: 3.00,
    hasSafetyAndLighting: false,
    legs: [
      { name: "Tramo 1: Calle Cantuarias → Vía Expresa", mode: "Caminando", cost: 0.00 },
      { name: "Tramo 2: Tramo Sur República de Panamá", mode: "Bicicleta", cost: 3.00 }
    ]
  }
];

const seg3State = {
  selectedHealthyRouteId: HEALTHY_ROUTES[0].id,
  voiceActive: false,
  filterMinCost: true,
  filterMinEffort: false,
  filterSafetyLight: true
};

const healthyRoutesContainer = document.getElementById("healthyRoutesContainer");
const toggleVoiceCommand = document.getElementById("toggleVoiceCommand");
const voiceStatusBadge = document.getElementById("voiceStatusBadge");
const voiceFeedbackText = document.getElementById("voiceFeedbackText");
const calcRouteTag = document.getElementById("calcRouteTag");
const costLegsContainer = document.getElementById("costLegsContainer");
const totalCostDisplay = document.getElementById("totalCostDisplay");

const btnFilterMinCost = document.getElementById("btnFilterMinCost");
const badgeFilterMinCost = document.getElementById("badgeFilterMinCost");
const btnFilterMinEffort = document.getElementById("btnFilterMinEffort");
const badgeFilterMinEffort = document.getElementById("badgeFilterMinEffort");
const btnFilterSafetyLight = document.getElementById("btnFilterSafetyLight");
const badgeFilterSafetyLight = document.getElementById("badgeFilterSafetyLight");

toggleVoiceCommand.addEventListener("change", (e) => {
  seg3State.voiceActive = e.target.checked;
  if (seg3State.voiceActive) {
    voiceStatusBadge.className = "badge-check";
    voiceStatusBadge.textContent = "✓ Activado";
    const activeRoute = HEALTHY_ROUTES.find((r) => r.id === seg3State.selectedHealthyRouteId) || HEALTHY_ROUTES[0];
    voiceFeedbackText.innerHTML = `🎙️ <strong>Escuchando y guiando:</strong> "${activeRoute.name}, costo total S/ ${activeRoute.totalCost.toFixed(2)}, esfuerzo ${activeRoute.effortLabel}."`;
  } else {
    voiceStatusBadge.className = "badge-cross";
    voiceStatusBadge.textContent = "✕ Desactivado";
    voiceFeedbackText.textContent = "Activa el interruptor para habilitar la lectura guiada por voz de tus rutas saludables.";
  }
});

function updateFilterButtonsUI() {
  btnFilterMinCost.classList.toggle("is-on", seg3State.filterMinCost);
  badgeFilterMinCost.className = seg3State.filterMinCost ? "badge-check" : "badge-cross";
  badgeFilterMinCost.textContent = seg3State.filterMinCost ? "✓ Activado" : "✕ Inactivo";

  btnFilterMinEffort.classList.toggle("is-on", seg3State.filterMinEffort);
  badgeFilterMinEffort.className = seg3State.filterMinEffort ? "badge-check" : "badge-cross";
  badgeFilterMinEffort.textContent = seg3State.filterMinEffort ? "✓ Activado" : "✕ Inactivo";

  btnFilterSafetyLight.classList.toggle("is-on", seg3State.filterSafetyLight);
  badgeFilterSafetyLight.className = seg3State.filterSafetyLight ? "badge-check" : "badge-cross";
  badgeFilterSafetyLight.textContent = seg3State.filterSafetyLight ? "✓ Activado" : "✕ Inactivo";
}

btnFilterMinCost.addEventListener("click", () => {
  seg3State.filterMinCost = !seg3State.filterMinCost;
  updateFilterButtonsUI();
  renderSeg3();
});

btnFilterMinEffort.addEventListener("click", () => {
  seg3State.filterMinEffort = !seg3State.filterMinEffort;
  updateFilterButtonsUI();
  renderSeg3();
});

btnFilterSafetyLight.addEventListener("click", () => {
  seg3State.filterSafetyLight = !seg3State.filterSafetyLight;
  updateFilterButtonsUI();
  renderSeg3();
});

function renderSeg3() {
  let routes = [...HEALTHY_ROUTES];

  if (seg3State.filterSafetyLight) {
    routes = routes.filter((r) => r.hasSafetyAndLighting);
  }

  if (seg3State.filterMinCost && seg3State.filterMinEffort) {
    routes.sort((a, b) => (a.totalCost + a.effortScore) - (b.totalCost + b.effortScore));
  } else if (seg3State.filterMinCost) {
    routes.sort((a, b) => a.totalCost - b.totalCost);
  } else if (seg3State.filterMinEffort) {
    routes.sort((a, b) => a.effortScore - b.effortScore);
  }

  if (routes.length === 0) {
    healthyRoutesContainer.innerHTML = `<div class="healthy-route-card"><div class="healthy-route-title">Sin rutas con estos filtros</div></div>`;
    return;
  }

  if (!routes.some((r) => r.id === seg3State.selectedHealthyRouteId)) {
    seg3State.selectedHealthyRouteId = routes[0].id;
  }

  healthyRoutesContainer.innerHTML = routes.map((route, idx) => {
    const isTopHighlighted = idx === 0;
    const isSelected = route.id === seg3State.selectedHealthyRouteId;
    return `
      <article
        class="healthy-route-card ${isTopHighlighted ? "featured-best" : ""} ${isSelected ? "active-calc" : ""}"
        onclick="selectHealthyRoute('${route.id}')"
      >
        ${
          isTopHighlighted
            ? `<span class="best-route-pill">★ Más económica y saludable</span>`
            : ""
        }

        <div class="healthy-route-title">${route.name}</div>

        <div class="healthy-route-tramos">
          <strong>Tramos que la conforman:</strong> ${route.tramosSummary}
        </div>

        <div class="healthy-metrics-row">
          <span class="metric-chip">Esfuerzo físico: ${route.effortLabel}</span>
          <span class="metric-chip cost">Costo total: S/ ${route.totalCost.toFixed(2)}</span>
          ${
            route.hasSafetyAndLighting
              ? `<span class="badge-check">✓ Seguridad e iluminación</span>`
              : `<span class="badge-cross">✕ Baja iluminación</span>`
          }
        </div>
      </article>
    `;
  }).join("");

  renderCostCalculator();
}

function renderCostCalculator() {
  const route = HEALTHY_ROUTES.find((r) => r.id === seg3State.selectedHealthyRouteId) || HEALTHY_ROUTES[0];
  calcRouteTag.textContent = route.name;

  let total = 0;
  costLegsContainer.innerHTML = route.legs.map((leg) => {
    total += leg.cost;
    const modeIcon = leg.mode === "Bicicleta" ? "🚲 Bicicleta" : "🚶 Caminando";
    return `
      <div class="cost-leg-item">
        <div class="cost-leg-info">
          <span class="cost-leg-title">${leg.name}</span>
          <span class="cost-leg-mode">Modo: ${modeIcon}</span>
        </div>
        <span class="cost-leg-price">S/ ${leg.cost.toFixed(2)}</span>
      </div>
    `;
  }).join("");

  totalCostDisplay.textContent = `S/ ${total.toFixed(2)}`;

  if (seg3State.voiceActive) {
    voiceFeedbackText.innerHTML = `🎙️ <strong>Escuchando y guiando:</strong> "${route.name}, costo total S/ ${total.toFixed(2)}, esfuerzo ${route.effortLabel}."`;
  }
}

window.selectHealthyRoute = function (routeId) {
  seg3State.selectedHealthyRouteId = routeId;
  renderSeg3();
};

/* ==========================================================================
   INICIALIZACIÓN GLOBAL DE LOS 3 SEGMENTOS
   ========================================================================== */
updateSearchStatus();
renderSeg1();
renderSeg2Stations();
renderSeg2Incident();
updateFilterButtonsUI();
renderSeg3();