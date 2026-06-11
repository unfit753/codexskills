const state = {
  cols: 100,
  rows: 30,
  fontSize: 14,
  theme: "ember",
  fit: true,
  grid: true,
  manualZoom: 1,
  activeTool: "select",
  selectedId: null,
  nextId: 1,
  elements: []
};

const els = {};
const toneColors = {
  panel: "#60716c",
  focus: "#f6ad55",
  change: "#61d394",
  keep: "#80a5ff",
  remove: "#ff6b6b",
  question: "#b98cff",
  risk: "#ffd166"
};

let gesture = null;
let saveTimer = null;

function boot() {
  [
    "colsInput", "rowsInput", "fontInput", "themeInput", "fitInput", "gridInput",
    "toolGrid", "blankPreset", "cockpitPreset", "masterPreset", "abPreset",
    "copyBrief", "copyBriefTop", "downloadSvg", "downloadSvgTop", "copySvg", "copyAscii", "copyJson", "importJson", "viewport", "terminalStage",
    "terminalScreen", "terminalBody", "canvasReadout", "docStatus", "zoomBar",
    "emptyInspector", "selectionForm", "labelInput", "typeInput", "toneInput",
    "borderInput", "fillInput", "titleInput", "xInput", "yInput", "wInput", "hInput",
    "noteInput", "duplicateRegion", "deleteRegion", "sendBackward", "bringForward", "regionList",
    "dataBox", "termTitle"
  ].forEach((id) => {
    els[id] = document.getElementById(id);
  });

  const saved = localStorage.getItem("tui-sketchpad-state");
  if (saved) {
    try {
      loadState(JSON.parse(saved), false);
    } catch {
      applyPreset("cockpit");
    }
  } else {
    applyPreset("cockpit");
  }

  wireEvents();
  render();
}

function wireEvents() {
  els.colsInput.addEventListener("input", () => setCanvasNumber("cols", els.colsInput.value, 40, 240));
  els.rowsInput.addEventListener("input", () => setCanvasNumber("rows", els.rowsInput.value, 12, 80));
  els.fontInput.addEventListener("input", () => setCanvasNumber("fontSize", els.fontInput.value, 10, 24));
  els.themeInput.addEventListener("change", () => {
    state.theme = els.themeInput.value;
    render();
  });
  els.fitInput.addEventListener("change", () => {
    state.fit = els.fitInput.checked;
    render();
  });
  els.gridInput.addEventListener("change", () => {
    state.grid = els.gridInput.checked;
    render();
  });

  els.toolGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-tool]");
    if (!button) return;
    state.activeTool = button.dataset.tool;
    renderTools();
  });

  els.zoomBar.addEventListener("click", (event) => {
    const button = event.target.closest("[data-zoom]");
    if (!button) return;
    state.manualZoom = Number(button.dataset.zoom);
    state.fit = false;
    els.fitInput.checked = false;
    render();
  });

  els.terminalBody.addEventListener("pointerdown", onCanvasPointerDown);
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);
  window.addEventListener("resize", renderScale);
  window.addEventListener("keydown", onKeyDown);

  ["labelInput", "typeInput", "toneInput", "borderInput", "fillInput", "titleInput", "noteInput"].forEach((id) => {
    els[id].addEventListener("input", updateSelectedFromInspector);
  });
  ["xInput", "yInput", "wInput", "hInput"].forEach((id) => {
    els[id].addEventListener("input", updateSelectedFromInspector);
  });

  els.duplicateRegion.addEventListener("click", duplicateSelected);
  els.deleteRegion.addEventListener("click", deleteSelected);
  els.sendBackward.addEventListener("click", () => moveLayer(-1));
  els.bringForward.addEventListener("click", () => moveLayer(1));

  els.blankPreset.addEventListener("click", () => applyPreset("blank"));
  els.cockpitPreset.addEventListener("click", () => applyPreset("cockpit"));
  els.masterPreset.addEventListener("click", () => applyPreset("master"));
  els.abPreset.addEventListener("click", () => applyPreset("ab"));

  els.copyBrief.addEventListener("click", () => copyText(makeBrief(), "Brief copied"));
  els.copyBriefTop.addEventListener("click", () => copyText(makeBrief(), "Brief copied"));
  els.downloadSvg.addEventListener("click", downloadSvg);
  els.downloadSvgTop.addEventListener("click", downloadSvg);
  els.copySvg.addEventListener("click", () => copyText(makeSvg(), "SVG copied"));
  els.copyAscii.addEventListener("click", () => copyText(makeAscii(), "ASCII copied"));
  els.copyJson.addEventListener("click", () => copyText(JSON.stringify(exportState(), null, 2), "JSON copied"));
  els.importJson.addEventListener("click", importFromDataBox);
}

