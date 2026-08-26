// ─────────────────────────────────────────────────────────────
//  RENDER — pulls everything from content.js (SITE_DATA)
// ─────────────────────────────────────────────────────────────
(function render() {
  const d = SITE_DATA;

  // meta
  document.title = d.handle;
  document.getElementById('nav-handle').textContent = d.handle;
  document.getElementById('footer-handle').textContent = d.handle;
  document.getElementById('about-text').textContent = d.about;

  // ── fastfetch lines ──────────────────────────────────────
  const fetchLines = document.getElementById('fetch-lines');
  const info = [
    ['OS',     'Arch Linux x86_64'],
    ['WM',     'Hyprland (Wayland)'],
    ['Editor', 'Neovim'],
    ['Name',   d.fetch.name],
    ['Role',   d.fetch.role],
    ['Stack',  d.fetch.stack],
    ['Uptime', d.fetch.uptime],
    ['Status', d.fetch.status === 'online' ? '● online' : d.fetch.status],
  ];
  info.forEach(([key, val], i) => {
    const row = document.createElement('div');
    row.className = 'fi';
    row.style.animationDelay = `${0.1 + i * 0.1}s`;
    const isOnline = val.startsWith('●');
    row.innerHTML = `
      <span class="fi-key">${key}</span>
      <span class="fi-sep">~</span>
      <span class="fi-val${isOnline ? ' fi-online' : ''}">${val}</span>
    `;
    fetchLines.appendChild(row);
  });

  // ── stack badge grid ─────────────────────────────────────
  const stackGrid = document.getElementById('stack-grid');
  d.stack.forEach(group => {
    const card = document.createElement('div');
    card.className = 'stack-card fade-in';
    card.innerHTML = `
      <div class="stack-card-group">${group.group}</div>
      <h3>${group.group}</h3>
      <div class="badges">
        ${group.items.map(item => `<span class="badge">${item}</span>`).join('')}
      </div>
    `;
    stackGrid.appendChild(card);
  });

  // ── projects (code-window style) ─────────────────────────
  const projectGrid = document.getElementById('project-grid');
  d.projects.forEach((p, i) => {
    const entry = document.createElement('div');
    entry.className = 'proj-entry fade-in';
    entry.style.animationDelay = `${0.1 + i * 0.15}s`;
    entry.innerHTML = `
      <div class="proj-line">
        <span class="proj-num">${String(i + 1).padStart(2, '0')}</span>
        <span class="proj-title">${p.title}</span>
      </div>
      <p class="proj-desc">${p.description}</p>
      <div class="proj-tags">
        ${p.tags.map(t => `<span class="proj-tag">${t}</span>`).join('')}
      </div>
      <a class="proj-link" href="${p.link}">view project →</a>
    `;
    projectGrid.appendChild(entry);
  });

  // ── socials ───────────────────────────────────────────────
  const socials = document.getElementById('socials');
  d.socials.forEach(s => {
    const a = document.createElement('a');
    a.href = s.href;
    a.textContent = s.label;
    socials.appendChild(a);
  });
})();

// ─────────────────────────────────────────────────────────────
//  TILING WORKSPACE BACKGROUND — HeroBackground.svelte inspired
//  Generates animated tiled window columns on both sides
// ─────────────────────────────────────────────────────────────
(function heroBackground() {
  const heroBg = document.getElementById('hero-bg');
  if (!heroBg) return;

  // Tile colors — matching Hyprland border colors
  const tileColors = [
    'rgba(6,182,212,0.5)',    // cyan
    'rgba(88,225,255,0.45)',  // primary
    'rgba(0,162,248,0.4)',    // secondary
    'rgba(192,132,252,0.4)',  // purple
    'rgba(34,211,238,0.35)',  // teal
    'rgba(14,165,233,0.4)',   // sky
    'rgba(99,102,241,0.4)',   // indigo
    'rgba(6,182,212,0.3)',    // cyan dim
  ];

  const WORKSPACES_PER_COL = 5;
  const COLS_EACH_SIDE = 3;

  function makeWorkspace() {
    const ws = document.createElement('div');
    ws.className = 'hero-workspace';

    // 1-3 tile columns per workspace
    const numTileCols = Math.floor(Math.random() * 2) + 1;
    for (let tc = 0; tc < numTileCols; tc++) {
      const tileCol = document.createElement('div');
      tileCol.className = 'hero-tiles-col';

      // 1-3 tiles per column
      const numTiles = Math.floor(Math.random() * 2) + 1;
      for (let t = 0; t < numTiles; t++) {
        const tile = document.createElement('div');
        tile.className = 'hero-tile';
        const color = tileColors[Math.floor(Math.random() * tileColors.length)];
        tile.style.setProperty('--tile-color', color);
        tileCol.appendChild(tile);
      }
      ws.appendChild(tileCol);
    }
    return ws;
  }

  function makeColumn() {
    const col = document.createElement('div');
    col.className = 'hero-col';

    // Generate enough workspaces to fill 200% height for seamless loop
    const total = WORKSPACES_PER_COL * 2;
    for (let i = 0; i < total; i++) {
      col.appendChild(makeWorkspace());
    }
    return col;
  }

  function makeColumns(side, count) {
    const colsDiv = document.createElement('div');
    colsDiv.className = `hero-bg-columns ${side}`;

    for (let i = 0; i < count; i++) {
      colsDiv.appendChild(makeColumn());
    }
    return colsDiv;
  }

  const inner = document.createElement('div');
  inner.className = 'hero-bg-inner';
  inner.appendChild(makeColumns('left', COLS_EACH_SIDE));
  inner.appendChild(makeColumns('right', COLS_EACH_SIDE));

  // Insert before the top-light div
  const topLight = heroBg.querySelector('.hero-top-light');
  heroBg.insertBefore(inner, topLight);
})();

