/* =========================================================
   James Goñe — Portafolio interactivo
   Preloader, HUD split-flap, scrollspy, ruta, filtros,
   reloj, copia de correo y mailto.
   ========================================================= */

(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const header = document.getElementById('header');
  const nav = document.getElementById('nav');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = Array.from(document.querySelectorAll('.nav__link'));
  const journeyNodes = Array.from(document.querySelectorAll('.journey__nodes a'));
  const routeFill = document.getElementById('routeFill');
  const routeHere = document.getElementById('routeHere');
  const journeyCount = document.getElementById('journeyCount');
  const hud = document.getElementById('hud');
  const hudIndex = document.getElementById('hudIndex');
  const hudStation = document.getElementById('hudStation');
  const hudCode = document.getElementById('hudCode');
  const hudSpecs = document.getElementById('hudSpecs');

  const stationEls = ['inicio', 'habilidades', 'proyectos', 'arquitectura', 'contacto']
    .map(id => document.getElementById(id))
    .filter(Boolean);

  const projectsToggle = document.getElementById('projectsToggle');
  const projectsMenu = document.getElementById('projectsMenu');
  const projectsDrop = projectsToggle ? projectsToggle.closest('.nav__item--drop') : null;
  const projectsPane = document.getElementById('projectsPane');

  let activeIndex = 0;
  let anchorsCache = [];

  /* ── Split-flap ──────────────────────────────────────── */

  function flapText(el, text) {
    if (!el) return;
    if (reduceMotion.matches) {
      el.textContent = text;
      return;
    }
    el.textContent = '';
    const frag = document.createDocumentFragment();
    Array.from(text).forEach((char, i) => {
      const span = document.createElement('span');
      span.className = 'flap';
      span.textContent = char === ' ' ? '\u00A0' : char;
      span.style.animationDelay = Math.min(i * 14, 280) + 'ms';
      frag.appendChild(span);
    });
    el.appendChild(frag);
  }

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function stationLabel(index) {
    const el = stationEls[index];
    const name = el ? (el.dataset.name || el.id.toUpperCase()) : 'INICIO';
    return { index: index, name: name, code: pad(index + 1) + ' · ' + name };
  }

  /* ── Medición de anclas ──────────────────────────────── */

  function measureAnchors() {
    anchorsCache = stationEls.map(el => {
      const rect = el.getBoundingClientRect();
      return Math.max(0, rect.top + window.scrollY);
    });
  }

  function journeyProgress() {
    if (anchorsCache.length < 2) return 0;
    const y = window.scrollY;
    const first = anchorsCache[0];
    const last = anchorsCache[anchorsCache.length - 1];
    if (last <= first) return 0;
    return Math.min(1, Math.max(0, (y - first) / (last - first)));
  }

  function stationFloatProgress() {
    return journeyProgress() * (stationEls.length - 1);
  }

  /* ── Scrollspy + HUD + ruta ──────────────────────────── */

  function setActiveStation(index) {
    const info = stationLabel(index);
    const changed = index !== activeIndex;
    activeIndex = index;

    navLinks.forEach(link => {
      const active = link.dataset.spy === info.name.toLowerCase();
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });

    journeyNodes.forEach(node => {
      const active = node.dataset.station === stationEls[index].id;
      node.classList.toggle('is-active', active);
      if (active) node.setAttribute('aria-current', 'true');
      else node.removeAttribute('aria-current');
    });

    if (hudIndex) hudIndex.textContent = pad(index + 1) + ' / ' + pad(stationEls.length);
    if (journeyCount) journeyCount.textContent = pad(index + 1) + ' / ' + pad(stationEls.length);

    if (changed) {
      flapText(hudStation, info.code);
      if (hud) {
        hud.classList.add('is-switching');
        window.setTimeout(() => hud.classList.remove('is-switching'), 620);
      }
    }
  }

  function updateScrollUI() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 10);

    const p = journeyProgress();
    const exact = p * (stationEls.length - 1);
    const nearest = Math.round(exact);
    const distance = Math.abs(exact - nearest) / Math.max(1, stationEls.length - 1);
    const traveling = stationEls.length > 1 && distance > 0.045;

    document.body.classList.toggle('is-traveling', traveling);
    stationEls.forEach((el, i) => {
      el.classList.toggle('is-active', i === nearest && !traveling);
    });

    setActiveStation(nearest);

    if (routeFill) routeFill.style.width = (p * 100).toFixed(2) + '%';
    if (routeHere) routeHere.style.left = (p * 100).toFixed(2) + '%';
  }

  /* ── Preloader ───────────────────────────────────────── */

  const preloader = document.getElementById('preloader');
  const preloaderBar = document.getElementById('preloaderBar');
  const preloaderPct = document.getElementById('preloaderPct');

  function finishPreloader() {
    if (!preloader || preloader.classList.contains('is-done')) return;
    preloader.classList.add('is-done');
    document.body.classList.remove('is-loading');
    window.setTimeout(() => {
      if (preloader && preloader.parentNode) preloader.parentNode.removeChild(preloader);
    }, 720);
    measureAnchors();
    updateScrollUI();
  }

  function runPreloader() {
    if (!preloader) return;
    if (reduceMotion.matches) {
      finishPreloader();
      return;
    }
    const duration = 1350;
    const start = performance.now();

    function tick(now) {
      const raw = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - raw, 3);
      if (preloaderBar) preloaderBar.style.width = (eased * 100).toFixed(1) + '%';
      if (preloaderPct) preloaderPct.textContent = String(Math.round(eased * 100)).padStart(2, '0');
      if (raw < 1) {
        window.requestAnimationFrame(tick);
      } else {
        window.setTimeout(finishPreloader, 260);
      }
    }

    window.requestAnimationFrame(tick);
    window.setTimeout(finishPreloader, 2600);
  }

  /* ── Menú móvil ──────────────────────────────────────── */

  function setMenu(open) {
    if (!nav || !menuToggle) return;
    nav.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      setMenu(!nav.classList.contains('is-open'));
    });

    document.querySelectorAll('#nav a').forEach(link => {
      link.addEventListener('click', () => setMenu(false));
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1060) setMenu(false);
    });
  }

  /* ── Reveal ──────────────────────────────────────────── */

  const revealEls = Array.from(document.querySelectorAll('.reveal'));

  if (reduceMotion.matches || !('IntersectionObserver' in window)) {
    revealEls.forEach(el => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -5% 0px' }
    );
    revealEls.forEach(el => revealObserver.observe(el));
  }

  /* ── Filtros de proyectos ────────────────────────────── */

  const filters = Array.from(document.querySelectorAll('.filter'));
  const projects = Array.from(document.querySelectorAll('.project'));

  function setFilterState(value) {
    filters.forEach(btn => {
      const active = btn.dataset.filter === value;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    projects.forEach(project => {
      const show = value === 'all' || project.dataset.status === value;
      project.classList.toggle('is-hidden', !show);
    });
  }

  filters.forEach(button => {
    button.addEventListener('click', () => {
      setFilterState(button.dataset.filter);
    });
  });

  /* ── Navegación a estación / proyecto ────────────────── */

  function goToStation(index) {
    const el = stationEls[index];
    if (!el) return;
    measureAnchors();
    const top = anchorsCache[index] != null
      ? anchorsCache[index]
      : el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: top,
      behavior: reduceMotion.matches ? 'auto' : 'smooth'
    });
  }

  function focusProject(id) {
    const card = document.getElementById(id);
    if (!card) return;

    setFilterState('all');

    const scroller = projectsPane ? projectsPane.querySelector('.projects') : null;
    if (scroller) {
      const top = card.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop - 10;
      scroller.scrollTo({
        top: Math.max(0, top),
        behavior: reduceMotion.matches ? 'auto' : 'smooth'
      });
    }

    if (window.matchMedia('(max-width: 900px)').matches) {
      card.scrollIntoView({
        block: 'center',
        behavior: reduceMotion.matches ? 'auto' : 'smooth'
      });
    }

    card.classList.add('is-target');
    card.setAttribute('tabindex', '-1');
    card.focus({ preventScroll: true });
    window.setTimeout(() => card.classList.remove('is-target'), 2600);
  }

  /* ── Menú desplegable de proyectos ───────────────────── */

  function setProjectsMenu(open) {
    if (!projectsDrop || !projectsToggle) return;
    projectsDrop.classList.toggle('is-open', open);
    projectsToggle.setAttribute('aria-expanded', String(open));
  }

  if (projectsToggle && projectsDrop) {
    projectsToggle.addEventListener('click', () => {
      setProjectsMenu(!projectsDrop.classList.contains('is-open'));
    });

    document.addEventListener('click', event => {
      if (!projectsDrop.contains(event.target)) setProjectsMenu(false);
    });

    projectsDrop.addEventListener('focusout', event => {
      if (!projectsDrop.contains(event.relatedTarget)) setProjectsMenu(false);
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && projectsDrop.classList.contains('is-open')) {
        setProjectsMenu(false);
        projectsToggle.focus();
      }
    });

    if (projectsMenu) {
      projectsMenu.querySelectorAll('a[data-project]').forEach(link => {
        link.addEventListener('click', event => {
          event.preventDefault();
          const id = link.dataset.project;
          link.blur();
          setProjectsMenu(false);
          setMenu(false);
          goToStation(2);
          window.setTimeout(() => focusProject(id), reduceMotion.matches ? 0 : 650);
        });
      });
    }
  }

  document.querySelectorAll('.project-index [data-project]').forEach(button => {
    button.addEventListener('click', () => {
      goToStation(2);
      window.setTimeout(() => focusProject(button.dataset.project), reduceMotion.matches ? 0 : 650);
    });
  });

  /* ── Reloj de Lima ───────────────────────────────────── */

  const clockEl = document.getElementById('localClock');
  const hudClock = document.getElementById('hudClock');

  if (clockEl || hudClock) {
    let formatter;
    try {
      formatter = new Intl.DateTimeFormat('es-PE', {
        timeZone: 'America/Lima',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
    } catch (error) {
      formatter = new Intl.DateTimeFormat('es-PE', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
    }

    const updateClock = () => {
      const value = formatter.format(new Date());
      if (clockEl) clockEl.textContent = value;
      if (hudClock) hudClock.textContent = value;
    };
    updateClock();
    window.setInterval(updateClock, 1000);
  }

  /* ── Copiar correo ───────────────────────────────────── */

  const copyButton = document.getElementById('copyEmail');

  function copyToClipboard(text) {
    const legacyCopy = () => {
      const field = document.createElement('textarea');
      field.value = text;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.top = '-200px';
      document.body.appendChild(field);
      field.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (error) { ok = false; }
      document.body.removeChild(field);
      return ok;
    };

    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(() => true).catch(() => legacyCopy());
    }

    return Promise.resolve(legacyCopy());
  }

  if (copyButton) {
    const originalLabel = copyButton.textContent.trim();

    copyButton.addEventListener('click', () => {
      copyToClipboard(copyButton.dataset.copy || 'jamesgonelozano@gmail.com').then(ok => {
        copyButton.textContent = ok ? '¡COPIADO!' : 'COPIA MANUAL';
        copyButton.classList.add('is-copied');
        window.setTimeout(() => {
          copyButton.textContent = originalLabel;
          copyButton.classList.remove('is-copied');
        }, 2200);
      });
    });
  }

  /* ── Formulario → mailto ─────────────────────────────── */

  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', event => {
      event.preventDefault();

      if (!contactForm.reportValidity()) return;

      const data = new FormData(contactForm);
      const topic = data.get('topic') || 'Colaboración';
      const name = String(data.get('name') || '').trim();
      const message = String(data.get('message') || '').trim();

      const subject = 'Portafolio · ' + topic + (name ? ' — ' + name : '');
      const body =
        'Hola James,\n\n' +
        message +
        '\n\n— ' + name +
        '\nTema: ' + topic +
        '\nEnviado desde tu portafolio.';

      const mailto =
        'mailto:jamesgonelozano@gmail.com' +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);

      if (formStatus) {
        formStatus.textContent = 'Abriendo tu cliente de correo con el mensaje preparado…';
      }
      window.location.href = mailto;
    });
  }

  /* ── Año del footer ──────────────────────────────────── */

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ── Init de interfaz ────────────────────────────────── */

  measureAnchors();
  updateScrollUI();

  /* HUD split-flap inicial */
  window.requestAnimationFrame(() => {
    flapText(hudCode, 'DEV 01 • UNITY 6 / C# • ESTADO: LISTO');
    flapText(hudSpecs, 'ARQUITECTURA ↗ GAME DESIGN ↗ UI TOOLKIT ↗ AGENTES IA');
  });

  window.addEventListener('scroll', () => {
    updateScrollUI();
  }, { passive: true });

  window.addEventListener('resize', () => {
    measureAnchors();
    updateScrollUI();
  }, { passive: true });

  window.addEventListener('load', () => {
    measureAnchors();
    updateScrollUI();
  });

  window.setTimeout(() => {
    measureAnchors();
    updateScrollUI();
  }, 1400);

  runPreloader();

  /* Exponer progreso y estaciones al módulo 3D */
  window.__portfolio = {
    stationEls: stationEls,
    reduceMotion: reduceMotion,
    journeyProgress: journeyProgress,
    measureAnchors: measureAnchors
  };
})();