function setCanvasNumber(key, value, min, max) {
  const next = clamp(Number(value) || min, min, max);
  state[key] = next;
  clampAllElements();
  render();
}

function applyPreset(name) {
  if (name === "blank") {
    loadState({
      cols: 100,
      rows: 30,
      fontSize: 14,
      theme: state.theme,
      elements: []
    });
    return;
  }

  if (name === "master") {
    loadState({
      cols: 120,
      rows: 36,
      fontSize: 14,
      theme: "ember",
      elements: [
        region("panel", 0, 0, 120, 2, "repo: tui-builder  view: commits  filter: none  age: live", "focus"),
        region("panel", 0, 2, 34, 30, "COMMITS", "focus"),
        region("panel", 34, 2, 62, 30, "DIFF / DETAIL", "panel"),
        region("panel", 96, 2, 24, 30, "STATUS", "change"),
        region("panel", 0, 32, 120, 3, "LOG  collapse first", "question"),
        region("panel", 0, 35, 120, 1, "tab pane  / filter  : command  z zoom  ? help", "keep")
      ]
    });
    return;
  }

  if (name === "ab") {
    loadState({
      cols: 160,
      rows: 42,
      fontSize: 13,
      theme: "violet",
      elements: [
        region("panel", 0, 0, 78, 2, "A readable baseline", "keep"),
        region("panel", 82, 0, 78, 2, "B dense challenger", "question"),
        region("panel", 0, 2, 78, 22, "A main table: clearer labels", "focus"),
        region("panel", 82, 2, 48, 22, "B table: more rows", "focus"),
        region("panel", 130, 2, 30, 10, "B metrics", "change"),
        region("panel", 130, 12, 30, 12, "B detail", "panel"),
        region("panel", 0, 24, 78, 14, "A detail / task probe", "panel"),
        region("panel", 82, 24, 78, 14, "B log / trend", "panel"),
        region("mark", 3, 5, 24, 4, "what needs attention?", "risk"),
        region("mark", 91, 5, 20, 4, "too cramped?", "remove"),
        region("panel", 0, 39, 160, 3, "Score by scan speed, confidence, context, keyboard flow, calm", "keep")
      ]
    });
    return;
  }

  loadState({
    cols: 120,
    rows: 36,
    fontSize: 14,
    theme: "mint",
    elements: [
      region("panel", 0, 0, 120, 2, "scope: local  view: jobs  filter: gpu  refresh: 2s  age: 0.4s", "focus"),
      region("panel", 0, 2, 30, 7, "QUEUE", "panel"),
      region("panel", 30, 2, 30, 7, "GPU", "change"),
      region("panel", 60, 2, 30, 7, "MODEL CACHE", "question"),
      region("panel", 90, 2, 30, 7, "HOST", "panel"),
      region("panel", 0, 9, 82, 19, "JOBS", "focus"),
      region("panel", 82, 9, 38, 19, "DETAILS", "panel"),
      region("panel", 0, 28, 120, 6, "EVENTS / LOG  collapse first", "risk"),
      region("panel", 0, 34, 120, 2, "tab focus  / filter  : command  enter zoom  k kill  y copy  ? help", "keep"),
      region("mark", 2, 11, 28, 3, "hot region", "focus"),
      region("mark", 85, 11, 30, 5, "needs breathing room", "change")
    ]
  });
}

function region(type, x, y, w, h, label, tone = "panel", note = "") {
  return {
    id: `r${state.nextId++}`,
    type,
    x,
    y,
    w,
    h,
    label,
    tone,
    note,
    border: type === "text" ? "none" : "solid",
    fill: type === "text" || type === "line-h" || type === "line-v" ? "clear" : "soft",
    title: type === "mark" ? "inside" : "top"
  };
}

