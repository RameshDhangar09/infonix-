/* ============================================================
   HYT-SAFOP KIOSK — APP CONTROLLER
   ============================================================ */

window.KioskApp = (() => {
  let currentScreen = 'home';

  // -------- Ripple effect --------
  function attachRipple() {
    const layer = document.getElementById('ripple-layer');
    document.addEventListener('click', (e) => {
      // Don't ripple on scrollable modals content etc
      const r = document.createElement('span');
      r.className = 'ripple';
      r.style.left = e.clientX + 'px';
      r.style.top = e.clientY + 'px';
      layer.appendChild(r);
      setTimeout(() => r.remove(), 900);
    }, { passive: true });
  }

  // -------- Nav / Router --------
  function navigate(target) {
    if (target === currentScreen) return;
    document.querySelectorAll('.screen').forEach(s => {
      s.classList.toggle('active', s.id === 'screen-' + target);
    });
    document.querySelectorAll('.nav-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.nav === target);
    });
    currentScreen = target;
    // Scroll top for shell screens
    const active = document.getElementById('screen-' + target);
    const shell = active.querySelector('.scroll-shell');
    if (shell) shell.scrollTop = 0;
    // Reveal animation for cards
    if (target !== 'home') queueMicrotask(() => triggerReveal(active));
    // Reset attract on nav
    resetAttractTimer();
  }

  function setupNav() {
    document.querySelectorAll('[data-nav]').forEach(b => {
      b.addEventListener('click', () => navigate(b.dataset.nav));
    });
  }

  // -------- Language --------
  function setupLang() {
    const btn = document.getElementById('lang-current-btn');
    const menu = document.getElementById('lang-menu');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      menu.classList.toggle('open');
    });
    document.addEventListener('click', (e) => {
      if (!menu.contains(e.target) && e.target !== btn) menu.classList.remove('open');
    });
    document.querySelectorAll('.lang-option').forEach(opt => {
      opt.addEventListener('click', () => {
        const lang = opt.dataset.lang;
        window.applyI18n(lang);
        menu.classList.remove('open');
      });
    });
    window.applyI18n(window.getLang());
  }

  // -------- Clock --------
  function startClock() {
    const el = document.getElementById('clock-time');
    const tick = () => {
      const d = new Date();
      const h = String(d.getHours()).padStart(2, '0');
      const m = String(d.getMinutes()).padStart(2, '0');
      el.textContent = `${h}:${m}`;
    };
    tick();
    setInterval(tick, 30000);
  }

  // -------- Region filters --------
  function setupFilters() {
    document.querySelectorAll('[data-region]').forEach(chip => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('[data-region]').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        window.KioskMap.filter(chip.dataset.region);
      });
    });
  }

  // -------- Map controls --------
  function setupMapControls() {
    document.querySelectorAll('[data-map-action]').forEach(b => {
      b.addEventListener('click', () => {
        const a = b.dataset.mapAction;
        if (a === 'zoom-in') window.KioskMap.zoomIn();
        if (a === 'zoom-out') window.KioskMap.zoomOut();
        if (a === 'reset') window.KioskMap.reset();
      });
    });
  }

  // -------- Project modal --------
  function openProject(p) {
    document.getElementById('pm-flag').textContent = p.flag;
    document.getElementById('pm-country').textContent = p.country + ' · ' + p.city;
    document.getElementById('pm-title').textContent = p.name;
    document.getElementById('pm-desc').textContent = p.desc;
    document.getElementById('pm-year').textContent = p.year;
    document.getElementById('pm-scope').textContent = p.scope;
    document.getElementById('pm-voltage').textContent = p.voltage;
    document.getElementById('pm-client').textContent = p.client;
    const tagsEl = document.getElementById('pm-tags');
    tagsEl.innerHTML = p.tags.map(t => `<span class="pm-tag">${t}</span>`).join('');
    document.getElementById('project-modal').classList.add('open');
    window.KioskMap.focusOn(p);
    resetAttractTimer();
  }
  function closeProject() { document.getElementById('project-modal').classList.remove('open'); }
  function setupModal() {
    document.querySelectorAll('[data-modal-close]').forEach(b => b.addEventListener('click', closeProject));
    document.getElementById('project-modal').addEventListener('click', (e) => {
      if (e.target.id === 'project-modal') closeProject();
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeProject(); });
  }

  // -------- QR codes (image-based, no CDN JS lib needed) --------
  function renderQR() {
    const buildURL = (data) => {
      const params = new URLSearchParams({
        size: '600x600',
        data,
        bgcolor: 'FFFFFF',
        color: '05050A',
        margin: '4',
        qzone: '1',
        format: 'png',
        ecc: 'M',
      });
      return `https://api.qrserver.com/v1/create-qr-code/?${params.toString()}`;
    };
    const vcard = [
      'BEGIN:VCARD','VERSION:3.0',
      'N:Sales;HYT-SAFOP',
      'FN:HYT Engineering & SAFOP',
      'ORG:HYT Engineering & SAFOP S.p.A.',
      'TITLE:Global Railway Solutions',
      'TEL;TYPE=WORK,VOICE:+390434555100',
      'EMAIL;TYPE=WORK:info@hyt-safop.com',
      'URL:https://www.hyt-safop.com',
      "ADR;TYPE=WORK:;;Via dell'Industria 12;Pordenone;;33170;Italy",
      'END:VCARD'
    ].join('\n');
    document.querySelectorAll('.qr-canvas').forEach(img => {
      const data = img.dataset.qrVcard ? vcard : img.dataset.qrUrl;
      img.src = buildURL(data);
    });
  }

  // -------- Particle canvas --------
  function startParticles() {
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    let w, h, particles;
    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);
    particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.15,
      vy: -Math.random() * 0.3 - 0.05,
      alpha: Math.random() * 0.4 + 0.1,
      hue: Math.random() > 0.7 ? '255, 94, 0' : '255, 255, 255',
    }));
    (function loop() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10 || p.x > w + 10) p.x = Math.random() * w;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`;
        ctx.shadowBlur = 6;
        ctx.shadowColor = `rgba(${p.hue}, ${p.alpha})`;
        ctx.fill();
      });
      requestAnimationFrame(loop);
    })();
  }

  // -------- Scroll reveal --------
  function triggerReveal(root) {
    const els = root.querySelectorAll('.bento, .product-card, .tl-item, .qr-card, .contact-info, .section-head');
    els.forEach((el, i) => {
      el.classList.remove('reveal', 'in');
      // Force reflow
      void el.offsetWidth;
      el.classList.add('reveal');
      setTimeout(() => el.classList.add('in'), 60 + i * 40);
    });
  }

  // -------- Attract mode --------
  let attractTimer = null;
  const ATTRACT_IDLE = 60_000;
  function resetAttractTimer() {
    clearTimeout(attractTimer);
    document.body.classList.remove('attract-on');
    attractTimer = setTimeout(() => {
      // If not on home, navigate home
      if (currentScreen !== 'home') navigate('home');
      document.body.classList.add('attract-on');
    }, ATTRACT_IDLE);
  }
  function setupAttract() {
    ['click', 'touchstart', 'mousemove', 'keydown'].forEach(evt => {
      document.addEventListener(evt, resetAttractTimer, { passive: true });
    });
    resetAttractTimer();
  }

  // -------- Hero counter --------
  function animateCounters() {
    document.querySelectorAll('.stat-num').forEach(el => {
      const target = parseInt(el.dataset.count, 10);
      if (isNaN(target)) return;
      const suffix = el.textContent.replace(/[0-9]/g, '').replace(target.toString(), '');
      let start = 0;
      const dur = 1400;
      const t0 = performance.now();
      const orig = el.textContent;
      const step = () => {
        const t = Math.min(1, (performance.now() - t0) / dur);
        const val = Math.floor(target * (1 - Math.pow(1 - t, 3)));
        el.textContent = val + (t === 1 ? suffix : '');
        if (t < 1) requestAnimationFrame(step);
        else el.textContent = orig;
      };
      requestAnimationFrame(step);
    });
  }

  // -------- Boot --------
  async function boot() {
    attachRipple();
    setupNav();
    setupLang();
    setupFilters();
    setupMapControls();
    setupModal();
    startClock();
    startParticles();
    setupAttract();

    // Initialise map
    try { await window.KioskMap.init(); } catch (e) { console.error('Map init failed', e); }

    // Render QR codes (already have library loaded)
    try { renderQR(); } catch (e) { console.error('QR render failed', e); }

    // Fade out loader
    setTimeout(() => {
      document.getElementById('app-loader').classList.add('done');
      animateCounters();
    }, 900);
  }

  document.addEventListener('DOMContentLoaded', boot);

  return { openProject, navigate };
})();
