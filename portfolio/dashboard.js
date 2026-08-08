// ─────────────────────────────────────────────
// Auth guard
// This only checks a flag set in this browser's sessionStorage.
// It keeps people from stumbling onto the dashboard by following a
// link — it is NOT real security. See README.md before putting
// anything sensitive behind this page.
// ─────────────────────────────────────────────
if (sessionStorage.getItem("homelab-authed") !== "1") {
  window.location.href = "index.html";
}

document.getElementById("nav-handle").textContent = SITE_DATA.handle;

document.getElementById("logout").addEventListener("click", () => {
  sessionStorage.removeItem("homelab-authed");
  window.location.href = "index.html";
});

// ─────────────────────────────────────────────
// Widget shell
// Widgets are stored as simple {title, note} objects in localStorage
// so the layout survives a refresh. Replace addPlaceholderWidget()
// with real widget components (a Docker container list, a disk
// usage gauge, etc.) as you build them.
// ─────────────────────────────────────────────
const STORAGE_KEY = "homelab-widgets";
const grid = document.getElementById("widget-grid");
const emptyState = document.getElementById("widget-empty");

function loadWidgets() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveWidgets(widgets) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(widgets));
}

function renderWidgets() {
  const widgets = loadWidgets();
  grid.querySelectorAll(".widget-card").forEach((el) => el.remove());
  emptyState.style.display = widgets.length ? "none" : "block";

  widgets.forEach((w, i) => {
    const card = document.createElement("div");
    card.className = "widget-card";
    card.innerHTML = `
      <div>
        <h4>${w.title}</h4>
        <p>${w.note}</p>
      </div>
      <button class="widget-remove" data-index="${i}">remove</button>
    `;
    grid.appendChild(card);
  });

  grid.querySelectorAll(".widget-remove").forEach((btn) => {
    btn.addEventListener("click", () => {
      const widgets = loadWidgets();
      widgets.splice(Number(btn.dataset.index), 1);
      saveWidgets(widgets);
      renderWidgets();
    });
  });
}

document.getElementById("add-widget").addEventListener("click", () => {
  const widgets = loadWidgets();
  widgets.push({
    title: `Placeholder widget ${widgets.length + 1}`,
    note: "Swap this for a real widget component.",
  });
  saveWidgets(widgets);
  renderWidgets();
});

renderWidgets();