function loadState(next, keepSelection = true) {
  state.cols = clamp(Number(next.cols) || 100, 40, 240);
  state.rows = clamp(Number(next.rows) || 30, 12, 80);
  state.fontSize = clamp(Number(next.fontSize) || 14, 10, 24);
  state.theme = next.theme || "ember";
  state.elements = Array.isArray(next.elements)
    ? next.elements.map((item) => normalizeElement(item))
    : [];
  state.nextId = state.elements.reduce((max, item) => {
    const numeric = Number(String(item.id).replace(/\D/g, ""));
    return Math.max(max, Number.isFinite(numeric) ? numeric + 1 : max);
  }, 1);
  if (!keepSelection || !state.elements.some((item) => item.id === state.selectedId)) {
    state.selectedId = state.elements[0]?.id || null;
  }
  clampAllElements();
  render();
}

function normalizeElement(item) {
  return {
    id: item.id || `r${state.nextId++}`,
    type: item.type || "panel",
    x: Math.max(0, Math.round(Number(item.x) || 0)),
    y: Math.max(0, Math.round(Number(item.y) || 0)),
    w: Math.max(1, Math.round(Number(item.w) || 8)),
    h: Math.max(1, Math.round(Number(item.h) || 3)),
    label: String(item.label || "region").slice(0, 80),
    tone: item.tone || "panel",
    note: String(item.note || ""),
    border: item.border || (item.type === "text" ? "none" : "solid"),
    fill: item.fill || (item.type === "text" || item.type === "line-h" || item.type === "line-v" ? "clear" : "soft"),
    title: item.title || (item.type === "mark" ? "inside" : "top")
  };
}

function render() {
  els.colsInput.value = state.cols;
  els.rowsInput.value = state.rows;
  els.fontInput.value = state.fontSize;
  els.themeInput.value = state.theme;
  els.fitInput.checked = state.fit;
  els.gridInput.checked = state.grid;
  els.canvasReadout.textContent = `${state.cols} x ${state.rows}`;
  els.termTitle.textContent = `sketch ${state.cols}x${state.rows}`;

  const cellW = state.fontSize * 0.62;
  const cellH = state.fontSize * 1.32;
  document.documentElement.style.setProperty("--cell-w", `${cellW}px`);
  document.documentElement.style.setProperty("--cell-h", `${cellH}px`);
  document.documentElement.style.setProperty("--font-size", `${state.fontSize}`);
  els.terminalBody.style.setProperty("--cols", state.cols);
  els.terminalBody.style.setProperty("--rows", state.rows);
  els.terminalBody.classList.toggle("no-grid", !state.grid);
  els.terminalScreen.className = `terminal-screen theme-${state.theme}`;

  renderTools();
  renderRegions();
  renderInspector();
  renderRegionList();
  renderDataBox();
  renderScale();
  scheduleSave();
}

function renderScale() {
  const cellW = state.fontSize * 0.62;
  const cellH = state.fontSize * 1.32;
  const logicalWidth = state.cols * cellW;
  const logicalHeight = state.rows * cellH + 30;
  const availableW = Math.max(240, els.viewport.clientWidth - 40);
  const availableH = Math.max(200, els.viewport.clientHeight - 40);
  const fitScale = Math.min(1, availableW / logicalWidth, availableH / logicalHeight);
  const scale = state.fit ? fitScale : state.manualZoom;
  document.documentElement.style.setProperty("--stage-scale", `${scale}`);
  els.terminalScreen.style.width = `${logicalWidth}px`;
  els.terminalScreen.style.height = `${logicalHeight}px`;
  els.terminalStage.style.width = `${logicalWidth * scale}px`;
  els.terminalStage.style.height = `${logicalHeight * scale}px`;
}

function renderTools() {
  els.toolGrid.querySelectorAll("[data-tool]").forEach((button) => {
    button.classList.toggle("active", button.dataset.tool === state.activeTool);
  });
  els.zoomBar.querySelectorAll("[data-zoom]").forEach((button) => {
    button.classList.toggle("active", Number(button.dataset.zoom) === state.manualZoom && !state.fit);
  });
}

