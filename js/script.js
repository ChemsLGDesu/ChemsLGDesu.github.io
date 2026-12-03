/* =========================================================
   James Goñe — Portafolio
   Vanilla JS: header, menú, scrollspy, ruta, filtros,
   canvas wireframe, reloj, copiar correo y mailto.
   ========================================================= */

(function () {
  'use strict';

  const header = document.getElementById('header');
  const nav = document.getElementById('nav');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = Array.from(document.querySelectorAll('.nav__link'));
  const navCta = document.querySelector('.nav__cta');
  const routeNodes = Array.from(document.querySelectorAll('.route__nodes a'));
  const routeFill = document.getElementById('routeFill');
  const routeHere = document.getElementById('routeHere');
  const routeTrack = document.querySelector('.route__track');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const stations = [
    { id: 'inicio', el: document.getElementById('inicio') },
    { id: 'habilidades', el: document.getElementById('habilidades') },
    { id: 'proyectos', el: document.getElementById('proyectos') },
    { id: 'filosofia', el: document.getElementById('filosofia') },
    { id: 'perfil', el: document.getElementById('perfil') },
    { id: 'contacto', el: document.getElementById('contacto') }
  ].filter(station => station.el);

  let activeStation = 'inicio';

  /* ── Header + scrollspy + ruta ────────────────────────── */

  function updateActiveStation() {
    if (!stations.length) return;

    const marker = header.offsetHeight + window.innerHeight * 0.3;
    let current = stations[0].id;

    stations.forEach(station => {
      if (station.el.getBoundingClientRect().top <= marker) current = station.id;
    });

    if (window.scrollY < 10) current = stations[0].id;

    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) current = stations[stations.length - 1].id;

    activeStation = current;

    navLinks.forEach(link => {
      const active = link.dataset.spy === current;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    if (navCta) {
      const active = current === 'contacto';
      navCta.classList.toggle('is-active', active);
      if (active) navCta.setAttribute('aria-current', 'true');
      else navCta.removeAttribute('aria-current');
    }

    updateRoute(current);
  }

  function updateRoute(current) {
    const index = stations.findIndex(station => station.id === current);
    if (index < 0) return;

    if (routeFill) {
      routeFill.style.width = (index / (stations.length - 1)) * 100 + '%';
    }

    routeNodes.forEach(node => {
      const active = node.dataset.station === current;
      node.classList.toggle('is-active', active);
      if (active) node.setAttribute('aria-current', 'true');
      else node.removeAttribute('aria-current');
    });

    if (routeHere && routeTrack) {
      const activeNode = routeNodes.find(node => node.dataset.station === current);
      if (activeNode) {
        const trackRect = routeTrack.getBoundingClientRect();
        const nodeRect = activeNode.getBoundingClientRect();
        const pct = ((nodeRect.left + nodeRect.width / 2 - trackRect.left) / trackRect.width) * 100;
        routeHere.style.left = Math.min(96, Math.max(4, pct)) + '%';
      }
    }
  }

  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 10);
    updateActiveStation();
    updateProjectIndex();
  }

  /* ── Menú móvil ───────────────────────────────────────── */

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

  /* ── Reveal al hacer scroll ───────────────────────────── */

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
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' }
    );
    revealEls.forEach(el => revealObserver.observe(el));
  }

  /* ── Filtros de proyectos ─────────────────────────────── */

  const filters = Array.from(document.querySelectorAll('.filter'));
  const projects = Array.from(document.querySelectorAll('.project'));
  const projectIndexLinks = Array.from(document.querySelectorAll('[data-project-index]'));

  function updateProjectIndex() {
    if (!projects.length) return;

    const visible = projects.filter(project => !project.classList.contains('is-hidden'));
    if (!visible.length) return;

    const marker = header.offsetHeight + window.innerHeight * 0.36;
    let current = visible[0];

    visible.forEach(project => {
      if (project.getBoundingClientRect().top <= marker) current = project;
    });

    projectIndexLinks.forEach(link => {
      const active = link.dataset.projectIndex === current.id;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }

  function syncIndexVisibility() {
    projectIndexLinks.forEach(link => {
      const project = document.getElementById(link.dataset.projectIndex);
      const item = link.closest('li');
      if (!project || !item) return;
      item.classList.toggle('is-hidden', project.classList.contains('is-hidden'));
    });
  }

  filters.forEach(button => {
    button.addEventListener('click', () => {
      const value = button.dataset.filter;

      filters.forEach(btn => {
        const active = btn === button;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      projects.forEach(project => {
        const show = value === 'all' || project.dataset.status === value;
        project.classList.toggle('is-hidden', !show);
      });

      syncIndexVisibility();
      updateProjectIndex();
    });
  });

  /* ── Reloj de Lima ────────────────────────────────────── */

  const clockEl = document.getElementById('localClock');
  if (clockEl) {
    let clockFormatter;
    try {
      clockFormatter = new Intl.DateTimeFormat('es-PE', {
        timeZone: 'America/Lima',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
    } catch (error) {
      clockFormatter = new Intl.DateTimeFormat('es-PE', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
    }

    const updateClock = () => {
      clockEl.textContent = clockFormatter.format(new Date());
    };
    updateClock();
    window.setInterval(updateClock, 1000);
  }

  /* ── Copiar correo ────────────────────────────────────── */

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

  /* ── Formulario → mailto ──────────────────────────────── */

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

  /* ── Año del footer ───────────────────────────────────── */

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ── Init ─────────────────────────────────────────────── */

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => {
    updateActiveStation();
    updateProjectIndex();
  }, { passive: true });

  /* =========================================================
     Canvas del hero: malla en perspectiva + orbes bokeh
     ========================================================= */

  const canvas = document.getElementById('heroCanvas');
  const hero = document.getElementById('inicio');
  const ctx = canvas ? canvas.getContext('2d') : null;

  if (canvas && hero && ctx) {
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let running = false;
    let visible = true;
    let startTime = performance.now();
    let pointer = { x: 0, y: 0 };
    let target = { x: 0, y: 0 };

    const orbs = Array.from({ length: 24 }, (_, i) => {
      const large = i % 3 === 0;
      return {
        x: Math.random(),
        y: Math.random(),
        size: large ? 26 + Math.random() * 60 : 1.4 + Math.random() * 3.4,
        depth: .3 + Math.random() * .7,
        phase: Math.random() * Math.PI * 2,
        speed: .25 + Math.random() * .5,
        amber: Math.random() > .28,
        alpha: large ? .05 + Math.random() * .05 : .18 + Math.random() * .25
      };
    });

    function resize() {
      const rect = hero.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduceMotion.matches) draw(0);
    }

    function draw(time) {
      if (!width || !height) return;

      const t = time * 0.001;
      const cx = width * 0.56;
      const horizon = height * (0.6 + pointer.y * 0.008);
      const focal = height * 0.95;
      const camH = 0.44;
      const px = pointer.x * 16;
      const scrollShift = Math.min(window.scrollY * 0.02, 40);

      ctx.clearRect(0, 0, width, height);

      const glow = ctx.createRadialGradient(cx + px, horizon, 0, cx + px, horizon, width * 0.52);
      glow.addColorStop(0, 'rgba(229, 181, 103, .10)');
      glow.addColorStop(.5, 'rgba(229, 181, 103, .035)');
      glow.addColorStop(1, 'rgba(229, 181, 103, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      function project(x, z) {
        const s = focal / z;
        return [
          cx + (x - pointer.x * 0.16) * s + px,
          horizon + camH * s + pointer.y * 6 + scrollShift * (1 / z)
        ];
      }

      /* Rejilla de suelo en perspectiva */
      ctx.lineWidth = 1;

      for (let i = -12; i <= 12; i += 1) {
        const x = i * 0.115;
        const near = project(x, 1.25);
        const far = project(x, 46);
        const gradient = ctx.createLinearGradient(near[0], near[1], far[0], far[1]);
        const amber = i % 4 === 0;
        gradient.addColorStop(0, amber ? 'rgba(229, 181, 103, .16)' : 'rgba(255, 255, 255, .075)');
        gradient.addColorStop(.45, amber ? 'rgba(229, 181, 103, .07)' : 'rgba(255, 255, 255, .03)');
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.strokeStyle = gradient;
        ctx.beginPath();
        ctx.moveTo(near[0], near[1]);
        ctx.lineTo(far[0], far[1]);
        ctx.stroke();
      }

      const phase = (t * 0.11) % 1;
      for (let n = 0; n < 28; n += 1) {
        const z = 1.4 * Math.pow(1.2, n - phase);
        if (z < 1.2) continue;
        const y = horizon + camH * (focal / z) + pointer.y * 6 + scrollShift * (1 / z);
        if (y > height + 4 || y < horizon) continue;
        const fade = Math.max(0, Math.min(1, 1 - z / 60));
        const amber = n % 4 === 0;
        ctx.strokeStyle = amber
          ? 'rgba(229, 181, 103, ' + (0.11 * fade).toFixed(3) + ')'
          : 'rgba(255, 255, 255, ' + (0.05 * fade).toFixed(3) + ')';
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      /* Marcos arquitectónicos que se pierden en el horizonte */
      const frames = [2.1, 3.1, 4.7, 7.2, 11.4, 18];
      frames.forEach((z, i) => {
        const s = focal / z;
        const left = cx + (-0.92 - pointer.x * 0.16) * s + px;
        const right = cx + (0.92 - pointer.x * 0.16) * s + px;
        const top = horizon - 0.56 * s + pointer.y * 6 + scrollShift * (1 / z);
        const bottom = horizon + camH * s + pointer.y * 6 + scrollShift * (1 / z);
        ctx.strokeStyle = i % 2 === 0
          ? 'rgba(229, 181, 103, .085)'
          : 'rgba(255, 255, 255, .055)';
        ctx.strokeRect(left, top, right - left, bottom - top);
      });

      /* Orbes bokeh */
      ctx.globalCompositeOperation = 'lighter';
      orbs.forEach(orb => {
        const driftX = Math.sin(t * orb.speed + orb.phase) * 26 * orb.depth;
        const driftY = Math.cos(t * orb.speed * .8 + orb.phase) * 20 * orb.depth;
        const x = orb.x * width + driftX + pointer.x * 24 * orb.depth;
        const y = orb.y * height + driftY + pointer.y * 14 * orb.depth;
        const r = orb.size * (1 + Math.sin(t * .4 + orb.phase) * .12);

        const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
        if (orb.amber) {
          gradient.addColorStop(0, 'rgba(229, 181, 103, ' + orb.alpha.toFixed(3) + ')');
          gradient.addColorStop(.4, 'rgba(229, 181, 103, ' + (orb.alpha * .35).toFixed(3) + ')');
        } else {
          gradient.addColorStop(0, 'rgba(244, 244, 246, ' + (orb.alpha * .7).toFixed(3) + ')');
          gradient.addColorStop(.4, 'rgba(244, 244, 246, ' + (orb.alpha * .22).toFixed(3) + ')');
        }
        gradient.addColorStop(1, 'rgba(229, 181, 103, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalCompositeOperation = 'source-over';
    }

    function loop(now) {
      if (!running) return;
      pointer.x += (target.x - pointer.x) * 0.05;
      pointer.y += (target.y - pointer.y) * 0.05;
      draw(now - startTime);
      rafId = window.requestAnimationFrame(loop);
    }

    function start() {
      if (running || reduceMotion.matches || !visible) return;
      running = true;
      startTime = performance.now() - 1000;
      rafId = window.requestAnimationFrame(loop);
    }

    function stop() {
      running = false;
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = 0;
    }

    hero.addEventListener('pointermove', event => {
      const rect = hero.getBoundingClientRect();
      target.x = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
      target.y = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
    }, { passive: true });

    hero.addEventListener('pointerleave', () => {
      target.x = 0;
      target.y = 0;
    });

    if ('IntersectionObserver' in window) {
      const heroObserver = new IntersectionObserver(entries => {
        visible = entries[0].isIntersecting;
        if (visible) start();
        else stop();
      }, { threshold: 0.02 });
      heroObserver.observe(hero);
    }

    let resizeTimer = 0;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resize();
        if (reduceMotion.matches) draw(0);
      }, 120);
    }, { passive: true });

    if (typeof reduceMotion.addEventListener === 'function') {
      reduceMotion.addEventListener('change', () => {
        if (reduceMotion.matches) {
          stop();
          pointer.x = 0;
          pointer.y = 0;
          draw(0);
        } else {
          start();
        }
      });
    }

    resize();
    if (reduceMotion.matches) draw(0);
    else start();
  }
})();