/* =========================================================
   Recorrido 3D wireframe controlado por scroll
   ========================================================= */

(function () {
  'use strict';

  const canvas = document.getElementById('trackCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const api = window.__portfolio;
  const stationEls = api && api.stationEls ? api.stationEls : [];
  const stationNames = stationEls.map(el => (el.dataset.name || el.id).toUpperCase());
  const reduce = api && api.reduceMotion ? api.reduceMotion : window.matchMedia('(prefers-reduced-motion: reduce)');

  const SEG = 58;
  const JOURNEY = SEG * Math.max(1, stationEls.length - 1);
  const DEPTH = 94;

  let W = 0;
  let H = 0;
  let DPR = 1;
  let camZ = 0;
  let running = false;
  let rafId = 0;
  let lastTime = 0;
  let timeMs = 0;
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let cam = { x: 0, y: 0, z: 0 };
  let fwd = { x: 0, y: 0, z: 1 };
  let right = { x: 1, y: 0, z: 0 };
  let up = { x: 0, y: 1, z: 0 };
  let focal = 800;
  let ox = 0;
  let oy = 0;

  /* ── Utilidades ──────────────────────────────────────── */

  function norm(v) {
    const len = Math.hypot(v.x, v.y, v.z) || 1;
    return { x: v.x / len, y: v.y / len, z: v.z / len };
  }
  function cross(a, b) {
    return {
      x: a.y * b.z - a.z * b.y,
      y: a.z * b.x - a.x * b.z,
      z: a.x * b.y - a.y * b.x
    };
  }
  function mulberry32(a) {
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function pathX(z) {
    return Math.sin(z * 0.036) * 4.2 + Math.sin(z * 0.012 + 0.7) * 6.4;
  }
  function pathY(z) {
    return Math.sin(z * 0.026) * 1.25 + Math.sin(z * 0.008 + 1.3) * 1.9;
  }

  /* ── Cámara + proyección ─────────────────────────────── */

  function setCamera() {
    const lookZ = camZ + 15;
    cam = { x: pathX(camZ), y: pathY(camZ) + 1.75, z: camZ };
    const tx = pathX(lookZ) + pointer.x * 2.4;
    const ty = pathY(lookZ) + 0.7 + pointer.y * 1.1;
    const tz = lookZ;
    fwd = norm({ x: tx - cam.x, y: ty - cam.y, z: tz - cam.z });
    right = norm(cross({ x: 0, y: 1, z: 0 }, fwd));
    up = cross(fwd, right);
    focal = H * 0.92;
    ox = W * 0.5;
    oy = H * 0.52;
  }

  function project(x, y, z) {
    const dx = x - cam.x;
    const dy = y - cam.y;
    const dz = z - cam.z;
    const zc = dx * fwd.x + dy * fwd.y + dz * fwd.z;
    if (zc < 0.6 || zc > DEPTH * 1.5) return null;
    const xc = dx * right.x + dy * right.y + dz * right.z;
    const yc = dx * up.x + dy * up.y + dz * up.z;
    const s = focal / zc;
    return { x: ox + xc * s, y: oy - yc * s, z: zc, s: s };
  }

  function fadeOf(zc) {
    return Math.max(0, Math.min(1, 1 - zc / DEPTH));
  }

  function line(a, b, rgb, alpha, width) {
    if (!a || !b) return;
    ctx.strokeStyle = 'rgba(' + rgb + ',' + Math.max(0, alpha).toFixed(4) + ')';
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  /* ── Estructuras precargadas ─────────────────────────── */

  const rand = mulberry32(0x5EED2026);
  const structures = [];

  for (let z = 6; z < JOURNEY + 150; z += 8 + rand() * 7) {
    const side = rand() < 0.5 ? -1 : 1;
    const roll = rand();
    const hue = rand() < 0.68 ? 'gold' : 'cyan';

    if (roll < 0.48) {
      structures.push({
        type: 'tower', z: z, hue: hue,
        x: pathX(z) + side * (5.5 + rand() * 8.5),
        y: pathY(z) - 2.9,
        w: 0.9 + rand() * 2.1,
        h: 2.6 + rand() * 9.5,
        d: 0.9 + rand() * 2.1
      });
    } else if (roll < 0.72) {
      structures.push({
        type: 'bridge', z: z, hue: 'cyan',
        x: pathX(z),
        span: 7 + rand() * 6,
        h: 2.4 + rand() * 3.4
      });
    } else if (roll < 0.89) {
      structures.push({
        type: 'mast', z: z, hue: hue,
        x: pathX(z) + side * (4 + rand() * 7),
        y: pathY(z) - 2.6,
        h: 4 + rand() * 8
      });
    } else {
      structures.push({
        type: 'node', z: z, hue: 'cyan',
        x: pathX(z) + side * (3.5 + rand() * 5),
        y: pathY(z) + 1 + rand() * 3,
        r: 0.5 + rand() * 0.9
      });
    }
  }

  const particles = Array.from({ length: 230 }, () => {
    const z = rand() * (JOURNEY + 160);
    return {
      z: z,
      x: pathX(z) + (rand() - 0.5) * 32,
      y: pathY(z) + (rand() - 0.5) * 19,
      phase: rand() * Math.PI * 2,
      speed: 0.2 + rand() * 0.65,
      size: 0.6 + rand() * 1.8,
      gold: rand() < 0.62
    };
  });

  /* ── Dibujo ──────────────────────────────────────────── */

  function drawGrid() {
    const xs = [-16, -13, -10, -7, -4, -1, 2, 5, 8, 11, 14, 17];
    xs.forEach(xo => {
      let prev = null;
      let started = false;
      ctx.beginPath();
      for (let i = 0; i <= 24; i += 1) {
        const z = camZ + 4 + (DEPTH - 4) * (i / 24);
        const p = project(pathX(z) + xo, pathY(z) - 3.1, z);
        if (!p) { started = false; prev = null; continue; }
        if (!started) { ctx.moveTo(p.x, p.y); started = true; } else { ctx.lineTo(p.x, p.y); }
        prev = p;
      }
      ctx.strokeStyle = 'rgba(255,255,255,0.034)';
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    const startK = Math.floor((camZ + 2) / 8);
    for (let k = startK; k < startK + 13; k += 1) {
      const z = k * 8;
      if (z < camZ + 2 || z > camZ + DEPTH) continue;
      const f = fadeOf(z - camZ);
      const y = pathY(z) - 3.1;
      const a = project(pathX(z) - 17, y, z);
      const b = project(pathX(z) + 17, y, z);
      line(a, b, '255,255,255', 0.018 + 0.045 * f, 1);
    }
  }

  function drawRail(t) {
    const N = 108;
    let prevL = null;
    let prevR = null;

    for (let i = 0; i <= N; i += 1) {
      const dist = 0.8 + (DEPTH - 0.8) * Math.pow(i / N, 1.3);
      const z = camZ + dist;
      const y = pathY(z) - 0.48;
      const x = pathX(z);
      const L = project(x - 0.62, y, z);
      const R = project(x + 0.62, y, z);
      const f = fadeOf(dist);

      if (prevL && L) line(prevL, L, '229,181,103', 0.08 + 0.44 * f, 0.7 + 1.0 * f);
      if (prevR && R) line(prevR, R, '56,189,248', 0.06 + 0.34 * f, 0.7 + 1.0 * f);
      prevL = L;
      prevR = R;
    }

    const startK = Math.floor((camZ + 1) / 2.6);
    for (let k = startK; k < startK + 38; k += 1) {
      const z = k * 2.6 + 1;
      if (z < camZ + 1 || z > camZ + DEPTH) continue;
      const f = fadeOf(z - camZ);
      const y = pathY(z) - 0.48;
      const x = pathX(z);
      const L = project(x - 0.62, y, z);
      const R = project(x + 0.62, y, z);
      line(L, R, k % 4 === 0 ? '229,181,103' : '56,189,248', 0.028 + 0.16 * f, 0.6);
    }

    if (!reduce.matches) {
      for (let i = 0; i < 7; i += 1) {
        const z = camZ + 3 + ((t * 7.5 + i * 13.2) % (DEPTH - 4));
        const f = fadeOf(z - camZ);
        const p = project(pathX(z), pathY(z) - 0.4, z);
        if (!p) continue;
        ctx.fillStyle = 'rgba(229,181,103,' + (0.55 * f).toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.8, 2.4 * f), 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function drawStructures() {
    for (let si = structures.length - 1; si >= 0; si -= 1) {
      const st = structures[si];
      const dist = st.z - camZ;
      if (dist < 1 || dist > DEPTH) continue;
      const f = fadeOf(dist);
      if (f < 0.02) continue;
      const rgb = st.hue === 'cyan' ? '56,189,248' : '229,181,103';
      const a = 0.035 + 0.22 * f;

      if (st.type === 'tower') {
        const x = st.x, y = st.y, z = st.z, w = st.w, h = st.h, d = st.d;
        const b = [
          project(x - w, y, z - d), project(x + w, y, z - d),
          project(x + w, y, z + d), project(x - w, y, z + d)
        ];
        const tp = [
          project(x - w, y + h, z - d), project(x + w, y + h, z - d),
          project(x + w, y + h, z + d), project(x - w, y + h, z + d)
        ];
        for (let i = 0; i < 4; i += 1) {
          line(b[i], b[(i + 1) % 4], rgb, a * 0.6, 0.8);
          line(tp[i], tp[(i + 1) % 4], rgb, a, 0.8);
          line(b[i], tp[i], rgb, a * 0.85, 0.8);
        }
        for (let ring = 1; ring <= 2; ring += 1) {
          const ry = y + (h * ring) / 3;
          const rr = [
            project(x - w, ry, z - d), project(x + w, ry, z - d),
            project(x + w, ry, z + d), project(x - w, ry, z + d)
          ];
          for (let i = 0; i < 4; i += 1) line(rr[i], rr[(i + 1) % 4], rgb, a * 0.35, 0.6);
        }
      } else if (st.type === 'bridge') {
        const y = pathY(st.z) + st.h;
        const x0 = st.x - st.span;
        const x1 = st.x + st.span;
        const gy = pathY(st.z) - 2.9;
        const dA = project(x0, y, st.z);
        const dB = project(x1, y, st.z);
        line(dA, dB, rgb, a, 1);
        line(project(x0, gy, st.z), dA, rgb, a * 0.7, 0.8);
        line(project(x1, gy, st.z), dB, rgb, a * 0.7, 0.8);
        let prev = null;
        for (let i = 0; i <= 10; i += 1) {
          const u = i / 10;
          const xx = x0 + (x1 - x0) * u;
          const yy = y - Math.sin(u * Math.PI) * st.h * 0.55;
          const p = project(xx, yy, st.z);
          if (prev && p) line(prev, p, rgb, a * 0.6, 0.7);
          prev = p;
        }
      } else if (st.type === 'mast') {
        const base = project(st.x, st.y, st.z);
        const top = project(st.x, st.y + st.h, st.z);
        line(base, top, rgb, a, 0.9);
        for (let i = 1; i <= 3; i += 1) {
          const yy = st.y + (st.h * i) / 3;
          const ww = 0.7 - i * 0.12;
          line(project(st.x - ww, yy, st.z), project(st.x + ww, yy, st.z), rgb, a * 0.75, 0.7);
        }
      } else {
        const x = st.x, y = st.y, z = st.z, r = st.r;
        const pts = [
          project(x, y + r, z), project(x, y - r, z),
          project(x + r, y, z), project(x - r, y, z),
          project(x, y, z + r), project(x, y, z - r)
        ];
        for (let i = 2; i < 6; i += 1) {
          line(pts[0], pts[i], rgb, a, 0.8);
          line(pts[1], pts[i], rgb, a, 0.8);
        }
        const c = project(x, y, z);
        if (c && f > 0.25) {
          const glow = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, 16 * f + 4);
          glow.addColorStop(0, 'rgba(' + rgb + ',' + (0.32 * f).toFixed(3) + ')');
          glow.addColorStop(1, 'rgba(' + rgb + ',0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(c.x, c.y, 16 * f + 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  }

  function drawArches() {
    const startK = Math.floor((camZ + 2) / 7);
    for (let k = startK; k < startK + 15; k += 1) {
      const z = k * 7 + 3;
      if (z < camZ + 2 || z > camZ + DEPTH) continue;
      const f = fadeOf(z - camZ);
      if (f < 0.02) continue;
      const bx = pathX(z);
      const by = pathY(z) - 0.6;
      const w = 6.2 + (k % 3) * 0.7;
      const h = 6.4 + (k % 2) * 0.8;
      const p1 = project(bx - w, by, z);
      const p2 = project(bx - w, by + h, z);
      const p3 = project(bx + w, by + h, z);
      const p4 = project(bx + w, by, z);
      const rgb = k % 4 === 0 ? '56,189,248' : '229,181,103';
      const a = 0.03 + 0.19 * f;
      line(p1, p2, rgb, a, 0.8);
      line(p2, p3, rgb, a * 1.15, 0.8);
      line(p3, p4, rgb, a, 0.8);
      line(p1, p3, rgb, a * 0.35, 0.6);
      line(p4, p2, rgb, a * 0.35, 0.6);
      const c = project(bx, by + h, z);
      if (c && f > 0.35) {
        ctx.fillStyle = 'rgba(' + rgb + ',' + (0.5 * f).toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(c.x, c.y, Math.max(0.8, 2 * f), 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function drawStations() {
    for (let i = 0; i < stationEls.length; i += 1) {
      const z = i * SEG + 16;
      const dist = z - camZ;
      if (dist < 2 || dist > DEPTH) continue;
      const f = fadeOf(dist);
      if (f < 0.03) continue;
      const bx = pathX(z);
      const by = pathY(z) - 0.6;
      const w = 9.6;
      const h = 9.4;

      const p1 = project(bx - w, by, z);
      const p2 = project(bx - w, by + h, z);
      const p3 = project(bx + w, by + h, z);
      const p4 = project(bx + w, by, z);

      line(p1, p2, '229,181,103', 0.08 + 0.28 * f, 1);
      line(p2, p3, '229,181,103', 0.1 + 0.34 * f, 1);
      line(p3, p4, '229,181,103', 0.08 + 0.28 * f, 1);

      const iw = w - 1.4;
      const ih = h - 1.2;
      const q1 = project(bx - iw, by + 0.6, z);
      const q2 = project(bx - iw, by + ih, z);
      const q3 = project(bx + iw, by + ih, z);
      const q4 = project(bx + iw, by + 0.6, z);
      line(q1, q2, '56,189,248', 0.04 + 0.18 * f, 0.7);
      line(q2, q3, '56,189,248', 0.05 + 0.22 * f, 0.7);
      line(q3, q4, '56,189,248', 0.04 + 0.18 * f, 0.7);

      const c = project(bx, by + h + 1.1, z);
      if (c && f > 0.1 && stationNames[i]) {
        ctx.font = '500 ' + Math.max(9, Math.round(13 * f)) + 'px "Cascadia Code", Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(229,181,103,' + (0.2 + 0.6 * f).toFixed(3) + ')';
        ctx.fillText(String(i + 1).padStart(2, '0') + ' · ' + stationNames[i], c.x, c.y);
      }
    }
  }

  function drawParticles(t) {
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      const dist = p.z - camZ;
      if (dist < 1 || dist > DEPTH) continue;
      const f = fadeOf(dist);
      const x = p.x + Math.sin(t * p.speed + p.phase) * 0.85;
      const y = p.y + Math.cos(t * p.speed * 0.8 + p.phase) * 0.6;
      const pr = project(x, y, p.z);
      if (!pr) continue;
      const r = Math.max(0.5, Math.min(3.2, p.size * (focal / pr.z) * 0.03));
      const tw = 0.55 + 0.45 * Math.sin(t * 1.6 + p.phase);
      const alpha = (0.07 + 0.5 * f) * tw;
      ctx.fillStyle = p.gold
        ? 'rgba(229,181,103,' + Math.max(0, alpha).toFixed(3) + ')'
        : 'rgba(56,189,248,' + Math.max(0, alpha * 0.85).toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(pr.x, pr.y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  /* ── Frame ───────────────────────────────────────────── */

  function draw(now) {
    if (!W || !H) return;
    timeMs = now || 0;
    const t = reduce.matches ? 0 : timeMs * 0.001;

    setCamera();
    ctx.clearRect(0, 0, W, H);

    const hz = project(pathX(camZ + 44), pathY(camZ + 44) + 0.4, camZ + 44);
    const hx = hz ? hz.x : W / 2;
    const hy = hz ? hz.y : H * 0.48;
    const haze = ctx.createRadialGradient(hx, hy, 0, hx, hy, Math.max(W, H) * 0.72);
    haze.addColorStop(0, 'rgba(229,181,103,0.075)');
    haze.addColorStop(0.36, 'rgba(56,189,248,0.028)');
    haze.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = haze;
    ctx.fillRect(0, 0, W, H);

    drawGrid();
    drawRail(t);
    drawStructures();
    drawArches();
    drawParticles(t);
    drawStations();
  }

  /* ── Bucle y eventos ─────────────────────────────────── */

  function targetZ() {
    const p = api && api.journeyProgress ? api.journeyProgress() : 0;
    return p * JOURNEY;
  }

  function frame(now) {
    if (!running) return;
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;

    pointer.x += (pointer.tx - pointer.x) * 0.045;
    pointer.y += (pointer.ty - pointer.y) * 0.045;

    camZ += (targetZ() - camZ) * Math.min(1, dt * 4.5);
    draw(now);
    rafId = window.requestAnimationFrame(frame);
  }

  function start() {
    if (running || reduce.matches) return;
    running = true;
    lastTime = performance.now();
    rafId = window.requestAnimationFrame(frame);
  }

  function stop() {
    running = false;
    if (rafId) window.cancelAnimationFrame(rafId);
    rafId = 0;
  }

  function renderStatic() {
    camZ = targetZ();
    draw(performance.now());
  }

  function resize() {
    W = Math.max(1, window.innerWidth);
    H = Math.max(1, window.innerHeight);
    DPR = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    if (reduce.matches) renderStatic();
  }

  window.addEventListener('pointermove', event => {
    pointer.tx = Math.max(-1, Math.min(1, (event.clientX / window.innerWidth - 0.5) * 2));
    pointer.ty = Math.max(-1, Math.min(1, (event.clientY / window.innerHeight - 0.5) * 2));
  }, { passive: true });

  window.addEventListener('scroll', () => {
    if (reduce.matches) renderStatic();
  }, { passive: true });

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      resize();
      if (reduce.matches) renderStatic();
    }, 120);
  }, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });

  if (typeof reduce.addEventListener === 'function') {
    reduce.addEventListener('change', () => {
      if (reduce.matches) {
        stop();
        renderStatic();
      } else {
        start();
      }
    });
  }

  window.addEventListener('load', () => {
    if (api && api.measureAnchors) api.measureAnchors();
    resize();
    if (reduce.matches) renderStatic();
  });

  resize();
  if (reduce.matches) renderStatic();
  else start();
})();