function renderRegions() {
  els.terminalBody.innerHTML = "";
  state.elements.forEach((item) => {
    const node = document.createElement("div");
    node.className = `region ${item.type} ${item.tone} border-${item.border} fill-${item.fill} title-${item.title}`;
    node.dataset.id = item.id;
    node.style.left = `calc(${item.x} * var(--cell-w))`;
    node.style.top = `calc(${item.y} * var(--cell-h))`;
    node.style.width = `calc(${item.w} * var(--cell-w))`;
    node.style.height = `calc(${item.h} * var(--cell-h))`;
    node.classList.toggle("selected", item.id === state.selectedId);

    const label = document.createElement("div");
    label.className = "region-label";
    label.textContent = item.label || item.type;
    node.appendChild(label);

    if (item.note) {
      const note = document.createElement("div");
      note.className = "region-note";
      note.textContent = "note";
      node.appendChild(note);
    }

    if (item.id === state.selectedId) {
      ["nw", "n", "ne", "e", "se", "s", "sw", "w"].forEach((direction) => {
        const handle = document.createElement("div");
        handle.className = `handle handle-${direction}`;
        handle.dataset.handle = direction;
        node.appendChild(handle);
      });
    }

    els.terminalBody.appendChild(node);
  });
}

function renderInspector() {
  const selected = selectedElement();
  els.emptyInspector.classList.toggle("hidden", Boolean(selected));
  els.selectionForm.classList.toggle("hidden", !selected);
  if (!selected) return;
  els.labelInput.value = selected.label;
  els.typeInput.value = selected.type;
  els.toneInput.value = selected.tone;
  els.borderInput.value = selected.border;
  els.fillInput.value = selected.fill;
  els.titleInput.value = selected.title;
  els.xInput.value = selected.x;
  els.yInput.value = selected.y;
  els.wInput.value = selected.w;
  els.hInput.value = selected.h;
  els.noteInput.value = selected.note;
}

function renderRegionList() {
  els.regionList.innerHTML = "";
  if (!state.elements.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No regions yet";
    els.regionList.appendChild(empty);
    return;
  }
  state.elements.forEach((item) => {
    const node = document.createElement("div");
    node.className = "region-item";
    node.classList.toggle("active", item.id === state.selectedId);
    node.dataset.id = item.id;
    const dot = document.createElement("span");
    dot.className = "tone-dot";
    dot.style.background = toneColors[item.tone] || toneColors.panel;
    const label = document.createElement("strong");
    label.textContent = item.label || item.type;
    const meta = document.createElement("span");
    meta.textContent = `${item.x},${item.y} ${item.w}x${item.h}`;
    node.append(dot, label, meta);
    node.addEventListener("click", () => {
      state.selectedId = item.id;
      state.activeTool = "select";
      render();
    });
    els.regionList.appendChild(node);
  });
}

function renderDataBox() {
  els.dataBox.value = JSON.stringify(exportState(), null, 2);
}

function onCanvasPointerDown(event) {
  const regionNode = event.target.closest(".region");
  const cell = eventToCell(event);
  if (!cell) return;

  if (regionNode && state.activeTool === "select") {
    const item = findById(regionNode.dataset.id);
    if (!item) return;
    state.selectedId = item.id;
    const handle = event.target.closest("[data-handle]");
    gesture = {
      kind: handle ? "resize" : "move",
      id: item.id,
      handle: handle?.dataset.handle || "se",
      startCell: cell,
      start: { ...item }
    };
    event.preventDefault();
    render();
    return;
  }

  if (regionNode && state.activeTool !== "select") {
    return;
  }

  if (state.activeTool === "select") {
    state.selectedId = null;
    render();
    return;
  }

  const type = state.activeTool;
  const item = region(
    type,
    cell.x,
    cell.y,
    type === "line-v" ? 1 : 8,
    type === "line-h" || type === "text" ? 1 : 4,
    defaultLabel(type),
    type === "mark" ? "change" : "panel"
  );
  state.elements.push(item);
  state.selectedId = item.id;
  gesture = {
    kind: "draw",
    id: item.id,
    startCell: cell,
    start: { ...item }
  };
  event.preventDefault();
  render();
}

