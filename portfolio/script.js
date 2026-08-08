// ─────────────────────────────────────────────
// Render content from content.js into the page
// ─────────────────────────────────────────────
(function render() {
  const d = SITE_DATA;

  document.title = d.handle;
  document.getElementById("nav-handle").textContent = d.handle;
  document.getElementById("footer-handle").textContent = d.handle;
  document.getElementById("hero-name").textContent = d.fetch.name;
  document.getElementById("hero-tagline").textContent = d.tagline;
  document.getElementById("about-text").textContent = d.about;

  // fetch card — typed line by line
  const lines = [
    `<span class="k">name</span>      <b>${d.fetch.name}</b>`,
    `<span class="k">role</span>      ${d.fetch.role}`,
    `<span class="k">location</span>  ${d.fetch.location}`,
    `<span class="k">uptime</span>    ${d.fetch.uptime}`,
    `<span class="k">stack</span>     ${d.fetch.stack}`,
    `<span class="k">status</span>    <b style="color:#6ffcb0">● ${d.fetch.status}</b>`,
  ];
  const body = document.getElementById("fetch-lines");
  lines.forEach((html, i) => {
    const line = document.createElement("div");
    line.className = "fetch-line";
    line.style.animationDelay = `${0.15 + i * 0.12}s`;
    line.innerHTML = html;
    body.appendChild(line);
  });

  // stack grid
  const stackGrid = document.getElementById("stack-grid");
  d.stack.forEach((group) => {
    const el = document.createElement("div");
    el.className = "stack-group";
    el.innerHTML = `<h4>${group.group}</h4><div class="stack-badges">${group.items
      .map((i) => `<span class="badge">${i}</span>`)
      .join("")}</div>`;
    stackGrid.appendChild(el);
  });

  // project grid
  const projectGrid = document.getElementById("project-grid");
  d.projects.forEach((p) => {
    const el = document.createElement("div");
    el.className = "project-card";
    el.innerHTML = `
      <h3>${p.title}</h3>
      <p>${p.description}</p>
      <div class="project-tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
      <a class="project-link" href="${p.link}">View →</a>
    `;
    projectGrid.appendChild(el);
  });

  // socials
  const socials = document.getElementById("socials");
  d.socials.forEach((s) => {
    const a = document.createElement("a");
    a.href = s.href;
    a.textContent = s.label;
    socials.appendChild(a);
  });
})();

// ─────────────────────────────────────────────
// Login modal
// ─────────────────────────────────────────────
(function login() {
  const backdrop = document.getElementById("login-backdrop");
  const openBtns = [document.getElementById("login-open"), document.getElementById("login-open-2")];
  const closeBtn = document.getElementById("login-close");
  const form = document.getElementById("login-form");
  const errorEl = document.getElementById("login-error");

  const open = () => {
    backdrop.classList.add("open");
    document.getElementById("login-user").focus();
  };
  const close = () => {
    backdrop.classList.remove("open");
    errorEl.hidden = true;
    form.reset();
  };

  openBtns.forEach((b) => b && b.addEventListener("click", open));
  closeBtn.addEventListener("click", close);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && backdrop.classList.contains("open")) close();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const user = document.getElementById("login-user").value.trim();
    const pass = document.getElementById("login-pass").value;

    // Demo-only check against content.js. See README: replace this
    // with a real auth flow before exposing anything sensitive.
    if (user === SITE_DATA.demoAuth.username && pass === SITE_DATA.demoAuth.password) {
      sessionStorage.setItem("homelab-authed", "1");
      window.location.href = "dashboard.html";
    } else {
      errorEl.hidden = false;
    }
  });
})();
