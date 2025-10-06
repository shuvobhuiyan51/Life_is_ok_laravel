(function setupPreloader(){
  const overlay = document.createElement('div');
  overlay.id = 'preloader';
  // Place brand icon centered inside the spinner circle
  overlay.innerHTML = '<div class="spinner"><div class="logo"></div></div><div class="text">Loading…</div>';
  // wait for body to exist (script at end of body, but guard anyway)
  const attach = () => { document.body.appendChild(overlay); document.body.classList.add('no-scroll'); };
  if (document.body) attach(); else document.addEventListener('DOMContentLoaded', attach);
  const start = Date.now();
  const hide = () => {
    const elapsed = Date.now() - start; const min = 300; // minimum display time
    setTimeout(() => {
      overlay.classList.add('hidden');
      document.body.classList.remove('no-scroll');
      setTimeout(() => overlay.remove(), 420);
    }, Math.max(0, min - elapsed));
  };
  if (document.readyState === 'complete') hide(); else window.addEventListener('load', hide);
})();

document.addEventListener('DOMContentLoaded', () => {
  // Accessible announcer + toast helpers
  const ensureAnnouncer = () => {
    let el = document.getElementById('ariaAnnouncer');
    if (!el) {
      el = document.createElement('div');
      el.id = 'ariaAnnouncer';
      el.className = 'visually-hidden';
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    return el;
  };
  const announce = (msg) => { const el = ensureAnnouncer(); el.textContent = ''; setTimeout(() => { el.textContent = msg; }, 10); };
  const ensureToastContainer = () => {
    let c = document.querySelector('.toast-container');
    if (!c) {
      c = document.createElement('div');
      c.className = 'toast-container position-fixed bottom-0 end-0 p-3';
      c.style.zIndex = 2000;
      document.body.appendChild(c);
    }
    return c;
  };
  const showToast = (message, variant = 'success') => {
    const container = ensureToastContainer();
    const el = document.createElement('div');
    el.className = `toast align-items-center text-bg-${variant} border-0`;
    el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite'); el.setAttribute('aria-atomic', 'true');
    el.innerHTML = `<div class="d-flex"><div class="toast-body">${message}</div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button></div>`;
    container.appendChild(el);
    try { bootstrap.Toast.getOrCreateInstance(el, { delay: 2200 }).show(); } catch {}
    setTimeout(() => el.remove(), 2600);
  };
  const sidebar = document.getElementById('sidebar');
  const sidebarBackdrop = document.createElement('div');
  sidebarBackdrop.className = 'offcanvas-backdrop fade';

  const openSidebar = () => {
    sidebar.classList.add('show');
    document.body.appendChild(sidebarBackdrop);
    setTimeout(() => sidebarBackdrop.classList.add('show'), 10);
  };

  const closeSidebar = () => {
    sidebar.classList.remove('show');
    sidebarBackdrop.classList.remove('show');
    setTimeout(() => {
      if (sidebarBackdrop.parentNode === document.body) {
        document.body.removeChild(sidebarBackdrop);
      }
    }, 200);
  };

  document.querySelectorAll('[data-toggle="sidebar"]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      if (sidebar.classList.contains('show')) {
        closeSidebar();
      } else {
        openSidebar();
      }
    });
  });

  sidebarBackdrop.addEventListener('click', closeSidebar);

  // Previously applied 'sidebar-sky' class for frosted variant; rolled back per request.

  // Ensure Tasks section exists in sidebar
  (function ensureTasksSection() {
    const nav = document.querySelector('#sidebar nav');
    if (!nav) return;
    const hasBoard = nav.querySelector('a[href="tasks-board.html"]');
    if (!hasBoard) {
      const heading = document.createElement('div');
      heading.className = 'sidebar-heading';
      heading.textContent = 'Tasks';
      const board = document.createElement('a');
      board.className = 'nav-link';
      board.href = 'tasks-board.html';
      board.innerHTML = '<i class="bi bi-kanban"></i>Task Board';
      const cal = document.createElement('a');
      cal.className = 'nav-link';
      cal.href = 'tasks-calendar.html';
      cal.innerHTML = '<i class="bi bi-calendar-event"></i>Task Calendar';
      nav.appendChild(heading);
      nav.appendChild(board);
      nav.appendChild(cal);
    }
  })();

  // Mark active link by pathname (ignores query/hash)
  const curr = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('#sidebar .nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === curr) link.classList.add('active');
    // On small screens, auto-close after navigation click
    link.addEventListener('click', () => {
      if (window.innerWidth < 992) closeSidebar();
    });
  });

  // Add colorful gradient icons to sidebar
  document.querySelectorAll('#sidebar .nav-link i').forEach(i => i.classList.add('icon-gradient'));

  // ===== Theme Toggle (Light/Dark) =====
  const applyTheme = (mode) => {
    document.documentElement.setAttribute('data-theme', mode);
    localStorage.setItem('theme', mode);
    const btn = document.getElementById('themeToggle');
    if (btn) btn.innerHTML = mode === 'dark' ? '<i class="bi bi-sun"></i>' : '<i class="bi bi-moon"></i>';
  };
  const initTheme = () => {
    const stored = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(stored || (prefersDark ? 'dark' : 'light'));
  };
  const ensureToggleButton = () => {
    const bar = document.querySelector('.topbar .container-fluid .d-flex.align-items-center.justify-content-between');
    const rightGroup = bar?.lastElementChild;
    if (!rightGroup || document.getElementById('themeToggle')) return;
    const btn = document.createElement('button');
    btn.id = 'themeToggle';
    btn.className = 'btn btn-outline-secondary btn-sm';
    btn.title = 'Toggle theme';
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
    rightGroup.prepend(btn);
  };
  ensureToggleButton();
  initTheme();

  // ===== Style Variant Toggle (Glass / Material) =====
  const applyStyle = (style) => {
    if (style === 'material') {
      document.documentElement.setAttribute('data-style', 'material');
    } else {
      document.documentElement.removeAttribute('data-style');
      style = 'glass';
    }
    localStorage.setItem('style', style);
    const btn = document.getElementById('styleToggle');
    if (btn) btn.innerHTML = style === 'material' ? '<i class="bi bi-gem"></i>' : '<i class="bi bi-droplet"></i>';
    if (btn) btn.title = style === 'material' ? 'Switch to Glass style' : 'Switch to Material style';
  };
  const initStyle = () => {
    const stored = localStorage.getItem('style');
    if (stored) { applyStyle(stored); return; }
    const theme = document.documentElement.getAttribute('data-theme') || 'light';
    // Prefer Material in dark by default for stronger contrast
    applyStyle(theme === 'dark' ? 'material' : 'glass');
  };
  const ensureStyleToggleButton = () => {
    const bar = document.querySelector('.topbar .container-fluid .d-flex.align-items-center.justify-content-between');
    const rightGroup = bar?.lastElementChild;
    if (!rightGroup || document.getElementById('styleToggle')) return;
    const btn = document.createElement('button');
    btn.id = 'styleToggle';
    btn.className = 'btn btn-outline-secondary btn-sm';
    btn.title = 'Switch UI style';
    btn.addEventListener('click', () => {
      const current = localStorage.getItem('style') || 'glass';
      applyStyle(current === 'material' ? 'glass' : 'material');
    });
    rightGroup.prepend(btn);
  };
  ensureStyleToggleButton();
  initStyle();

  // Global Notifications (icon + dropdown injected on all pages)
  (function ensureNotificationsUI(){
    const rightGroup = document.querySelector('.topbar .container-fluid .d-flex.align-items-center.justify-content-between > .d-flex.align-items-center.gap-3');
    if (!rightGroup || document.getElementById('notifToggle')) return;

    const wrap = document.createElement('div');
    wrap.className = 'dropdown me-1';
    wrap.innerHTML = `
      <button class="btn btn-outline-secondary btn-sm position-relative" id="notifToggle" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false" aria-label="Notifications">
        <i class="bi bi-bell"></i>
        <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" id="notifCount">3</span>
      </button>
      <div class="dropdown-menu dropdown-menu-end p-0 shadow md-elev-3 notif-menu" aria-labelledby="notifToggle">
        <div class="p-3 border-bottom d-flex align-items-center justify-content-between">
          <span class="fw-semibold">Notifications</span>
          <button class="btn btn-sm btn-outline-secondary" id="notifClear">Clear</button>
        </div>
        <div class="list-group list-group-flush" id="notifList">
          <a href="#" class="list-group-item list-group-item-action d-flex align-items-start gap-2">
            <i class="bi bi-shield-check text-success mt-1"></i>
            <div>
              <div class="fw-semibold">2FA enabled for Nora</div>
              <small class="text-muted">Just now · Security</small>
            </div>
          </a>
          <a href="#" class="list-group-item list-group-item-action d-flex align-items-start gap-2">
            <i class="bi bi-exclamation-triangle text-warning mt-1"></i>
            <div>
              <div class="fw-semibold">Suspicious sign-in blocked</div>
              <small class="text-muted">8m ago · IP 77.12.91.32</small>
            </div>
          </a>
          <a href="#" class="list-group-item list-group-item-action d-flex align-items-start gap-2">
            <i class="bi bi-receipt text-primary mt-1"></i>
            <div>
              <div class="fw-semibold">Invoice INV-921 paid</div>
              <small class="text-muted">2h ago · Billing</small>
            </div>
          </a>
        </div>
      </div>`;
    rightGroup.prepend(wrap);

    // Clear notifications
    const clearBtn = wrap.querySelector('#notifClear');
    const list = wrap.querySelector('#notifList');
    const count = wrap.querySelector('#notifCount');
    clearBtn.addEventListener('click', () => {
      list.innerHTML = '<div class="empty">You are all caught up ✨</div>';
      count.textContent = '0';
      count.classList.add('bg-secondary');
    });
  })();

  // Apply Material look variant by default
  document.documentElement.setAttribute('data-style', 'material');
  // Opt into extra rounded style
  document.documentElement.setAttribute('data-round', 'xl');

  // Close with ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSidebar();
  });

  // Ensure proper state when resizing between breakpoints
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 992) {
      // Remove mobile backdrop if any
      sidebar.classList.remove('show');
      sidebarBackdrop.classList.remove('show');
      if (sidebarBackdrop.parentNode === document.body) {
        document.body.removeChild(sidebarBackdrop);
      }
    }
  });

  // Inject mobile bottom tabbar (hidden on lg and above via Bootstrap)
  const buildMobileTabbar = () => {
    if (document.querySelector('.mobile-tabbar')) return; // already exists
    const nav = document.createElement('nav');
    nav.className = 'mobile-tabbar d-lg-none';
    nav.setAttribute('role', 'navigation');
    nav.setAttribute('aria-label', 'Bottom');

    nav.innerHTML = `
      <a class="tab-item" href="index.html">
        <i class="bi bi-house"></i>
        <span>Home</span>
      </a>
      <a class="tab-item" href="categories-tags.html">
        <i class="bi bi-grid"></i>
        <span>Categories</span>
      </a>
      <a class="fab" href="content-editor.html" aria-label="Create">
        <i class="bi bi-bag"></i>
      </a>
      <a class="tab-item" href="notifications.html">
        <i class="bi bi-heart"></i>
        <span>Wishlist</span>
      </a>
      <a class="tab-item menu-tab" href="#" aria-label="Menus">
        <i class="bi bi-list"></i>
        <span>Menus</span>
      </a>`;
    document.body.appendChild(nav);

    // Active state by pathname
    const curr = window.location.pathname.split('/').pop() || 'index.html';
    nav.querySelectorAll('.tab-item').forEach(a => {
      if (a.getAttribute('href') === curr) a.classList.add('active');
    });

    // Open sidebar when tapping Menus
    const menuBtn = nav.querySelector('.menu-tab');
    if (menuBtn) {
      menuBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (sidebar.classList.contains('show')) {
          closeSidebar();
        } else {
          openSidebar();
        }
      });
    }
  };

  buildMobileTabbar();

  // ===== Module Switcher =====
  const modules = [
    { key: 'hrm', name: 'HRM', colors: ['#2563eb', '#22d3ee'], icon: 'bi-people', hint: 'Teams & payroll' },
    { key: 'accounting', name: 'Accounting', colors: ['#0ea5e9', '#38bdf8'], icon: 'bi-cash-coin', hint: 'Ledger & invoices' },
    { key: 'pos', name: 'POS', colors: ['#f97316', '#fb923c'], icon: 'bi-upc-scan', hint: 'Point of sale' },
    { key: 'inventory', name: 'Inventory', colors: ['#10b981', '#34d399'], icon: 'bi-box-seam', hint: 'Stock & warehouses' },
    { key: 'crm', name: 'CRM', colors: ['#8b5cf6', '#6366f1'], icon: 'bi-bar-chart', hint: 'Leads & pipelines' },
    { key: 'projects', name: 'Projects', colors: ['#06b6d4', '#3b82f6'], icon: 'bi-kanban', hint: 'Tasks & sprints' },
  ];

  const defaultModule = 'hrm';
  const getActiveModule = () => localStorage.getItem('activeModule') || defaultModule;

  const applyModuleTheme = (key) => {
    const mod = modules.find(m => m.key === key) || modules[0];
    // Update CSS variables to re-theme gradient/primary
    document.documentElement.style.setProperty('--brand-700', mod.colors[0]);
    document.documentElement.style.setProperty('--brand-400', mod.colors[1]);
    document.documentElement.style.setProperty('--primary-color', mod.colors[0]);
    document.documentElement.style.setProperty('--gradient', `linear-gradient(135deg, ${mod.colors[0]} 0%, ${mod.colors[1]} 100%)`);
    // Update topbar pill text
    const pill = document.querySelector('.module-pill .name');
    if (pill) pill.textContent = mod.name;
    const dot = document.querySelector('.module-pill .dot');
    if (dot) dot.style.background = `linear-gradient(135deg, ${mod.colors[0]}, ${mod.colors[1]})`;
  };

  const buildModuleModal = () => {
    if (document.getElementById('moduleModal')) return;
    const modal = document.createElement('div');
    modal.className = 'modal fade module-modal';
    modal.id = 'moduleModal';
    modal.tabIndex = -1;
    modal.innerHTML = `
      <div class="modal-dialog modal-dialog-centered modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Switch Module</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <div class="module-grid">
              ${modules.map(m => `
                <button type="button" class="module-card" data-module="${m.key}">
                  <span class="icon"><i class="bi ${m.icon}"></i></span>
                  <span>
                    <div class="title">${m.name}</div>
                    <div class="hint">${m.hint}</div>
                  </span>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      </div>`;
    document.body.appendChild(modal);

    // Set active state and handlers
    const setActiveOnCards = () => {
      const current = getActiveModule();
      modal.querySelectorAll('.module-card').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.module === current);
      });
    };
    setActiveOnCards();

    modal.addEventListener('click', (e) => {
      const target = e.target.closest('.module-card');
      if (!target) return;
      const key = target.dataset.module;
      localStorage.setItem('activeModule', key);
      applyModuleTheme(key);
      setActiveOnCards();
      const m = bootstrap.Modal.getOrCreateInstance(modal);
      m.hide();
    });
  };

  const injectModuleButton = () => {
    // Find right-side action container in topbar
    const bar = document.querySelector('.topbar .container-fluid .d-flex.align-items-center.justify-content-between');
    if (!bar) return;
    const right = bar.lastElementChild;
    if (!right || right.querySelector('.module-switcher')) return;

    const group = document.createElement('div');
    group.className = 'd-flex align-items-center gap-2 module-switcher';

    const pill = document.createElement('span');
    pill.className = 'module-pill';
    pill.innerHTML = '<span class="dot"></span><span class="name"></span>';

    const btn = document.createElement('button');
    btn.className = 'btn btn-outline-secondary btn-sm';
    btn.innerHTML = '<i class="bi bi-grid-3x3-gap"></i> Switch';
    btn.addEventListener('click', () => {
      const element = document.getElementById('moduleModal');
      if (!element) return;
      bootstrap.Modal.getOrCreateInstance(element).show();
    });

    group.appendChild(pill);
    group.appendChild(btn);
    right.prepend(group);
  };

  buildModuleModal();
  injectModuleButton();
  applyModuleTheme(getActiveModule());

  // ===== Decorative helpers =====
  // Scroll reveal for cards and stat tiles
  const revealTargets = document.querySelectorAll('.card, .stat-tile, main');
  revealTargets.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('show'); });
  }, { threshold: 0.08 });
  revealTargets.forEach(el => io.observe(el));

  // ===== Charts =====
  const loadScript = (src) => new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) { resolve(); return; }
    const s = document.createElement('script');
    s.src = src; s.async = true; s.onload = resolve; s.onerror = reject;
    document.head.appendChild(s);
  });

  const cssVar = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

  const renderCharts = async () => {
    const targets = document.querySelectorAll('.placeholder-chart');
    if (!targets.length) return;
    try {
      await loadScript('https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js');
    } catch (e) {
      console.warn('Chart.js failed to load:', e);
      return;
    }

    targets.forEach((el, idx) => {
      el.classList.add('rendered');
      const canvas = document.createElement('canvas');
      canvas.height = 160; // ensure reasonable height
      el.innerHTML = '';
      el.appendChild(canvas);

      const ctx = canvas.getContext('2d');
      const brandA = cssVar('--brand-700') || '#1b67cf';
      const brandB = cssVar('--brand-400') || '#1fb6e6';
      const grad = ctx.createLinearGradient(0, 0, 0, 180);
      grad.addColorStop(0, `${brandB}55`);
      grad.addColorStop(1, `${brandB}05`);

      // Chart type by class
      if (el.classList.contains('chart-gauge')) {
        // semi-doughnut gauge
        new Chart(ctx, {
          type: 'doughnut',
          data: { labels:['Score','Rest'], datasets:[{ data:[72, 28], backgroundColor:[brandA, '#eef2f7'], borderWidth:0, circumference: 180, rotation:270, cutout: '70%' }] },
          options: { responsive:true, plugins:{ legend:{ display:false } } }
        });
        return;
      }

      if (el.classList.contains('chart-sparkline')) {
        const labels = Array.from({ length: 20 }, (_, i) => i+1);
        const base = Array.from({ length: 20 }, (_, i) => Math.round(10 + 8 * Math.sin((i/8) + (idx*0.8)) + (Math.random()*3)));
        new Chart(ctx, {
          type:'line',
          data:{ labels, datasets:[{ data: base, borderColor: brandA, backgroundColor: grad, fill:true, tension:.35, pointRadius:0, borderWidth:2 }] },
          options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ display:false } }, scales:{ x:{ display:false }, y:{ display:false } } }
        });
        return;
      }

      if (el.classList.contains('chart-mini-bars')) {
        const labels = Array.from({ length: 6 }, (_, i) => i+1);
        const base = Array.from({ length: 6 }, () => Math.round(20 + Math.random()*60));
        new Chart(ctx, {
          type:'bar',
          data:{ labels, datasets:[{ data: base, backgroundColor: brandB+'aa', borderRadius: 10 }] },
          options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ display:false } }, scales:{ x:{ display:false }, y:{ display:false } } }
        });
        return;
      }

      const labels = Array.from({ length: 12 }, (_, i) => ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][i]);
      const base = Array.from({ length: 12 }, (_, i) => Math.round(40 + 20 * Math.sin((i/12) * Math.PI * 2 + idx)));
      new Chart(ctx, {
        type: 'line',
        data: { labels, datasets: [ { label:'Trend', data: base, borderColor: brandA, backgroundColor: grad, fill:true, tension:.35, pointRadius:0 } ] },
        options: { responsive:true, maintainAspectRatio:false, plugins:{ legend:{ display:false }}, scales:{ y:{ grid:{ color:'#eef2f7' }}, x:{ grid:{ display:false } } } }
      });
    });
  };

  renderCharts();

  // Shimmer on placeholders
  document.querySelectorAll('.placeholder-empty, .placeholder-table').forEach(el => el.classList.add('shimmer'));

  // Add decorative illustration to empty placeholders
  document.querySelectorAll('.placeholder-empty').forEach(el => el.classList.add('has-illustration'));

  // Ripple on interactive elements
  const rippleTargets = document.body;
  rippleTargets.addEventListener('pointerdown', (e) => {
    const el = e.target.closest('.btn, .list-group-item-action, .module-card, #sidebar .nav-link');
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.2;
    const wave = document.createElement('span');
    wave.className = 'ripple-wave';
    const x = e.clientX - rect.left; const y = e.clientY - rect.top;
    wave.style.setProperty('--ripple-size', size + 'px');
    wave.style.setProperty('--ripple-x', x + 'px');
    wave.style.setProperty('--ripple-y', y + 'px');
    // Material-like ink color
    const isPrimary = el.classList.contains('btn-primary');
    const rootStyles = getComputedStyle(document.documentElement);
    const ink = isPrimary ? 'rgba(255,255,255,.45)' : (rootStyles.getPropertyValue('--md-primary') || rootStyles.getPropertyValue('--brand-700') || '#1b67cf');
    wave.style.setProperty('--ripple-color', ink.trim());
    el.style.position = getComputedStyle(el).position === 'static' ? 'relative' : getComputedStyle(el).position;
    el.appendChild(wave);
    setTimeout(() => wave.remove(), 650);
  });

  // Subtle tilt on stat tiles (desktop only)
  if (window.matchMedia('(hover:hover)').matches) {
    document.querySelectorAll('.stat-tile').forEach(tile => {
      tile.addEventListener('mousemove', (e) => {
        const r = tile.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        tile.style.transform = `perspective(700px) rotateX(${(-py*4).toFixed(2)}deg) rotateY(${(px*4).toFixed(2)}deg)`;
      });
      tile.addEventListener('mouseleave', () => { tile.style.transform = ''; });
    });
  }

  // Colorful icons: add gradient text to common inline icons
  document.querySelectorAll('.list-group-item i.bi, .card i.bi, .stat-tile i.bi').forEach(i => {
    i.classList.add('text-gradient');
  });

  // ===== Copy to clipboard for elements with [data-copy] =====
  document.body.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const targetSel = btn.getAttribute('data-copy-target');
    let src = null;
    if (targetSel) src = document.querySelector(targetSel);
    if (!src) {
      // try immediate previous sibling input
      const prev = btn.previousElementSibling;
      if (prev && (prev.tagName === 'INPUT' || prev.tagName === 'TEXTAREA')) src = prev;
    }
    if (!src) return;
    try {
      await navigator.clipboard?.writeText(src.value || src.textContent || '');
    } catch {
      const area = document.createElement('textarea');
      area.value = src.value || src.textContent || '';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
    }
    const original = btn.innerHTML;
    btn.innerHTML = '<i class="bi bi-check2"></i> Copied';
    btn.disabled = true;
    setTimeout(() => { btn.innerHTML = original; btn.disabled = false; }, 1200);
    showToast('Copied to clipboard', 'success');
    announce('Copied to clipboard');
  });

  // ===== OTP segmented inputs behavior =====
  const otpContainers = document.querySelectorAll('.otp-inputs');
  otpContainers.forEach(container => {
    const inputs = Array.from(container.querySelectorAll('input'));
    const focusNext = (i) => { if (i < inputs.length - 1) inputs[i+1].focus(); };
    const focusPrev = (i) => { if (i > 0) inputs[i-1].focus(); };
    inputs.forEach((inp, idx) => {
      inp.addEventListener('input', (ev) => {
        inp.value = inp.value.replace(/\D+/g, '').slice(0,1);
        if (inp.value) focusNext(idx);
        document.dispatchEvent(new Event('otp-changed'));
      });
      inp.addEventListener('keydown', (ev) => {
        if (ev.key === 'Backspace' && !inp.value) { ev.preventDefault(); focusPrev(idx); return; }
        if (ev.key === 'ArrowLeft') { ev.preventDefault(); focusPrev(idx); return; }
        if (ev.key === 'ArrowRight') { ev.preventDefault(); focusNext(idx); return; }
      });
      inp.addEventListener('paste', (ev) => {
        ev.preventDefault();
        const text = (ev.clipboardData || window.clipboardData).getData('text');
        const digits = (text || '').replace(/\D/g, '').slice(0, inputs.length).split('');
        digits.forEach((d, i) => { if (inputs[idx+i]) inputs[idx+i].value = d; });
        const last = Math.min(idx + digits.length, inputs.length - 1);
        inputs[last].focus();
        document.dispatchEvent(new Event('otp-changed'));
      });
    });
  });

  // ===== Two-Factor page UX helpers =====
  (function twoFactorUX() {
    const setupKeyInput = document.getElementById('setupKey');
    const addToApp = document.getElementById('addToApp');
    if (setupKeyInput && addToApp) {
      const secret = (setupKeyInput.value || '').replace(/\s+/g, '');
      const issuer = encodeURIComponent('Nebula Admin');
      const accountEl = document.querySelector('#sidebar .fw-semibold');
      const account = encodeURIComponent((accountEl?.textContent || 'Admin').trim());
      const label = `${issuer}:${account}`;
      const url = `otpauth://totp/${label}?secret=${secret}&issuer=${issuer}&algorithm=SHA1&digits=6&period=30`;
      addToApp.href = url;
      addToApp.addEventListener('click', () => {
        showToast('If nothing opens, scan the QR code.', 'info');
        announce('Authenticator deep link activated');
      });
    }

    // TOTP ring + countdown
    const ring = document.getElementById('totpRing');
    const leftEl = document.getElementById('totpLeft');
    if (ring && leftEl) {
      const tick = () => {
        const t = Math.floor(Date.now()/1000);
        const left = 30 - (t % 30);
        const deg = Math.round(((30-left)/30) * 360);
        ring.style.setProperty('--deg', deg + 'deg');
        leftEl.textContent = `${left}s left`;
      };
      tick();
      setInterval(tick, 1000);
    }

    // Verify & enable button state
    const btn = document.getElementById('enable2FABtn');
    const otpInputs = document.querySelectorAll('.otp-inputs input');
    const getOtp = () => Array.from(otpInputs).map(i => i.value).join('');
    const updateBtn = () => { if (btn) btn.disabled = getOtp().length !== 6; };
    document.addEventListener('otp-changed', updateBtn);
    updateBtn();
    btn?.addEventListener('click', () => {
      btn.disabled = true;
      const html = btn.innerHTML;
      btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Verifying…';
      setTimeout(() => {
        btn.innerHTML = '<i class="bi bi-check2-circle"></i> Enabled';
        btn.classList.remove('btn-primary');
        btn.classList.add('btn-success');
        showToast('Two‑factor authentication enabled', 'success');
        announce('Two factor authentication enabled');
      }, 900);
    });

    // Backup code actions
    const grid = document.getElementById('backupCodes');
    const codes = () => Array.from(grid?.querySelectorAll('code') || []).map(c => c.textContent.trim());
    const regen = () => {
      const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
      const rnd = (len) => Array.from({length: len}, () => alphabet[Math.floor(Math.random()*alphabet.length)]).join('');
      const make = () => `${rnd(4)}‑${rnd(4)}`; // using U+2011 non-breaking hyphen visually similar to U+2011? We'll keep current char
      if (!grid) return; grid.innerHTML = Array.from({length:6}, () => `<code>${make()}</code>`).join('');
    };
    document.addEventListener('click', (e) => {
      const a = e.target.closest('[data-action]');
      if (!a) return;
      const act = a.getAttribute('data-action');
      if (act === 'regen-codes') { regen(); showToast('Backup codes regenerated', 'warning'); announce('Backup codes regenerated'); }
      if (act === 'download-codes') {
        const txt = ['Nebula Admin backup codes', ''].concat(codes()).join('\n');
        const blob = new Blob([txt], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a'); link.href = url; link.download = 'backup-codes.txt';
        document.body.appendChild(link); link.click(); link.remove(); URL.revokeObjectURL(url);
        showToast('Backup codes downloaded', 'success'); announce('Backup codes downloaded');
      }
      if (act === 'print-codes') {
        const w = window.open('', '_blank');
        if (w) {
          w.document.write(`<title>Backup Codes</title><pre style="font:14px/1.5 ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace; padding:16px;">Nebula Admin backup codes\n\n${codes().join('\n')}</pre>`);
          w.document.close();
          w.focus(); w.print(); setTimeout(() => w.close(), 250);
          showToast('Print dialog opened', 'info'); announce('Print dialog opened');
        }
      }
      if (act === 'mask-codes') {
        if (!grid) return;
        const on = grid.classList.toggle('blurred');
        a.innerHTML = on ? '<i class="bi bi-eye"></i> Reveal' : '<i class="bi bi-eye-slash"></i> Hide';
        announce(on ? 'Backup codes hidden' : 'Backup codes shown');
      }
    });

    // Tooltips
    try { document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(el => bootstrap.Tooltip.getOrCreateInstance(el)); } catch {}
  })();

  // Enhance bottom sidebar block: show user name + Settings + Logout
  (function enhanceSidebarUser() {
    const container = document.querySelector('#sidebar .mt-auto');
    if (!container || container.dataset.enhanced === '1') return;
    container.dataset.enhanced = '1';

    const originalImg = container.querySelector('img');
    const nameEl = container.querySelector('.fw-semibold');
    const roleEl = container.querySelector('.text-white-50, .text-muted');
    const name = nameEl ? nameEl.textContent.trim() : 'Administrator';
    const role = roleEl ? roleEl.textContent.trim() : 'Signed in';
    const src  = originalImg ? originalImg.getAttribute('src') : 'https://avatars.dicebear.com/api/initials/AD.svg';

    container.classList.remove('border-top','border-light-subtle','small','px-4','py-4');
    container.innerHTML = `
      <div class="sidebar-profile">
        <div class="d-flex align-items-center">
          <img class="avatar" src="${src}" alt="${name}">
          <div class="ms-3 flex-grow-1">
            <div class="name">${name}</div>
            <div class="role small">${role}</div>
          </div>
          <div class="actions d-flex gap-1">
            <a class="btn btn-icon" href="general-settings.html" title="Settings"><i class="bi bi-gear"></i></a>
            <a class="btn btn-icon" href="auth-login.html" title="Logout"><i class="bi bi-box-arrow-right"></i></a>
          </div>
        </div>
      </div>`;
  })();

  // ===== Tasks: Kanban drag & drop =====
  (function kanban() {
    const cols = document.querySelectorAll('.kanban-col .col-body');
    if (!cols.length) return;
    document.querySelectorAll('.task-card').forEach(card => {
      card.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', card.dataset.id || '');
        setTimeout(() => card.classList.add('opacity-50'))
      });
      card.addEventListener('dragend', () => card.classList.remove('opacity-50'));
    });
    cols.forEach(body => {
      body.addEventListener('dragover', (e) => { e.preventDefault(); body.parentElement.classList.add('drag-over'); });
      body.addEventListener('dragleave', () => body.parentElement.classList.remove('drag-over'));
      body.addEventListener('drop', (e) => {
        e.preventDefault();
        body.parentElement.classList.remove('drag-over');
        const id = e.dataTransfer.getData('text/plain');
        const card = document.querySelector(`.task-card[data-id="${id}"]`);
        if (card) body.appendChild(card);
      });
    });
  })();

  // ===== Tasks: Calendar renderer =====
  (function calendar() {
    const grid = document.getElementById('cal-grid');
    if (!grid) return;
    const title = document.getElementById('cal-title');
    const prev = document.querySelector('[data-cal-prev]');
    const next = document.querySelector('[data-cal-next]');
    let cur = new Date();
    cur.setDate(1);

    const events = [
      { date: 3, label: 'Wireframes', cls: 'event-mint' },
      { date: 7, label: 'API spec', cls: 'event-lav' },
      { date: 11, label: 'Review', cls: 'event-sky' },
      { date: 15, label: 'Prototype', cls: 'event-mint' },
      { date: 21, label: 'QA pass', cls: 'event-lav' },
      { date: 27, label: 'Release', cls: 'event-sky' },
    ];

    const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

    function render() {
      grid.innerHTML = '';
      title.textContent = cur.toLocaleString(undefined, { month: 'long', year: 'numeric' });

      // header row
      dayNames.forEach(d => {
        const c = document.createElement('div');
        c.className = 'cell fw-semibold text-slate-600';
        c.textContent = d;
        c.style.minHeight = '42px';
        grid.appendChild(c);
      });

      const firstDay = new Date(cur.getFullYear(), cur.getMonth(), 1).getDay();
      const daysInMonth = new Date(cur.getFullYear(), cur.getMonth()+1, 0).getDate();
      const totalCells = Math.ceil((firstDay + daysInMonth) / 7) * 7;

      for (let i=0; i<totalCells; i++) {
        const dayNum = i - firstDay + 1;
        const cell = document.createElement('div');
        cell.className = 'cell';
        if (dayNum > 0 && dayNum <= daysInMonth) {
          const dEl = document.createElement('div'); dEl.className = 'day'; dEl.textContent = dayNum; cell.appendChild(dEl);
          // events for that day
          events.filter(e => e.date === dayNum).forEach(ev => {
            const eDiv = document.createElement('div'); eDiv.className = `event ${ev.cls}`; eDiv.textContent = ev.label; cell.appendChild(eDiv);
          });
        } else {
          cell.style.background = '#fafafa';
        }
        grid.appendChild(cell);
      }
    }

    prev?.addEventListener('click', () => { cur.setMonth(cur.getMonth()-1); render(); });
    next?.addEventListener('click', () => { cur.setMonth(cur.getMonth()+1); render(); });
    render();
  })();
});