function onPointerMove(event) {
  if (!gesture) return;
  const item = findById(gesture.id);
  const cell = eventToCell(event);
  if (!item || !cell) return;

  if (gesture.kind === "move") {
    item.x = clamp(gesture.start.x + cell.x - gesture.startCell.x, 0, state.cols - item.w);
    item.y = clamp(gesture.start.y + cell.y - gesture.startCell.y, 0, state.rows - item.h);
  }

  if (gesture.kind === "resize") {
    resizeFromHandle(item, gesture.handle, gesture.start, gesture.startCell, cell);
  }

  if (gesture.kind === "draw") {
    const left = Math.min(gesture.startCell.x, cell.x);
    const top = Math.min(gesture.startCell.y, cell.y);
    const right = Math.max(gesture.startCell.x, cell.x);
    const bottom = Math.max(gesture.startCell.y, cell.y);
    item.x = left;
    item.y = top;
    item.w = Math.max(1, right - left + 1);
    item.h = Math.max(1, bottom - top + 1);
    if (item.type === "line-h" || item.type === "text") item.h = 1;
    if (item.type === "line-v") item.w = 1;
  }

  clampElement(item);
  render();
}

function onPointerUp() {
  if (!gesture) return;
  const item = findById(gesture.id);
  if (item && gesture.kind === "draw" && item.w <= 1 && item.h <= 1 && item.type !== "text") {
    item.w = item.type === "line-v" ? 1 : 12;
    item.h = item.type === "line-h" ? 1 : 4;
    clampElement(item);
  }
  gesture = null;
  render();
}

function eventToCell(event) {
  const rect = els.terminalBody.getBoundingClientRect();
  if (!rect.width || !rect.height) return null;
  const x = Math.floor(((event.clientX - rect.left) / rect.width) * state.cols);
  const y = Math.floor(((event.clientY - rect.top) / rect.height) * state.rows);
  return {
    x: clamp(x, 0, state.cols - 1),
    y: clamp(y, 0, state.rows - 1)
  };
}

function updateSelectedFromInspector() {
  const item = selectedElement();
  if (!item) return;
  item.label = els.labelInput.value;
  item.type = els.typeInput.value;
  item.tone = els.toneInput.value;
  item.border = els.borderInput.value;
  item.fill = els.fillInput.value;
  item.title = els.titleInput.value;
  item.note = els.noteInput.value;
  item.x = clamp(Number(els.xInput.value) || 0, 0, state.cols - 1);
  item.y = clamp(Number(els.yInput.value) || 0, 0, state.rows - 1);
  item.w = clamp(Number(els.wInput.value) || 1, 1, state.cols - item.x);
  item.h = clamp(Number(els.hInput.value) || 1, 1, state.rows - item.y);
  if (item.type === "line-h" || item.type === "text") item.h = 1;
  if (item.type === "line-v") item.w = 1;
  if (item.type === "text") {
    item.border = "none";
    item.fill = "clear";
  }
  render();
}

function resizeFromHandle(item, handle, start, startCell, cell) {
  const dx = cell.x - startCell.x;
  const dy = cell.y - startCell.y;
  let left = start.x;
  let right = start.x + start.w - 1;
  let top = start.y;
  let bottom = start.y + start.h - 1;

  if (handle.includes("w")) left = clamp(start.x + dx, 0, right);
  if (handle.includes("e")) right = clamp(start.x + start.w - 1 + dx, left, state.cols - 1);
  if (handle.includes("n")) top = clamp(start.y + dy, 0, bottom);
  if (handle.includes("s")) bottom = clamp(start.y + start.h - 1 + dy, top, state.rows - 1);

  item.x = left;
  item.y = top;
  item.w = Math.max(1, right - left + 1);
  item.h = Math.max(1, bottom - top + 1);
}

function moveLayer(direction) {
  const index = state.elements.findIndex((item) => item.id === state.selectedId);
  if (index < 0) return;
  const next = clamp(index + direction, 0, state.elements.length - 1);
  if (next === index) return;
  const [item] = state.elements.splice(index, 1);
  state.elements.splice(next, 0, item);
  render();
}

function duplicateSelected() {
  const item = selectedElement();
  if (!item) return;
  const copy = {
    ...item,
    id: `r${state.nextId++}`,
    x: clamp(item.x + 2, 0, state.cols - item.w),
    y: clamp(item.y + 1, 0, state.rows - item.h),
    label: `${item.label} copy`
  };
  state.elements.push(copy);
  state.selectedId = copy.id;
  render();
}

function deleteSelected() {
  if (!state.selectedId) return;
  state.elements = state.elements.filter((item) => item.id !== state.selectedId);
  state.selectedId = state.elements[0]?.id || null;
  render();
}

