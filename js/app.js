/* ==========================================================================
   CAIO MOTTA STUDIO — Interactive Portfolio Engines & Motion Choreography
   Zero external runtime dependencies · Vanilla ES6+ · 60fps GPU-conscious
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.PORTFOLIO_DATA;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const state = {
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    xray: false,
    theme: localStorage.getItem('cm_theme') || 'light',
    testimonialIdx: 0
  };

  /* ------------------------------------------------------------------------
     1. TOAST UTILITY (With Optional Undo Action)
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message, actionLabel = null, onAction = null) {
    const toast = $('#toast');
    const msgEl = $('#toast-msg');
    const actBtn = $('#toast-action');
    if (!toast || !msgEl) return;

    msgEl.textContent = message;
    if (actionLabel && typeof onAction === 'function') {
      actBtn.textContent = actionLabel;
      actBtn.style.display = 'inline-block';
      actBtn.onclick = () => {
        onAction();
        toast.classList.remove('is-visible');
      };
    } else {
      actBtn.style.display = 'none';
      actBtn.onclick = null;
    }

    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3600);
  }

  /* ------------------------------------------------------------------------
     2. PRELOADER CURTAIN
     ------------------------------------------------------------------------ */
  function initPreloader() {
    const preloader = $('#preloader');
    const counter = $('#preloader-count');
    if (!preloader) {
      document.body.classList.add('is-ready');
      return;
    }

    if (state.reducedMotion) {
      preloader.classList.add('is-done');
      document.body.classList.add('is-ready');
      return;
    }

    let progress = 0;
    const step = () => {
      progress += Math.floor(Math.random() * 14) + 9;
      if (progress >= 100) {
        progress = 100;
        if (counter) counter.textContent = '100';
        setTimeout(() => {
          preloader.classList.add('is-done');
          document.body.classList.add('is-ready');
        }, 140);
        return;
      }
      if (counter) counter.textContent = String(progress).padStart(3, '0');
      setTimeout(step, 38);
    };
    requestAnimationFrame(step);
  }

  /* ------------------------------------------------------------------------
     3. THEME, X-RAY ANATOMY MODE, REDUCED MOTION & CLOCK
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('cm_theme', theme);
    const metaTheme = $('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#121210' : '#F6F4EF');
    const contrastLabel = $('#hero-contrast-label');
    if (contrastLabel) {
      contrastLabel.textContent = theme === 'dark' ? 'CONTRASTE 16.4:1 · AAA' : 'CONTRASTE 17.2:1 · AAA';
    }
  }

  function applyMotion(reduced) {
    state.reducedMotion = reduced;
    document.documentElement.setAttribute('data-motion', reduced ? 'reduced' : 'full');
    const btn = $('#btn-motion');
    const lbl = $('#motion-label');
    if (btn) btn.setAttribute('aria-pressed', String(reduced));
    if (lbl) lbl.textContent = reduced ? 'Motion: Reduzido' : 'Motion: On';
  }

  function initHeaderControls() {
    applyTheme(state.theme);
    applyMotion(state.reducedMotion);

    $('#btn-theme')?.addEventListener('click', () => {
      const next = state.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      showToast(next === 'dark' ? 'Tema Obsidian (Escuro) ativado' : 'Tema Alabaster (Claro) ativado');
    });

    $('#btn-xray')?.addEventListener('click', (e) => {
      state.xray = !state.xray;
      document.body.classList.toggle('xray-mode', state.xray);
      e.currentTarget.setAttribute('aria-pressed', String(state.xray));
      showToast(state.xray ? 'Modo Raio-X ativado: inspecione grid e heurísticas' : 'Modo Raio-X desativado');
    });

    $('#btn-motion')?.addEventListener('click', () => {
      applyMotion(!state.reducedMotion);
      showToast(state.reducedMotion ? 'Movimento reduzido ativo (WCAG 2.3.3)' : 'Coreografia completa restaurada');
    });

    const menuBtn = $('#btn-menu');
    const mobileNav = $('#mobile-nav');
    menuBtn?.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    $$('#mobile-nav a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('is-open');
        menuBtn?.setAttribute('aria-expanded', 'false');
      });
    });

    // Keyboard shortcuts (demonstrating Heuristic #7)
    window.addEventListener('keydown', (e) => {
      if (e.altKey && e.key.toLowerCase() === 'x') {
        e.preventDefault();
        $('#btn-xray')?.click();
      }
    });

    // Live São Paulo clock
    const clockEl = $('#sp-clock');
    if (clockEl) {
      const fmt = new Intl.DateTimeFormat('pt-BR', {
        timeZone: 'America/Sao_Paulo',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
      const tick = () => { clockEl.textContent = `${fmt.format(new Date())} BRT`; };
      tick();
      setInterval(tick, 1000);
    }
  }

  /* ------------------------------------------------------------------------
     4. SCROLL PROGRESS BAR, ACTIVE NAV & REVEAL OBSERVER
     ------------------------------------------------------------------------ */
  function initScrollChoreography() {
    const progressEl = $('#scroll-progress');
    const processWrap = $('#process-wrap');
    const processLine = $('#process-line-active');
    let lineLen = 1000;

    if (processLine) {
      lineLen = processLine.getTotalLength();
      processLine.style.strokeDasharray = `${lineLen}`;
      processLine.style.strokeDashoffset = `${lineLen}`;
    }

    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      if (progressEl) progressEl.style.transform = `scaleX(${ratio})`;

      if (processWrap && processLine) {
        const rect = processWrap.getBoundingClientRect();
        const vh = window.innerHeight;
        const start = vh * 0.72;
        const total = rect.height + vh * 0.25;
        const prog = Math.min(1, Math.max(0, (start - rect.top) / total));
        processLine.style.strokeDashoffset = `${lineLen * (1 - prog)}`;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Reveal Observer
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    $$('[data-reveal]').forEach((el) => revealObs.observe(el));

    // Active nav link & mobile bottom dock observer
    const navLinks = $$('.nav__link');
    const dockLinks = $$('.mobile-dock__item');
    const sections = navLinks.map((a) => $(a.getAttribute('href'))).filter(Boolean);
    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === id));
            if (dockLinks.some((d) => d.getAttribute('href') === id)) {
              dockLinks.forEach((d) => d.classList.toggle('is-active', d.getAttribute('href') === id));
            }
          }
        });
      },
      { rootMargin: '-32% 0px -55% 0px' }
    );
    sections.forEach((s) => navObs.observe(s));

    // Animated KPI Counters
    const counterObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.dataset.counter || 0);
          const prefix = el.dataset.prefix || '';
          const suffix = el.dataset.suffix || '';
          if (state.reducedMotion) {
            el.textContent = `${prefix}${target}${suffix}`;
            counterObs.unobserve(el);
            return;
          }
          const duration = 1200;
          const startTime = performance.now();
          const animate = (now) => {
            const t = Math.min(1, (now - startTime) / duration);
            const eased = 1 - Math.pow(1 - t, 4);
            el.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
            if (t < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
          counterObs.unobserve(el);
        });
      },
      { threshold: 0.35 }
    );
    $$('[data-counter]').forEach((el) => counterObs.observe(el));
  }

  /* ------------------------------------------------------------------------
     5. CUSTOM MAGNETIC CURSOR & MAGNETIC BUTTONS
     ------------------------------------------------------------------------ */
  function initCursorAndMagnetics() {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    const follower = $('#cursor-follower');
    const labelEl = $('#cursor-label');
    if (!follower) return;

    let mx = -100, my = -100;
    let cx = -100, cy = -100;

    window.addEventListener('pointermove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!follower.classList.contains('is-visible')) follower.classList.add('is-visible');
    });

    document.addEventListener('pointerleave', () => follower.classList.remove('is-visible'));

    function loop() {
      const ease = state.reducedMotion ? 1 : 0.18;
      cx += (mx - cx) * ease;
      cy += (my - cy) * ease;
      follower.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);

    document.addEventListener('pointerover', (e) => {
      const labeled = e.target.closest('[data-cursor]');
      if (labeled) {
        labelEl.textContent = labeled.getAttribute('data-cursor');
        follower.classList.add('has-label');
        follower.classList.remove('is-hover');
        return;
      }
      if (e.target.closest('a, button, input, textarea, [role="button"]')) {
        follower.classList.add('is-hover');
        follower.classList.remove('has-label');
      } else {
        follower.classList.remove('is-hover', 'has-label');
      }
    });

    // Magnetic Buttons
    $$('.magnetic').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        if (state.reducedMotion) return;
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        btn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. HERO KINETIC TOPOGRAPHIC RIBBONS CANVAS (Architectural, Not Particle Mesh)
     ------------------------------------------------------------------------ */
  function initHeroCanvas() {
    const canvas = $('#hero-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    let pointerX = 0.65, pointerY = 0.4;
    let targetX = 0.65, targetY = 0.4;
    let t = 0;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener('resize', resize);

    const hero = $('#topo');
    hero?.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      targetX = (e.clientX - r.left) / Math.max(1, r.width);
      targetY = (e.clientY - r.top) / Math.max(1, r.height);
    });

    function draw() {
      ctx.clearRect(0, 0, w, h);

      pointerX += (targetX - pointerX) * 0.06;
      pointerY += (targetY - pointerY) * 0.06;
      if (!state.reducedMotion) t += 0.009;

      const isDark = state.theme === 'dark';
      const inkStroke = isDark ? 'rgba(242, 239, 232, 0.09)' : 'rgba(20, 20, 19, 0.075)';
      const accentStroke = isDark ? 'rgba(232, 98, 69, 0.26)' : 'rgba(201, 61, 36, 0.20)';

      const lines = 9;
      for (let i = 0; i < lines; i++) {
        ctx.beginPath();
        const baseY = h * (0.2 + i * 0.082);
        const phase = t + i * 0.48;
        ctx.strokeStyle = i === 3 ? accentStroke : inkStroke;
        ctx.lineWidth = i === 3 ? 1.6 : 1;

        for (let x = 0; x <= w + 24; x += 24) {
          const nx = x / Math.max(1, w);
          const dist = Math.hypot(nx - pointerX, baseY / Math.max(1, h) - pointerY);
          const pull = Math.exp(-dist * 4.2) * 58 * (pointerY - 0.5);
          const wave = Math.sin(nx * 4.2 + phase) * 24 + Math.cos(nx * 2.1 - phase * 0.7) * 14;
          const y = baseY + wave + pull;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  /* ------------------------------------------------------------------------
     7. SELECTED WORKS, CATEGORY FILTER & CASE STUDY MODAL + BEFORE/AFTER
     ------------------------------------------------------------------------ */
  function initWorks() {
    const grid = $('#works-grid');
    if (!grid) return;

    grid.innerHTML = DATA.projects
      .map(
        (p) => `
      <article class="work-card" data-category="${p.category}" data-project-id="${p.id}" tabindex="0" role="button" aria-label="Abrir estudo de caso ${p.title}" data-cursor="Ver Estudo">
        <div class="work-card__media" data-xray="Aspect 4:3 · GPU Scale Hover">
          <img class="work-card__img" src="${p.image}" alt="${p.alt}" decoding="async" width="1152" height="864">
          <span class="work-card__badge">${p.number} · ${p.categoryLabel}</span>
        </div>
        <div class="work-card__body">
          <div class="work-card__top">
            <span>${p.client}</span>
            <span>${p.year}</span>
          </div>
          <h3 class="work-card__title">${p.title}</h3>
          <p class="work-card__subtitle">${p.subtitle}</p>
          <p class="work-card__summary">${p.summary}</p>
          <div class="tag-row">
            ${p.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}
          </div>
          <div class="work-card__metrics">
            ${p.metrics
              .map(
                (m) => `
              <div>
                <span class="metric-chip__val">${m.value}</span>
                <span class="metric-chip__label">${m.label}</span>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </article>`
      )
      .join('');

    // Filtering
    $$('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        $$('.filter-btn').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        $$('.work-card', grid).forEach((card) => {
          const match = filter === 'all' || card.dataset.category === filter;
          card.classList.toggle('is-hidden', !match);
        });
      });
    });

    // Open Case Study Modal
    const modal = $('#case-modal');
    const modalContent = $('#modal-content');
    const modalMeta = $('#modal-meta');
    const closeBtn = $('#btn-close-modal');

    function openCase(id) {
      const p = DATA.projects.find((item) => item.id === id);
      if (!p || !modal) return;

      modalMeta.textContent = `ESTUDO ${p.number} · ${p.client.toUpperCase()} · ${p.year}`;
      modalContent.innerHTML = `
        <h2 id="modal-title" style="font-size: var(--text-2xl); letter-spacing:-0.03em; line-height:1.1; margin-bottom:8px;">${p.title}</h2>
        <p style="font-family:var(--font-display); font-style:italic; font-size:var(--text-lg); color:var(--ink-secondary); margin-bottom:20px;">${p.subtitle}</p>
        <img class="modal-hero-img" src="${p.image}" alt="${p.alt}">

        <div class="fitts-stats" style="margin-bottom: 24px;">
          ${p.metrics
            .map(
              (m) => `
            <div class="stat-tile">
              <span class="stat-tile__label">${m.label}</span>
              <span class="stat-tile__value">${m.value}</span>
            </div>`
            )
            .join('')}
        </div>

        <div class="modal-section">
          <h4>01 · O Desafio</h4>
          <p style="color:var(--ink-secondary);">${p.challenge}</p>
        </div>

        <div class="modal-section">
          <h4>02 · Arquitetura &amp; Solução</h4>
          <p style="color:var(--ink-secondary);">${p.solution}</p>
        </div>

        <div class="modal-section">
          <h4>03 · Comparador Visual (Antes × Depois)</h4>
          <p class="mono" style="color:var(--ink-muted); margin-bottom:8px;">Arraste o controle para comparar a densidade estrutural da interface</p>
          <div class="compare-box" id="compare-box" aria-hidden="true">
            <div class="compare-layer compare-layer--before">
              <span class="mono" style="color:var(--accent); font-weight:600;">${p.beforeLabel}</span>
              <div class="wire-chaos">
                <span></span><span></span><span></span><span></span>
                <span></span><span></span><span></span><span></span>
                <span></span><span></span><span></span><span></span>
              </div>
              <span class="mono" style="color:var(--ink-muted); font-size:0.68rem;">Alta carga cognitiva · 12+ estímulos competindo</span>
            </div>
            <div class="compare-layer compare-layer--after" id="compare-after">
              <span class="mono" style="color:var(--sage); font-weight:600;">${p.afterLabel}</span>
              <div class="wire-clean">
                <div class="wire-clean__hero"></div>
                <div>
                  <div class="wire-clean__line" style="width:90%"></div>
                  <div class="wire-clean__line" style="width:65%"></div>
                  <div class="wire-clean__cta"></div>
                </div>
              </div>
              <span class="mono" style="color:var(--sage); font-size:0.68rem;">Hierarquia 8pt · Foco único · Alvo 50px</span>
            </div>
            <div class="compare-divider" id="compare-divider"></div>
          </div>
          <input type="range" class="compare-range" id="compare-range" min="0" max="100" value="50" aria-label="Comparar antes e depois">
          <div class="compare-notes">
            <div class="compare-note-card">
              <span class="mono" style="color:var(--accent); font-weight:600; display:block; margin-bottom:8px;">${p.beforeLabel}</span>
              <ul style="padding-left: 16px; display:grid; gap:6px; font-size:0.86rem; color:var(--ink-secondary);">
                ${p.beforePoints.map((pt) => `<li>${pt}</li>`).join('')}
              </ul>
            </div>
            <div class="compare-note-card">
              <span class="mono" style="color:var(--sage); font-weight:600; display:block; margin-bottom:8px;">${p.afterLabel}</span>
              <ul style="padding-left: 16px; display:grid; gap:6px; font-size:0.86rem; color:var(--ink);">
                ${p.afterPoints.map((pt) => `<li>${pt}</li>`).join('')}
              </ul>
            </div>
          </div>
        </div>

        <div class="modal-section">
          <h4>04 · Heurísticas &amp; Leis Aplicadas</h4>
          <ul style="padding-left: 18px; display:grid; gap:10px; color:var(--ink-secondary); font-size:0.94rem;">
            ${p.heuristics.map((h) => `<li>${h}</li>`).join('')}
          </ul>
        </div>

        <div class="modal-section">
          <h4>05 · Entregáveis</h4>
          <div class="tag-row">
            ${p.deliverables.map((d) => `<span class="tag">${d}</span>`).join('')}
          </div>
        </div>
      `;

      const range = $('#compare-range', modalContent);
      const afterLayer = $('#compare-after', modalContent);
      const divider = $('#compare-divider', modalContent);
      const compareBox = $('#compare-box', modalContent);
      const setSplit = (val) => {
        const clamped = Math.max(0, Math.min(100, val));
        range.value = String(clamped);
        afterLayer.style.clipPath = `inset(0 0 0 ${clamped}%)`;
        divider.style.left = `${clamped}%`;
      };
      range?.addEventListener('input', () => setSplit(Number(range.value)));
      compareBox?.addEventListener('pointermove', (ev) => {
        if (ev.buttons === 1 || ev.pointerType === 'touch') {
          const r = compareBox.getBoundingClientRect();
          setSplit(((ev.clientX - r.left) / r.width) * 100);
        }
      });

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
      closeBtn?.focus();
    }

    function closeCase() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
    }

    grid.addEventListener('click', (e) => {
      const card = e.target.closest('.work-card');
      if (card) openCase(card.dataset.projectId);
    });
    grid.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('.work-card');
        if (card) {
          e.preventDefault();
          openCase(card.dataset.projectId);
        }
      }
    });

    closeBtn?.addEventListener('click', closeCase);
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) closeCase();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) closeCase();
    });
  }

  /* ------------------------------------------------------------------------
     8. INTERACTIVE UX LAWS LAB (5 LIVE EXPERIMENTS)
     ------------------------------------------------------------------------ */
  function initUxLab() {
    // Tab Switching
    const tabs = $$('.lab-tab');
    const panels = $$('.lab-panel');
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const targetId = tab.getAttribute('aria-controls');
        tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
        panels.forEach((p) => p.classList.toggle('is-active', p.id === targetId));
      });
    });

    /* --- LAB 1: FITTS'S LAW --- */
    const arena = $('#fitts-arena');
    const target = $('#fitts-target');
    const sizeSlider = $('#fitts-size');
    const sizeLabel = $('#fitts-size-val');
    const lastEl = $('#fitts-last');
    const idEl = $('#fitts-id');
    const avgEl = $('#fitts-avg');

    let lastClickTime = null;
    let lastPos = null;
    let times = [];

    function updateFittsSize() {
      const w = Number(sizeSlider.value);
      target.style.width = `${w}px`;
      target.style.height = `${w}px`;
      const verdict = w < 34 ? 'Alvo restrito' : w < 48 ? 'Mínimo aceitável' : 'Ergonômico';
      sizeLabel.textContent = `${w}px (${verdict})`;
    }
    sizeSlider?.addEventListener('input', updateFittsSize);

    target?.addEventListener('click', (e) => {
      const now = performance.now();
      const rect = arena.getBoundingClientRect();
      const w = Number(sizeSlider.value);
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;

      if (lastClickTime && lastPos) {
        const dt = Math.round(now - lastClickTime);
        const dist = Math.hypot(cx - lastPos.x, cy - lastPos.y);
        const id = Math.log2(dist / w + 1);
        times.push(dt);
        if (times.length > 8) times.shift();
        const avg = Math.round(times.reduce((a, b) => a + b, 0) / times.length);
        lastEl.textContent = `${dt} ms`;
        idEl.textContent = `${id.toFixed(2)} bits`;
        avgEl.textContent = `${avg} ms`;
      } else {
        lastEl.textContent = 'Iniciado!';
      }

      lastClickTime = now;
      lastPos = { x: cx, y: cy };

      const pad = Math.max(46, w / 2 + 12);
      const nx = pad + Math.random() * Math.max(40, rect.width - pad * 2);
      const ny = pad + Math.random() * Math.max(40, rect.height - pad * 2);
      target.style.left = `${nx}px`;
      target.style.top = `${ny}px`;
    });

    /* --- LAB 2: HICK-HYMAN LAW --- */
    const hickGroups = [
      { title: 'Exportação', items: ['Exportar SVG', 'Exportar PNG 2x', 'Baixar Tokens', 'Gerar PDF'] },
      { title: 'Tipografia', items: ['Escala Modular', 'Ajustar Tracking', 'Alinhamento Óptico', 'Fonte Variável'] },
      { title: 'Acessibilidade', items: ['Contraste AAA', 'Ordem de Foco', 'Texto Alternativo', 'Motion Reduzido'] },
      { title: 'Prototipagem', items: ['Curva Spring', 'Estado Hover', 'Fluxo Mobile', 'Compartilhar Link'] }
    ];
    const allHickItems = hickGroups.flatMap((g) => g.items);
    const hickArena = $('#hick-arena');
    const hickTargetWord = $('#hick-target-word');
    const hickTimerEl = $('#hick-timer');
    const bestChaosEl = $('#hick-best-chaos');
    const bestChunkedEl = $('#hick-best-chunked');
    const gainEl = $('#hick-gain');

    let hickMode = 'chaos';
    let hickTarget = '';
    let hickStart = 0;
    let hickInterval = null;
    let bestChaos = null;
    let bestChunked = null;

    function updateHickGain() {
      if (bestChaos && bestChunked) {
        const diff = Math.round(((bestChaos - bestChunked) / bestChaos) * 100);
        gainEl.textContent = diff > 0 ? `-${diff}% tempo` : `${Math.abs(diff)}%`;
      }
    }

    function startHickRound(mode) {
      hickMode = mode;
      hickTarget = allHickItems[Math.floor(Math.random() * allHickItems.length)];
      hickTargetWord.textContent = hickTarget;
      hickStart = performance.now();

      clearInterval(hickInterval);
      hickInterval = setInterval(() => {
        const sec = ((performance.now() - hickStart) / 1000).toFixed(2);
        hickTimerEl.textContent = `${sec}s`;
      }, 40);

      if (mode === 'chaos') {
        hickArena.className = 'hick-grid hick-grid--chaos';
        const shuffled = [...allHickItems].sort(() => Math.random() - 0.5);
        hickArena.innerHTML = shuffled
          .map((item) => `<button type="button" class="hick-item" data-val="${item}">${item}</button>`)
          .join('');
      } else {
        hickArena.className = 'hick-grid hick-grid--chunked';
        hickArena.innerHTML = hickGroups
          .map(
            (g) => `
          <div class="hick-group">
            <span class="hick-group__title">${g.title}</span>
            <div class="hick-group__items">
              ${g.items.map((item) => `<button type="button" class="hick-item" data-val="${item}">${item}</button>`).join('')}
            </div>
          </div>`
          )
          .join('');
      }
    }

    hickArena?.addEventListener('click', (e) => {
      const btn = e.target.closest('.hick-item');
      if (!btn) return;
      if (btn.dataset.val === hickTarget) {
        clearInterval(hickInterval);
        const elapsed = (performance.now() - hickStart) / 1000;
        btn.classList.add('is-hit');
        hickTimerEl.textContent = `${elapsed.toFixed(2)}s ✓`;
        if (hickMode === 'chaos') {
          bestChaos = bestChaos ? Math.min(bestChaos, elapsed) : elapsed;
          bestChaosEl.textContent = `${bestChaos.toFixed(2)}s`;
        } else {
          bestChunked = bestChunked ? Math.min(bestChunked, elapsed) : elapsed;
          bestChunkedEl.textContent = `${bestChunked.toFixed(2)}s`;
        }
        updateHickGain();
        setTimeout(() => startHickRound(hickMode), 700);
      } else {
        btn.classList.add('is-miss');
        setTimeout(() => btn.classList.remove('is-miss'), 320);
      }
    });

    $('#hick-mode-chaos')?.addEventListener('click', () => startHickRound('chaos'));
    $('#hick-mode-chunked')?.addEventListener('click', () => startHickRound('chunked'));
    startHickRound('chaos');

    /* --- LAB 3: GESTALT IN MOTION --- */
    const gestaltCanvas = $('#gestalt-canvas');
    const gestaltCaption = $('#gestalt-caption');
    const nodes = [];
    if (gestaltCanvas) {
      for (let i = 0; i < 16; i++) {
        const node = document.createElement('div');
        node.className = 'gestalt-node';
        gestaltCanvas.appendChild(node);
        nodes.push(node);
      }
    }

    const gestaltConfigs = {
      proximity: {
        caption: '<strong>Proximidade:</strong> elementos próximos são percebidos automaticamente como grupos relacionados — dispensando caixas e divisórias excessivas.',
        apply: (list) => {
          gestaltCanvas.classList.remove('is-figure-ground');
          list.forEach((n, i) => {
            const col = i % 4;
            const row = Math.floor(i / 4);
            const gx = col < 2 ? 26 + col * 10 : 64 + (col - 2) * 10;
            const gy = row < 2 ? 30 + row * 16 : 62 + (row - 2) * 16;
            Object.assign(n.style, {
              left: `${gx}%`, top: `${gy}%`, width: '22px', height: '22px',
              borderRadius: '50%', background: 'var(--ink)', opacity: '1'
            });
          });
        }
      },
      similarity: {
        caption: '<strong>Similaridade:</strong> elementos com a mesma cor ou forma são interpretados como tendo função equivalente, mesmo distantes.',
        apply: (list) => {
          gestaltCanvas.classList.remove('is-figure-ground');
          list.forEach((n, i) => {
            const col = i % 4;
            const row = Math.floor(i / 4);
            const accent = (col + row) % 2 === 0;
            Object.assign(n.style, {
              left: `${23 + col * 18}%`, top: `${22 + row * 19}%`,
              width: accent ? '24px' : '20px', height: accent ? '24px' : '20px',
              borderRadius: accent ? '4px' : '50%',
              background: accent ? 'var(--accent)' : 'var(--ink)', opacity: '1'
            });
          });
        }
      },
      continuity: {
        caption: '<strong>Continuidade:</strong> o olhar segue trajetórias suaves e contínuas com menor esforço cognitivo, guiando a leitura pela interface.',
        apply: (list) => {
          gestaltCanvas.classList.remove('is-figure-ground');
          list.forEach((n, i) => {
            const t = i / 15;
            const x = 10 + t * 80;
            const y = 50 + Math.sin(t * Math.PI * 2) * 30;
            Object.assign(n.style, {
              left: `${x}%`, top: `${y}%`, width: '18px', height: '18px',
              borderRadius: '50%', background: i % 3 === 0 ? 'var(--accent)' : 'var(--ink)', opacity: '1'
            });
          });
        }
      },
      closure: {
        caption: '<strong>Fechamento:</strong> mesmo com lacunas abertas, o cérebro completa a forma geométrica de um círculo perfeito — base do minimalismo icônico.',
        apply: (list) => {
          gestaltCanvas.classList.remove('is-figure-ground');
          list.forEach((n, i) => {
            const angle = (i / 16) * Math.PI * 2;
            const x = 50 + Math.cos(angle) * 26;
            const y = 50 + Math.sin(angle) * 34;
            Object.assign(n.style, {
              left: `${x}%`, top: `${y}%`, width: '16px', height: '16px',
              borderRadius: '3px', background: 'var(--ink)', opacity: i % 4 === 0 ? '0.18' : '1'
            });
          });
        }
      },
      figure: {
        caption: '<strong>Figura-Fundo:</strong> contraste elevado e espaço negativo isolam imediatamente o elemento focal primário do plano de fundo.',
        apply: (list) => {
          gestaltCanvas.classList.add('is-figure-ground');
          list.forEach((n, i) => {
            if (i === 0) {
              Object.assign(n.style, {
                left: '50%', top: '50%', width: '88px', height: '88px',
                borderRadius: '50%', background: 'var(--accent)', opacity: '1'
              });
            } else {
              const angle = ((i - 1) / 15) * Math.PI * 2;
              Object.assign(n.style, {
                left: `${50 + Math.cos(angle) * 38}%`,
                top: `${50 + Math.sin(angle) * 38}%`,
                width: '10px', height: '10px',
                borderRadius: '50%', background: 'var(--bg)', opacity: '0.28'
              });
            }
          });
        }
      }
    };

    $$('[data-gestalt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.gestalt;
        $$('[data-gestalt]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        gestaltConfigs[key]?.apply(nodes);
        gestaltCaption.innerHTML = gestaltConfigs[key]?.caption || '';
      });
    });
    gestaltConfigs.proximity.apply(nodes);

    /* --- LAB 4: MOTION & SPRING PHYSICS --- */
    const curves = {
      linear: {
        css: 'linear',
        path: 'M20,110 L160,20',
        code: 'linear · 700ms',
        desc: '<strong>Linear:</strong> velocidade constante sem aceleração nem desaceleração. Útil apenas para rotações contínuas ou barras de progresso mecânicas.'
      },
      expo: {
        css: 'cubic-bezier(0.16, 1, 0.3, 1)',
        path: 'M20,110 C42,20 62,20 160,20',
        code: 'cubic-bezier(0.16, 1, 0.3, 1)',
        desc: '<strong>Expo Out:</strong> arranca com alta energia e desacelera suavemente até repousar — ideal para entradas de modais, drawers e resposta a cliques.'
      },
      spring: {
        css: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        path: 'M20,110 C68,-25 110,12 160,20',
        code: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        desc: '<strong>Spring (Overshoot):</strong> ultrapassa sutilmente o destino e retorna com elasticidade orgânica — excelente para switches, cartões e feedback tátil.'
      },
      anticipate: {
        css: 'cubic-bezier(0.68, -0.55, 0.27, 1.55)',
        path: 'M20,110 C85,155 75,-20 160,20',
        code: 'cubic-bezier(0.68, -0.55, 0.27, 1.55)',
        desc: '<strong>Antecipação:</strong> recua brevemente antes de avançar, preparando o olhar do usuário para a mudança de estado.'
      }
    };

    let currentCurve = 'expo';
    let puckAtEnd = false;
    const puck = $('#motion-puck');
    const track = $('#motion-track');
    const curvePath = $('#motion-curve-path');
    const curveCode = $('#motion-curve-code');
    const curveDesc = $('#motion-curve-desc');

    function triggerMotion() {
      if (!puck || !track) return;
      const dist = Math.max(120, track.clientWidth - 98);
      puckAtEnd = !puckAtEnd;
      puck.style.transition = `transform 760ms ${curves[currentCurve].css}`;
      puck.style.transform = puckAtEnd ? `translateX(${dist}px) rotate(8deg)` : 'translateX(0px) rotate(0deg)';
    }

    $$('[data-curve]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentCurve = btn.dataset.curve;
        $$('[data-curve]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        curvePath.setAttribute('d', curves[currentCurve].path);
        curveCode.textContent = curves[currentCurve].code;
        curveDesc.innerHTML = curves[currentCurve].desc;
        triggerMotion();
      });
    });
    $('#btn-trigger-motion')?.addEventListener('click', triggerMotion);

    /* --- LAB 5: WCAG CONTRAST & MODULAR SCALE --- */
    function luminance(hex) {
      const rgb = hex.replace('#', '').match(/.{2}/g).map((x) => {
        const v = parseInt(x, 16) / 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
    }

    function contrastRatio(hex1, hex2) {
      const l1 = luminance(hex1);
      const l2 = luminance(hex2);
      return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    }

    const wcagPreview = $('#wcag-preview');
    const ratioBadge = $('#wcag-ratio-badge');
    const aaBadge = $('#wcag-aa');
    const aaaBadge = $('#wcag-aaa');
    const scaleSlider = $('#type-ratio');
    const scaleVal = $('#type-ratio-val');
    const sampleH = $('#wcag-sample-h');

    function updateWcag(bg, fg) {
      const ratio = contrastRatio(bg, fg);
      wcagPreview.style.backgroundColor = bg;
      wcagPreview.style.color = fg;
      ratioBadge.textContent = `${ratio.toFixed(1)}:1`;

      const passAA = ratio >= 4.5;
      const passAAA = ratio >= 7.0;
      ratioBadge.className = `badge-grade ${passAA ? 'badge-grade--pass' : 'badge-grade--fail'}`;
      aaBadge.textContent = passAA ? 'AA Normal ✓' : 'AA Falhou ✕';
      aaBadge.className = `badge-grade ${passAA ? 'badge-grade--pass' : 'badge-grade--fail'}`;
      aaaBadge.textContent = passAAA ? 'AAA Normal ✓' : 'AAA Falhou ✕';
      aaaBadge.className = `badge-grade ${passAAA ? 'badge-grade--pass' : 'badge-grade--fail'}`;
    }

    $$('#wcag-swatches .swatch-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('#wcag-swatches .swatch-pill').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        updateWcag(btn.dataset.bg, btn.dataset.fg);
      });
    });

    scaleSlider?.addEventListener('input', () => {
      const r = Number(scaleSlider.value);
      let name = 'Custom';
      if (r < 1.18) name = 'Segunda Menor (Compacto)';
      else if (r < 1.24) name = 'Segunda Maior (Interface)';
      else if (r < 1.31) name = 'Terça Maior (Equilibrado)';
      else if (r < 1.4) name = 'Quarta Perfeita (Editorial)';
      else if (r < 1.55) name = 'Quinta Perfeita (Expressivo)';
      else name = 'Proporção Áurea (Dramático)';
      scaleVal.textContent = `${r.toFixed(3)} · ${name}`;
      sampleH.style.fontSize = `${(1 * r * r * r).toFixed(2)}rem`;
    });
  }

  /* ------------------------------------------------------------------------
     9. THE 10 HEURISTICS OF NIELSEN — WITH LIVE INLINE MICRO-DEMOS
     ------------------------------------------------------------------------ */
  function renderHeuristicDemo(h) {
    switch (h.demoType) {
      case 'status':
        return `
          <span class="heuristic-demo-box__label">Micro-demo · Feedback de status</span>
          <div class="mini-progress"><div class="mini-progress__bar" id="h1-bar"></div></div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <span class="mini-feedback" id="h1-status">Pronto para exportar tokens</span>
            <button type="button" class="ctrl-btn" id="h1-btn">Exportar</button>
          </div>`;
      case 'language':
        return `
          <span class="heuristic-demo-box__label">Micro-demo · Jargão vs. Linguagem Humana</span>
          <div class="mini-feedback" id="h2-msg" style="padding:10px; background:var(--surface); border-radius:8px; border:1px solid var(--ink-hairline);">
            ERR_409: Conflito de hash na mutação do registro.
          </div>
          <button type="button" class="ctrl-btn" id="h2-btn">Traduzir para linguagem humana ↻</button>`;
      case 'undo':
        return `
          <span class="heuristic-demo-box__label">Micro-demo · Saída de emergência (Undo)</span>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:10px; background:var(--surface); border-radius:8px; border:1px solid var(--ink-hairline);">
            <span id="h3-item" style="font-size:0.86rem;">Protótipo_Home_v4.fig</span>
            <button type="button" class="ctrl-btn" id="h3-btn">Arquivar</button>
          </div>`;
      case 'consistency':
        return `
          <span class="heuristic-demo-box__label">Micro-demo · Padrão de ação consistente</span>
          <div style="display:flex; gap:8px; flex-wrap:wrap;" id="h4-wrap">
            <button type="button" class="btn btn--primary" style="min-height:38px; padding:0 14px;">Salvar</button>
            <button type="button" class="btn btn--secondary" style="min-height:38px; padding:0 14px;">Cancelar</button>
          </div>
          <span class="mini-feedback">Hierarquia constante: Primário sólido + Secundário neutro em todas as telas.</span>`;
      case 'prevention':
        return `
          <span class="heuristic-demo-box__label">Micro-demo · Prevenção ativa de deslizes</span>
          <input type="text" class="mini-input" id="h5-input" placeholder="Digite um percentual (0 a 100)" inputmode="numeric">
          <span class="mini-feedback" id="h5-msg">Aceita apenas inteiros de 0 a 100 — bloqueia caracteres inválidos antes do envio.</span>`;
      case 'recognition':
        return `
          <span class="heuristic-demo-box__label">Micro-demo · Sugestões visíveis (Reconhecimento)</span>
          <div class="tag-row" id="h6-chips">
            <button type="button" class="ctrl-btn" data-h6="Auditoria WCAG">Auditoria WCAG</button>
            <button type="button" class="ctrl-btn" data-h6="Tokens 8pt">Tokens 8pt</button>
            <button type="button" class="ctrl-btn" data-h6="Fluxo PIX">Fluxo PIX</button>
          </div>
          <span class="mini-feedback" id="h6-out">Clique em um termo recente sem precisar lembrar o código exato.</span>`;
      case 'shortcuts':
        return `
          <span class="heuristic-demo-box__label">Micro-demo · Acelerador de produtividade</span>
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <span class="mini-feedback">Pressione <kbd style="padding:2px 6px; border:1px solid var(--ink-faint); border-radius:4px;">Alt</kbd> + <kbd style="padding:2px 6px; border:1px solid var(--ink-faint); border-radius:4px;">X</kbd> nesta página</span>
            <button type="button" class="ctrl-btn" id="h7-btn">Testar Raio-X</button>
          </div>`;
      case 'minimalism':
        return `
          <span class="heuristic-demo-box__label">Micro-demo · Sinal vs. Ruído</span>
          <div id="h8-card" style="padding:12px; background:var(--surface); border-radius:8px; border:2px dashed var(--accent);">
            <strong style="display:block;">Plano Studio</strong>
            <span id="h8-noise" style="display:block; font-size:0.75rem; color:var(--accent);">🔥 OFERTA LIMITADA · 14 PESSOAS VENDO · USE CUPOM · *TERMOS</span>
            <span style="font-size:0.82rem; color:var(--ink-muted);">R$ 4.800/mês · Design + Motion + Handoff</span>
          </div>
          <button type="button" class="ctrl-btn" id="h8-btn">Remover ruído visual</button>`;
      case 'recovery':
        return `
          <span class="heuristic-demo-box__label">Micro-demo · Diagnóstico construtivo</span>
          <input type="text" class="mini-input" id="h9-input" placeholder="Digite 'email-errado' para testar diagnóstico">
          <span class="mini-feedback" id="h9-msg">Mensagens claras explicam o quê falhou e como corrigir em 1 segundo.</span>`;
      default:
        return `
          <span class="heuristic-demo-box__label">Micro-demo · Ajuda contextual sob demanda</span>
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <span style="font-size:0.86rem;">Cumulative Layout Shift (CLS)</span>
            <button type="button" class="ctrl-btn" id="h10-btn">? Explicar</button>
          </div>
          <span class="mini-feedback" id="h10-tip" style="display:none;">Mede saltos inesperados de elementos na tela enquanto a página carrega. Ideal: menor que 0.1.</span>`;
    }
  }

  function initHeuristics() {
    const list = $('#heuristics-list');
    if (!list) return;

    list.innerHTML = DATA.heuristics
      .map(
        (h, idx) => `
      <article class="heuristic-row ${idx === 0 ? 'is-open' : ''}">
        <button type="button" class="heuristic-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}">
          <span class="heuristic-num">${h.num}</span>
          <span class="heuristic-title-wrap">
            <span class="heuristic-title">${h.title}</span>
            <span class="heuristic-en">${h.en}</span>
          </span>
          <span class="heuristic-plus" aria-hidden="true">+</span>
        </button>
        <div class="heuristic-body">
          <div class="heuristic-body__inner">
            <div class="heuristic-content">
              <div class="heuristic-text">
                <p>${h.summary}</p>
                <p><strong>Na prática:</strong> ${h.application}</p>
              </div>
              <div class="heuristic-demo-box">
                ${renderHeuristicDemo(h)}
              </div>
            </div>
          </div>
        </div>
      </article>`
      )
      .join('');

    // Accordion toggle
    $$('.heuristic-trigger', list).forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const row = trigger.closest('.heuristic-row');
        const isOpen = row.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', String(isOpen));
      });
    });

    // Wire up the 10 live inline micro-demos
    $('#h1-btn')?.addEventListener('click', () => {
      const bar = $('#h1-bar');
      const status = $('#h1-status');
      let p = 0;
      status.textContent = 'Compilando tokens… 0%';
      bar.style.width = '0%';
      const iv = setInterval(() => {
        p += 25;
        bar.style.width = `${p}%`;
        if (p >= 100) {
          clearInterval(iv);
          status.textContent = 'Tokens exportados com sucesso ✓';
        } else {
          status.textContent = `Compilando tokens… ${p}%`;
        }
      }, 220);
    });

    let h2Human = false;
    $('#h2-btn')?.addEventListener('click', () => {
      h2Human = !h2Human;
      $('#h2-msg').textContent = h2Human
        ? 'Outro membro editou este arquivo há 1 min. Deseja revisar as mudanças antes de salvar?'
        : 'ERR_409: Conflito de hash na mutação do registro.';
    });

    $('#h3-btn')?.addEventListener('click', () => {
      const item = $('#h3-item');
      item.style.opacity = '0.35';
      item.style.textDecoration = 'line-through';
      showToast('Arquivo movido para lixeira', 'Desfazer', () => {
        item.style.opacity = '1';
        item.style.textDecoration = 'none';
      });
    });

    $('#h5-input')?.addEventListener('input', (e) => {
      const raw = e.target.value;
      const clean = raw.replace(/\D/g, '');
      const num = clean === '' ? '' : Math.min(100, Number(clean));
      e.target.value = String(num);
      $('#h5-msg').textContent = raw !== String(num)
        ? 'Entrada ajustada automaticamente para manter valor entre 0 e 100.'
        : 'Valor válido prevenindo erro no envio ✓';
    });

    $$('[data-h6]').forEach((b) => {
      b.addEventListener('click', () => {
        $('#h6-out').textContent = `Selecionado por reconhecimento imediato: "${b.dataset.h6}" ✓`;
      });
    });

    $('#h7-btn')?.addEventListener('click', () => $('#btn-xray')?.click());

    let h8Clean = false;
    $('#h8-btn')?.addEventListener('click', (e) => {
      h8Clean = !h8Clean;
      $('#h8-noise').style.display = h8Clean ? 'none' : 'block';
      $('#h8-card').style.border = h8Clean ? '1px solid var(--ink-hairline)' : '2px dashed var(--accent)';
      e.currentTarget.textContent = h8Clean ? 'Restaurar ruído' : 'Remover ruído visual';
    });

    $('#h9-input')?.addEventListener('input', (e) => {
      const v = e.target.value.trim();
      const out = $('#h9-msg');
      if (!v) {
        out.textContent = 'Digite um e-mail para ver a mensagem diagnóstica.';
      } else if (!v.includes('@')) {
        out.textContent = `Falta "@" em "${v}" — tente algo como nome@estudio.com`;
      } else {
        out.textContent = 'Formato reconhecido com clareza ✓';
      }
    });

    $('#h10-btn')?.addEventListener('click', () => {
      const tip = $('#h10-tip');
      tip.style.display = tip.style.display === 'none' ? 'block' : 'none';
    });
  }

  /* ------------------------------------------------------------------------
     10. MICROINTERACTIONS GALLERY (6 TACTILE WIDGETS)
     ------------------------------------------------------------------------ */
  function initMicrointeractions() {
    // 1. Tactile Spring Switch
    $('#demo-switch')?.addEventListener('click', (e) => {
      const btn = e.currentTarget;
      const next = btn.getAttribute('aria-checked') !== 'true';
      btn.setAttribute('aria-checked', String(next));
      showToast(next ? 'Estado ativo com curva spring' : 'Estado desligado');
    });

    // 2. Morphing Action Button
    let morphBusy = false;
    $('#demo-morph-btn')?.addEventListener('click', (e) => {
      if (morphBusy) return;
      morphBusy = true;
      const btn = e.currentTarget;
      btn.classList.add('is-loading');
      btn.innerHTML = '<span class="spinner" aria-label="Carregando"></span>';
      setTimeout(() => {
        btn.classList.remove('is-loading');
        btn.classList.add('is-success');
        btn.textContent = '✓ Protótipo Publicado';
        setTimeout(() => {
          btn.classList.remove('is-success');
          btn.textContent = 'Publicar Protótipo';
          morphBusy = false;
        }, 1800);
      }, 950);
    });

    // 3. Smart Skeleton Shimmer
    const skel = $('#demo-skeleton');
    const toggleSkel = () => skel?.classList.toggle('is-loaded');
    skel?.addEventListener('click', toggleSkel);
    skel?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleSkel();
      }
    });

    // 4. Pointer-Drag Swipe to Archive
    const swipeCard = $('#demo-swipe-card');
    if (swipeCard) {
      let dragging = false, startX = 0, dx = 0;

      swipeCard.addEventListener('pointerdown', (e) => {
        dragging = true;
        startX = e.clientX;
        dx = 0;
        swipeCard.classList.add('is-dragging');
        swipeCard.setPointerCapture(e.pointerId);
      });

      swipeCard.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const raw = e.clientX - startX;
        dx = raw < 0 ? raw * 0.18 : Math.min(raw, 180);
        swipeCard.style.transform = `translateX(${dx}px)`;
      });

      const endSwipe = () => {
        if (!dragging) return;
        dragging = false;
        swipeCard.classList.remove('is-dragging');
        if (dx > 85) {
          swipeCard.style.transform = 'translateX(115%)';
          showToast('Item arquivado via gesto', 'Desfazer', () => {
            swipeCard.style.transform = 'translateX(0)';
          });
          setTimeout(() => {
            swipeCard.style.transform = 'translateX(0)';
          }, 2600);
        } else {
          swipeCard.style.transform = 'translateX(0)';
        }
      };

      swipeCard.addEventListener('pointerup', endSwipe);
      swipeCard.addEventListener('pointercancel', endSwipe);
    }

    // 5. Light-Tracking Specular Card
    const spec = $('#demo-specular');
    spec?.addEventListener('pointermove', (e) => {
      const r = spec.getBoundingClientRect();
      spec.style.setProperty('--mx', `${e.clientX - r.left}px`);
      spec.style.setProperty('--my', `${e.clientY - r.top}px`);
    });

    // 6. FLIP Segmented Control
    const segBtns = $$('#demo-flip-segment .flip-segment__btn');
    const segPill = $('#demo-flip-pill');
    segBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        segBtns.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
        segPill.style.transform = `translateX(${idx * 100}%)`;
      });
    });
  }

  /* ------------------------------------------------------------------------
     11. LIVING DESIGN SYSTEM TOKENS, AWARDS & TESTIMONIALS
     ------------------------------------------------------------------------ */
  function initTokensAndSocialProof() {
    const swatchesEl = $('#token-swatches');
    if (swatchesEl) {
      swatchesEl.innerHTML = DATA.colorTokens
        .map(
          (c) => `
        <button type="button" class="token-swatch" data-hex="${c.hex}" title="Copiar ${c.hex}">
          <div class="token-swatch__color" style="background:${c.hex};"></div>
          <div class="token-swatch__meta">
            <span class="token-swatch__name">${c.name}</span>
            <span class="token-swatch__code">${c.hex} · ${c.token}</span>
            <span class="token-swatch__code">${c.role}</span>
          </div>
        </button>`
        )
        .join('');

      swatchesEl.addEventListener('click', (e) => {
        const sw = e.target.closest('.token-swatch');
        if (!sw) return;
        navigator.clipboard?.writeText(sw.dataset.hex).catch(() => {});
        showToast(`Token ${sw.dataset.hex} copiado!`);
      });
    }

    const awardsEl = $('#awards-list');
    if (awardsEl) {
      awardsEl.innerHTML = DATA.awards
        .map(
          (a) => `
        <div class="award-row">
          <span class="mono" style="color:var(--accent);">${a.year}</span>
          <strong>${a.org}</strong>
          <span style="color:var(--ink-secondary); font-size:0.9rem;">${a.title} — <em>${a.project}</em></span>
        </div>`
        )
        .join('');
    }

    // Testimonials Carousel
    const qProject = $('#testimonial-project');
    const qText = $('#testimonial-quote');
    const qAuthor = $('#testimonial-author');
    const qRole = $('#testimonial-role');

    function renderQuote(idx) {
      const list = DATA.testimonials;
      state.testimonialIdx = (idx + list.length) % list.length;
      const item = list[state.testimonialIdx];
      qText.style.opacity = '0';
      setTimeout(() => {
        qProject.textContent = item.project.toUpperCase();
        qText.textContent = `“${item.quote}”`;
        qAuthor.textContent = item.author;
        qRole.textContent = item.role;
        qText.style.opacity = '1';
      }, state.reducedMotion ? 0 : 160);
    }

    $('#btn-prev-quote')?.addEventListener('click', () => renderQuote(state.testimonialIdx - 1));
    $('#btn-next-quote')?.addEventListener('click', () => renderQuote(state.testimonialIdx + 1));
    renderQuote(0);
  }

  /* ------------------------------------------------------------------------
     12. CONTACT BRIEF FORM (NIELSEN #5 & #9) + FOOTER CONTROLS
     ------------------------------------------------------------------------ */
  function initContactAndFooter() {
    const nameInput = $('#input-name');
    const emailInput = $('#input-email');
    const briefInput = $('#input-brief');
    const budgetInput = $('#input-budget');
    const msgName = $('#msg-name');
    const msgEmail = $('#msg-email');
    const briefCount = $('#brief-count');
    const budgetVal = $('#budget-val');
    const form = $('#contact-form');
    const successBox = $('#form-success');

    const budgets = {
      1: 'R$ 15.000 — R$ 30.000',
      2: 'R$ 35.000 — R$ 55.000',
      3: 'R$ 60.000 — R$ 95.000',
      4: 'R$ 100.000+ (Produto Completo)'
    };

    budgetInput?.addEventListener('input', () => {
      budgetVal.textContent = budgets[budgetInput.value];
    });

    briefInput?.addEventListener('input', () => {
      briefCount.textContent = `${briefInput.value.length} / 280`;
    });

    $$('#scope-pills .scope-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        const pressed = pill.getAttribute('aria-pressed') === 'true';
        pill.setAttribute('aria-pressed', String(!pressed));
      });
    });

    function validateName() {
      const ok = nameInput.value.trim().length >= 2;
      nameInput.classList.toggle('is-valid', ok);
      nameInput.classList.toggle('is-invalid', !ok && nameInput.value.length > 0);
      msgName.className = `field__msg ${ok ? 'is-ok' : 'is-error'}`;
      msgName.textContent = ok ? 'Perfeito ✓' : 'Informe ao menos seu primeiro nome.';
      return ok;
    }

    function validateEmail() {
      const val = emailInput.value.trim();
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      emailInput.classList.toggle('is-valid', ok);
      emailInput.classList.toggle('is-invalid', !ok && val.length > 0);
      msgEmail.className = `field__msg ${ok ? 'is-ok' : 'is-error'}`;
      if (ok) msgEmail.textContent = 'E-mail válido ✓';
      else if (!val.includes('@')) msgEmail.textContent = 'Inclua "@" e o domínio (ex.: nome@empresa.com).';
      else msgEmail.textContent = 'Verifique o domínio após o "@" (ex.: .com ou .com.br).';
      return ok;
    }

    nameInput?.addEventListener('blur', validateName);
    emailInput?.addEventListener('blur', validateEmail);

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const okName = validateName();
      const okEmail = validateEmail();
      if (!okName || !okEmail) {
        showToast('Revise os campos destacados acima.');
        return;
      }
      successBox.classList.add('is-visible');
      showToast('Briefing demonstrativo enviado ✓');
    });

    $('#btn-copy-email')?.addEventListener('click', () => {
      navigator.clipboard?.writeText('ola@caiomotta.design').catch(() => {});
      showToast('ola@caiomotta.design copiado!');
    });

    $('#btn-back-top')?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: state.reducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     BOOTSTRAP
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initHeaderControls();
    initScrollChoreography();
    initCursorAndMagnetics();
    initHeroCanvas();
    initWorks();
    initUxLab();
    initHeuristics();
    initMicrointeractions();
    initTokensAndSocialProof();
    initContactAndFooter();
  });
})();