// ─────────────────────────────────────────────────────────────
//  CARD MOUSE TRACKING — Card.svelte radial gradient border glow
//  Tracks mouse position within each card for spotlight effect
// ─────────────────────────────────────────────────────────────
(function cardMouseTracking() {
  const cards = document.querySelectorAll('[data-card]');

  document.addEventListener('mousemove', (e) => {
    cards.forEach(card => {
      const rect = card.getBoundingClientRect();

      // Border glow: global coordinates relative to card
      const bx = e.clientX - rect.left;
      const by = e.clientY - rect.top;
      card.querySelector('.card-border-glow').style.setProperty('--bx', bx);
      card.querySelector('.card-border-glow').style.setProperty('--by', by);

      // Fill gradient: only update when hovering the card
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.querySelector('.card-gradient').style.setProperty('--x', x);
        card.querySelector('.card-gradient').style.setProperty('--y', y);
      }
    });
  });
})();

// ─────────────────────────────────────────────────────────────
//  SCROLL ANIMATIONS
// ─────────────────────────────────────────────────────────────
(function scrollAnim() {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
})();

// ─────────────────────────────────────────────────────────────
//  LOGIN MODAL
// ─────────────────────────────────────────────────────────────
(function login() {
  const backdrop = document.getElementById('login-backdrop');
  const openBtns = [
    document.getElementById('login-open'),
    document.getElementById('login-open-2'),
  ];
  const closeBtn = document.getElementById('login-close');
  const form     = document.getElementById('login-form');
  const errorEl  = document.getElementById('login-error');

  const open  = () => { backdrop.classList.add('open'); document.getElementById('login-user').focus(); };
  const close = () => { backdrop.classList.remove('open'); errorEl.hidden = true; form.reset(); };

  openBtns.forEach(b => b && b.addEventListener('click', open));
  closeBtn.addEventListener('click', close);
  backdrop.addEventListener('click', e => { if (e.target === backdrop) close(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && backdrop.classList.contains('open')) close();
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const user = document.getElementById('login-user').value.trim();
    const pass = document.getElementById('login-pass').value;
    if (user === SITE_DATA.demoAuth.username && pass === SITE_DATA.demoAuth.password) {
      sessionStorage.setItem('homelab-authed', '1');
      window.location.href = 'dashboard.html';
    } else {
      errorEl.hidden = false;
    }
  });
})();

// ─────────────────────────────────────────────────────────────
//  TERMINAL TYPING EFFECT on hero eyebrow
// ─────────────────────────────────────────────────────────────
(function typingEffect() {
  const monoTags = document.querySelectorAll('.hero-eyebrow .mono-tag');
  monoTags.forEach(el => {
    const text = el.textContent;
    el.textContent = '';
    el.style.borderRight = '2px solid var(--primary)';
    el.style.paddingRight = '2px';

    let i = 0;
    const interval = setInterval(() => {
      el.textContent += text[i];
      i++;
      if (i >= text.length) {
        clearInterval(interval);
        // Blink cursor for 2s then remove
        setTimeout(() => {
          el.style.borderRight = 'none';
          el.style.paddingRight = '0';
        }, 2000);
      }
    }, 55);
  });
})();