function onKeyDown(event) {
  if (event.target.matches("input, textarea, select")) return;
  const item = selectedElement();
  if (event.key === "Escape") {
    state.selectedId = null;
    state.activeTool = "select";
    render();
    return;
  }
  if ((event.key === "Delete" || event.key === "Backspace") && item) {
    event.preventDefault();
    deleteSelected();
    return;
  }
  if (!item) return;
  const step = event.shiftKey ? 5 : 1;
  if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) {
    event.preventDefault();
    if (event.key === "ArrowLeft") item.x = clamp(item.x - step, 0, state.cols - item.w);
    if (event.key === "ArrowRight") item.x = clamp(item.x + step, 0, state.cols - item.w);
    if (event.key === "ArrowUp") item.y = clamp(item.y - step, 0, state.rows - item.h);
    if (event.key === "ArrowDown") item.y = clamp(item.y + step, 0, state.rows - item.h);
    render();
  }
}

function importFromDataBox() {
  try {
    loadState(JSON.parse(els.dataBox.value), false);
    flashStatus("JSON imported");
  } catch {
    flashStatus("Import failed");
  }
}

function exportState() {
  return {
    cols: state.cols,
    rows: state.rows,
    fontSize: state.fontSize,
    theme: state.theme,
    elements: state.elements.map(({ id, type, x, y, w, h, label, tone, note, border, fill, title }) => ({
      id, type, x, y, w, h, label, tone, note, border, fill, title
    }))
  };
}

function makeBrief() {
  const notes = state.elements
    .filter((item) => item.note)
    .map((item) => `- ${item.label || item.id}: ${item.note}`)
    .join("\n");
  const regions = state.elements
    .map((item) => `- ${item.id} ${item.type}/${item.tone} ${item.x},${item.y} ${item.w}x${item.h}: ${item.label}`)
    .join("\n");
  return [
    "Use this TUI sketch as the spatial source of truth.",
    "Do not redesign from scratch unless the sketch fails the task. Fill in missing behavior, data semantics, states, and implementation details around the geometry.",
    "",
    `Terminal size: ${state.cols}x${state.rows}`,
    "",
    "Regions:",
    regions || "- none",
    "",
    "Notes:",
    notes || "- none",
    "",
    "ASCII sketch:",
    "```text",
    makeAscii(),
    "```",
    "",
    "SVG preview:",
    "```svg",
    makeSvg(),
    "```",
    "",
    "JSON:",
    "```json",
    JSON.stringify(exportState(), null, 2),
    "```"
  ].join("\n");
}

function makeSvg() {
  const cellW = state.fontSize * 0.62;
  const cellH = state.fontSize * 1.32;
  const chromeH = 30;
  const width = state.cols * cellW;
  const height = state.rows * cellH + chromeH;
  const id = `grid-${state.cols}-${state.rows}`;
  const parts = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${round(width)}" height="${round(height)}" viewBox="0 0 ${round(width)} ${round(height)}" role="img" aria-label="TUI sketch ${state.cols} by ${state.rows}">`,
    "<defs>",
    `<pattern id="${id}" width="${round(cellW)}" height="${round(cellH)}" patternUnits="userSpaceOnUse">`,
    `<path d="M ${round(cellW)} 0 L 0 0 0 ${round(cellH)}" fill="none" stroke="#20302a" stroke-width="1" opacity="0.75"/>`,
    "</pattern>",
    "</defs>",
    `<rect width="${round(width)}" height="${round(height)}" rx="8" fill="#020403" stroke="#42504d"/>`,
    `<rect x="0" y="0" width="${round(width)}" height="${chromeH}" rx="8" fill="#0a0f0d"/>`,
    `<rect x="0" y="22" width="${round(width)}" height="8" fill="#0a0f0d"/>`,
    `<circle cx="11" cy="15" r="4.5" fill="#e26868"/>`,
    `<circle cx="24" cy="15" r="4.5" fill="#e6bc5f"/>`,
    `<circle cx="37" cy="15" r="4.5" fill="#72c988"/>`,
    `<text x="52" y="19" fill="#b8c3c0" font-family="monospace" font-size="12">sketch ${state.cols}x${state.rows}</text>`,
    `<rect x="0" y="${chromeH}" width="${round(width)}" height="${round(state.rows * cellH)}" fill="url(#${id})"/>`
  ];

  state.elements.forEach((item) => {
    parts.push(svgElement(item, cellW, cellH, chromeH));
  });

  parts.push("</svg>");
  return parts.join("\n");
}

function svgElement(item, cellW, cellH, chromeH) {
  const palette = svgPalette(item.tone);
  const x = item.x * cellW;
  const y = chromeH + item.y * cellH;
  const w = item.w * cellW;
  const h = item.h * cellH;
  const dash = svgDash(item.border);
  const strokeWidth = item.border === "double" ? 3 : 1.4;
  const fill = item.fill === "clear" ? "transparent" : palette.fill;
  const fillOpacity = item.fill === "strong" ? 0.42 : 0.2;
  const label = escapeXml(item.label || item.type);
  const noteTitle = item.note ? `<title>${escapeXml(item.note)}</title>` : "";

  if (item.type === "text") {
    return `<text x="${round(x)}" y="${round(y + cellH * 0.82)}" fill="${palette.text}" font-family="monospace" font-size="${state.fontSize}">${label}</text>`;
  }

  if (item.type === "line-h") {
    return `<g>${noteTitle}<line x1="${round(x)}" y1="${round(y + h / 2)}" x2="${round(x + w)}" y2="${round(y + h / 2)}" stroke="${palette.stroke}" stroke-width="${strokeWidth}" ${dash}/><text x="${round(x + cellW)}" y="${round(y + cellH * 0.82)}" fill="${palette.text}" font-family="monospace" font-size="${state.fontSize}">${label}</text></g>`;
  }

  if (item.type === "line-v") {
    return `<g>${noteTitle}<line x1="${round(x + w / 2)}" y1="${round(y)}" x2="${round(x + w / 2)}" y2="${round(y + h)}" stroke="${palette.stroke}" stroke-width="${strokeWidth}" ${dash}/><text x="${round(x + cellW)}" y="${round(y + cellH * 0.82)}" fill="${palette.text}" font-family="monospace" font-size="${state.fontSize}">${label}</text></g>`;
  }

  const titleY = item.title === "inside" ? y + h / 2 + state.fontSize / 2 : y + cellH * 0.82;
  const titleX = item.title === "inside" ? x + w / 2 : x + cellW * 0.6;
  const anchor = item.title === "inside" ? "middle" : "start";
  const text = item.title === "none"
    ? ""
    : `<text x="${round(titleX)}" y="${round(titleY)}" text-anchor="${anchor}" fill="${palette.text}" font-family="monospace" font-size="${state.fontSize}">${label}</text>`;
  const stroke = item.border === "none" ? "transparent" : palette.stroke;
  return `<g>${noteTitle}<rect x="${round(x)}" y="${round(y)}" width="${round(w)}" height="${round(h)}" fill="${fill}" fill-opacity="${fillOpacity}" stroke="${stroke}" stroke-width="${strokeWidth}" ${dash}/>${text}</g>`;
}

function svgPalette(tone) {
  const values = {
    panel: ["#60716c", "#60716c", "#e6f2ed"],
    focus: ["#f6ad55", "#f6ad55", "#ffe2bf"],
    change: ["#61d394", "#61d394", "#c8f6dc"],
    keep: ["#80a5ff", "#80a5ff", "#d7e2ff"],
    remove: ["#ff6b6b", "#ff6b6b", "#ffd6d6"],
    question: ["#b98cff", "#b98cff", "#eadcff"],
    risk: ["#ffd166", "#ffd166", "#fff0bd"]
  };
  const [stroke, fill, text] = values[tone] || values.panel;
  return { stroke, fill, text };
}

function svgDash(border) {
  if (border === "dashed") return 'stroke-dasharray="7 5"';
  if (border === "dotted") return 'stroke-dasharray="1 5" stroke-linecap="round"';
  return "";
}

function downloadSvg() {
  const blob = new Blob([makeSvg()], { type: "image/svg+xml" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `tui-sketch-${state.cols}x${state.rows}.svg`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 250);
  flashStatus("SVG downloaded");
}

function makeAscii() {
  const grid = Array.from({ length: state.rows }, () => Array.from({ length: state.cols }, () => " "));
  state.elements.forEach((item) => {
    drawAsciiElement(grid, item);
  });
  return grid.map((row) => row.join("").replace(/\s+$/, "")).join("\n");
}

function drawAsciiElement(grid, item) {
  const x1 = clamp(item.x, 0, state.cols - 1);
  const y1 = clamp(item.y, 0, state.rows - 1);
  const x2 = clamp(item.x + item.w - 1, 0, state.cols - 1);
  const y2 = clamp(item.y + item.h - 1, 0, state.rows - 1);

  if (item.type === "line-h") {
    for (let x = x1; x <= x2; x++) grid[y1][x] = "-";
    writeText(grid, x1 + 1, y1, item.label);
    return;
  }
  if (item.type === "line-v") {
    for (let y = y1; y <= y2; y++) grid[y][x1] = "|";
    writeText(grid, x1 + 1, y1, item.label);
    return;
  }
  if (item.type === "text") {
    writeText(grid, x1, y1, item.label);
    return;
  }

  if (item.border === "none") {
    if (item.title !== "none") {
      writeText(grid, x1, titleY(item, y1, y2), item.label);
    }
    return;
  }

  if (item.w >= 2 && item.h >= 2) {
    const chars = asciiBorderChars(item.border);
    for (let x = x1; x <= x2; x++) {
      grid[y1][x] = chars.h;
      grid[y2][x] = chars.h;
    }
    for (let y = y1; y <= y2; y++) {
      grid[y][x1] = chars.v;
      grid[y][x2] = chars.v;
    }
    grid[y1][x1] = chars.c;
    grid[y1][x2] = chars.c;
    grid[y2][x1] = chars.c;
    grid[y2][x2] = chars.c;
  } else {
    for (let y = y1; y <= y2; y++) {
      for (let x = x1; x <= x2; x++) grid[y][x] = item.type === "mark" ? "*" : ".";
    }
  }

  const prefix = item.tone === "remove" ? "x " : item.tone === "question" ? "? " : "";
  if (item.title !== "none") {
    writeText(grid, x1 + 1, titleY(item, y1, y2), `${prefix}${item.label}`);
  }
}

function asciiBorderChars(border) {
  if (border === "double") return { h: "=", v: "!", c: "#" };
  if (border === "dotted") return { h: ".", v: ".", c: "." };
  if (border === "dashed") return { h: "-", v: ":", c: "+" };
  return { h: "-", v: "|", c: "+" };
}

function titleY(item, y1, y2) {
  if (item.title === "inside") return Math.floor((y1 + y2) / 2);
  return y1;
}

function writeText(grid, x, y, text) {
  if (y < 0 || y >= state.rows) return;
  const safe = String(text || "").replace(/[^\x20-\x7E]/g, "?");
  for (let i = 0; i < safe.length && x + i < state.cols; i++) {
    if (x + i >= 0) grid[y][x + i] = safe[i];
  }
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function round(value) {
  return Math.round(value * 100) / 100;
}

async function copyText(text, message) {
  try {
    await navigator.clipboard.writeText(text);
    flashStatus(message);
  } catch {
    els.dataBox.value = text;
    els.dataBox.select();
    flashStatus("Placed in data box");
  }
}

function scheduleSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    localStorage.setItem("tui-sketchpad-state", JSON.stringify(exportState()));
    flashStatus("Saved locally", 700);
  }, 250);
}

function flashStatus(message, duration = 1400) {
  els.docStatus.textContent = message;
  clearTimeout(flashStatus.timer);
  flashStatus.timer = setTimeout(() => {
    els.docStatus.textContent = "Saved locally";
  }, duration);
}

function selectedElement() {
  return state.elements.find((item) => item.id === state.selectedId) || null;
}

function findById(id) {
  return state.elements.find((item) => item.id === id) || null;
}

function clampAllElements() {
  state.elements.forEach(clampElement);
}

function clampElement(item) {
  item.w = clamp(item.w, 1, state.cols);
  item.h = clamp(item.h, 1, state.rows);
  item.x = clamp(item.x, 0, state.cols - item.w);
  item.y = clamp(item.y, 0, state.rows - item.h);
  if (item.type === "line-h" || item.type === "text") item.h = 1;
  if (item.type === "line-v") item.w = 1;
}

function defaultLabel(type) {
  if (type === "panel") return "panel";
  if (type === "mark") return "change";
  if (type === "text") return "label";
  if (type === "line-h") return "separator";
  if (type === "line-v") return "rail";
  return "region";
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

boot();
