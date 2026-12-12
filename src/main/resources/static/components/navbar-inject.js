/**
 * ZAZZLE SALON — UNIVERSAL FLOATING ISLAND PILL NAVBAR INJECTOR
 * Works on file:// and HTTP. No fetch() needed.
 * Usage: place <div id="navbar-placeholder"></div> anywhere in <body>,
 *        then load this script: <script src="path/to/navbar-inject.js"></script>
 *
 * Active link detection is automatic based on the current filename and scroll position.
 */
(function () {

  /* ── 1. Resolve the base path relative to THIS script's location ─── */
  const scriptSrc  = document.currentScript ? document.currentScript.src : '';
  let root = '';
  if (scriptSrc) {
    const parts = scriptSrc.split('?')[0].split('/');
    parts.pop();               // remove navbar-inject.js
    parts.pop();               // remove components/
    root = parts.join('/') + '/'; // absolute root URL
  }

  function rel(path) {
    return root + path;
  }

  /* ── 2. Detect current page for active-link highlighting ─────────── */
  const currentFile = window.location.pathname.split('/').pop().toLowerCase(); // e.g. "portfolio.html"

  function isActive(page) {
    if (page === 'work')        return currentFile === 'portfolio.html';
    if (page === 'appointment') return currentFile === 'appointment.html';
    if (page === 'home')        return currentFile === 'home.html' || currentFile === '' || currentFile === 'index.html';
    return false;
  }

  function a(page, label, href) {
    const active = isActive(page) ? ' active' : '';
    return `<li class="nav-pill-item"><a href="${href}" class="nav-pill-link nav-link${active}" data-page="${page}">${label}</a></li>`;
  }

  function da(label, href) {
    return `<li><a href="${href}" class="drawer-link">${label}</a></li>`;
  }

  /* ── 3. Build navbar HTML ─────────────────────────────────────────── */
  const homeUrl        = rel('home/home.html');
  const servicesUrl    = rel('home/home.html') + '#services';
  const portfolioUrl   = rel('home/home.html') + '#portfolio';
  const journalUrl     = rel('home/home.html') + '#journal';
  const aboutUrl       = rel('home/home.html') + '#about';
  const appointmentUrl = rel('appointment/appointment.html');

  const zTypoUrl       = rel('assets/logo-zazzle-transparent.png');

  const isApptActive = isActive('appointment') ? ' active' : '';

  const navHTML = `
<header class="dynamic-navbar" id="global-navbar">
  <div class="nav-container">

    <!-- Brand Logo Lockup (Left) -->
    <div class="nav-brand">
      <a href="${homeUrl}" class="brand-link" id="nav-brand-link">
        <img src="${zTypoUrl}" alt="ZAZZLE" class="nav-brand-typo">
      </a>
    </div>

    <!-- Right Floating Dock Lockup -->
    <div class="nav-dock-wrapper">
      
      <!-- 1. Left Globe Circle Capsule (With 270° Downward Radial Orbit Menu) -->
      <div class="nav-globe-pill" id="nav-globe-pill" title="Quick Services Menu" role="button" aria-expanded="false" tabindex="0">
        <span class="globe-circle-inner">
          <svg class="globe-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="2" y1="12" x2="22" y2="12"></line>
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
          </svg>
        </span>

        <!-- 270-Degree Downward Radial Orbit Container -->
        <div class="globe-radial-orbit-container" id="globe-services-menu" aria-hidden="true">
          <a href="${servicesUrl}" class="radial-service-pill radial-node-1" data-service="cut">
            <span class="service-num">01</span>
            <span class="service-name">PRECISION CUT</span>
            <span class="service-arrow">↗</span>
          </a>

          <a href="${servicesUrl}" class="radial-service-pill radial-node-2" data-service="colour">
            <span class="service-num">02</span>
            <span class="service-name">BALAYAGE & COLOUR</span>
            <span class="service-arrow">↗</span>
          </a>

          <a href="${servicesUrl}" class="radial-service-pill radial-node-3" data-service="treatments">
            <span class="service-num">03</span>
            <span class="service-name">KERATIN & BOTOX</span>
            <span class="service-arrow">↗</span>
          </a>

          <a href="${servicesUrl}" class="radial-service-pill radial-node-4" data-service="scalp">
            <span class="service-num">04</span>
            <span class="service-name">SCALP REVITALIZING</span>
            <span class="service-arrow">↗</span>
          </a>

          <a href="${servicesUrl}" class="radial-service-pill radial-node-5" data-service="styling">
            <span class="service-num">05</span>
            <span class="service-name">EDITORIAL STYLING</span>
            <span class="service-arrow">↗</span>
          </a>
        </div>
      </div>

      <!-- 2. Middle Navigation Links Capsule -->
      <nav class="nav-pill-bar" id="nav-menu" aria-label="Main Navigation">
        <ul class="nav-pill-links nav-link-list">
          ${a('home',     'Home',        homeUrl)}
          <li class="nav-pill-divider"></li>
          ${a('services', 'Services',    servicesUrl)}
          <li class="nav-pill-divider"></li>
          ${a('work',     'Work',        portfolioUrl)}
          <li class="nav-pill-divider"></li>
          ${a('journal',  'The Journal', journalUrl)}
          <li class="nav-pill-divider"></li>
          ${a('about',    'About',       aboutUrl)}
        </ul>
      </nav>

      <!-- 3. Connected Action Capsule Button -->
      <a href="${appointmentUrl}" class="nav-pill-cta${isApptActive}" id="nav-book-cta">
        <span>Book Appointment</span>
        <span class="cta-arrow">↗</span>
      </a>

      <!-- Hamburger Button (Mobile / Tablet) -->
      <button class="nav-hamburger" id="nav-hamburger"
              aria-label="Toggle Mobile Navigation" aria-expanded="false">
        <span class="hamburger-line line-1"></span>
        <span class="hamburger-line line-2"></span>
        <span class="hamburger-line line-3"></span>
      </button>
    </div>

  </div>

  <!-- Mobile Drawer -->
  <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
    <div class="drawer-content">
      <ul class="drawer-links">
        ${da('Home',         homeUrl)}
        ${da('Services',     servicesUrl)}
        ${da('Work',         portfolioUrl)}
        ${da('The Journal',  journalUrl)}
        ${da('About',        aboutUrl)}
      </ul>
      <div class="drawer-footer">
        <a href="${appointmentUrl}" class="drawer-cta-btn">Book Appointment ↗</a>
        <p class="drawer-meta">© 2026 ZAZZLE SALON • HAUTE COIFFURE</p>
      </div>
    </div>
  </div>
</header>
`;

  /* ── 4. Inject into placeholder ───────────────────────────────────── */
  function inject() {
    const placeholder = document.getElementById('navbar-placeholder');
    if (placeholder) {
      placeholder.outerHTML = navHTML; // replace placeholder entirely
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inject);
  } else {
    inject();
  }

  /* ── 5. Wire up all interactivity ─────────────────────────────────── */
  function setupNavbar() {
    const navbar    = document.getElementById('global-navbar');
    const hamburger = document.getElementById('nav-hamburger');
    const drawer    = document.getElementById('mobile-drawer');

    if (!navbar) return;

    // Globe Radial Orbit Quick Services Menu Toggle
    const globePill = document.getElementById('nav-globe-pill');
    const globeMenu = document.getElementById('globe-services-menu');

    function toggleGlobeMenu(open) {
      if (!globePill || !globeMenu) return;
      const isOpen = open !== undefined ? open : !globeMenu.classList.contains('is-open');
      globeMenu.classList.toggle('is-open', isOpen);
      globePill.classList.toggle('is-active', isOpen);
      globePill.setAttribute('aria-expanded', String(isOpen));
      globeMenu.setAttribute('aria-hidden', String(!isOpen));
    }

    if (globePill && globeMenu) {
      globePill.addEventListener('click', function (e) {
        if (e.target.closest('.radial-service-pill')) return;
        e.stopPropagation();
        toggleGlobeMenu();
      });

      document.addEventListener('click', function (e) {
        if (globeMenu.classList.contains('is-open') && !globePill.contains(e.target)) {
          toggleGlobeMenu(false);
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && globeMenu.classList.contains('is-open')) {
          toggleGlobeMenu(false);
        }
      });

      globeMenu.querySelectorAll('.radial-service-pill').forEach(item => {
        item.addEventListener('click', function () {
          toggleGlobeMenu(false);
        });
      });
    }

    // Scroll: auto-hide on deep fast scroll down
    let lastScrollY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      navbar.classList.toggle('is-scrolled', y > 25);
      if (y <= 60) {
        navbar.classList.remove('is-hidden');
      } else if (y > lastScrollY + 8) {
        if (!drawer || !drawer.classList.contains('is-open')) navbar.classList.add('is-hidden');
      } else if (lastScrollY > y + 8) {
        navbar.classList.remove('is-hidden');
      }
      lastScrollY = Math.max(0, y);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Smooth scroll for on-page hash links
    document.querySelectorAll('.nav-link[href*="#"], .drawer-link[href*="#"], .radial-service-pill[href*="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        const hash = href.includes('#') ? '#' + href.split('#')[1] : null;
        if (!hash) return;
        let target = document.querySelector(hash);
        if (!target && (hash === '#work' || hash === '#portfolio')) {
          target = document.querySelector('#portfolio') || document.querySelector('#work') || document.querySelector('.the-work-section');
        }
        if (target) {
          e.preventDefault();
          const offset = navbar.offsetHeight || 64;
          window.scrollTo({ top: target.getBoundingClientRect().top + window.pageYOffset - offset, behavior: 'smooth' });
          if (drawer && drawer.classList.contains('is-open')) toggleDrawer(false);
        }
      });
    });

    // Hamburger drawer toggle
    function toggleDrawer(open) {
      if (!drawer || !hamburger) return;
      const isOpen = open !== undefined ? open : !drawer.classList.contains('is-open');
      drawer.classList.toggle('is-open', isOpen);
      hamburger.classList.toggle('is-active', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      drawer.setAttribute('aria-hidden', String(!isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    if (hamburger && drawer) {
      hamburger.addEventListener('click', e => { e.stopPropagation(); toggleDrawer(); });
      document.addEventListener('click', e => {
        if (drawer.classList.contains('is-open') && !drawer.contains(e.target) && !hamburger.contains(e.target)) {
          toggleDrawer(false);
        }
      });
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) toggleDrawer(false);
      });
      drawer.querySelectorAll('.drawer-link, .drawer-cta-btn').forEach(l => {
        l.addEventListener('click', () => toggleDrawer(false));
      });
    }

    // Scroll Spy for on-page sections (#hero, #services, #portfolio, #journal, #about)
    const navLinks = document.querySelectorAll('.nav-link');
    const trackedSections = document.querySelectorAll('section[id], div.hero-canvas, div.hero-stage');
    if (trackedSections.length > 0 && navLinks.length > 0) {
      const spyHandler = () => {
        const scrollPosition = window.scrollY + 120;
        let currentSectionId = '';

        trackedSections.forEach(section => {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          const id = section.getAttribute('id');
          if (id && scrollPosition >= top && scrollPosition < top + height) {
            currentSectionId = id;
          }
        });

        if (window.scrollY < 100) {
          currentSectionId = 'home';
        }

        if (currentSectionId) {
          let matchedLink = null;
          if (currentSectionId === 'home' || currentSectionId === 'hero') {
            matchedLink = Array.from(navLinks).find(l => {
              const page = l.getAttribute('data-page') || '';
              const href = l.getAttribute('href') || '';
              return page === 'home' || href.endsWith('/home.html') || href === 'home.html' || href === '#hero' || href === '#';
            });
          } else {
            matchedLink = Array.from(navLinks).find(l => {
              const href = l.getAttribute('href') || '';
              const page = l.getAttribute('data-page') || '';
              return href === `#${currentSectionId}` || href.endsWith(`#${currentSectionId}`) || page === currentSectionId;
            });
          }

          if (matchedLink) {
            navLinks.forEach(l => l.classList.remove('active'));
            matchedLink.classList.add('active');
          }
        }
      };

      window.addEventListener('scroll', spyHandler, { passive: true });
      spyHandler();
    }

    // Footer Newsletter Form -> Spring Boot API (/api/newsletter/subscribe)
    document.querySelectorAll('.footer-email-form').forEach(form => {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const emailInput = form.querySelector('.footer-email-input');
        const submitBtn = form.querySelector('.footer-email-btn');
        const statusEl = form.parentElement ? form.parentElement.querySelector('.footer-newsletter-status') : null;
        if (!emailInput) return;

        const email = emailInput.value.trim();
        if (!email) return;

        const cfg = window.ZAZZLE_CONFIG;
        if (!cfg || !cfg.isConfigured()) {
          if (statusEl) {
            statusEl.textContent = 'Newsletter service is currently unavailable. Please contact +91 88706 66677.';
            statusEl.className = 'footer-newsletter-status is-error';
          }
          return;
        }

        if (submitBtn) submitBtn.disabled = true;
        if (statusEl) {
          statusEl.textContent = '';
          statusEl.className = 'footer-newsletter-status';
        }

        try {
          const res = await fetch(cfg.apiUrl('/api/newsletter/subscribe'), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email })
          });
          const data = await res.json().catch(() => ({}));
          if (res.ok) {
            emailInput.value = '';
            if (statusEl) {
              statusEl.textContent = data.message || 'Thank you for subscribing to The Journal.';
              statusEl.classList.add('is-success');
            }
          } else {
            const firstErr = data.errors ? Object.values(data.errors)[0] : null;
            if (statusEl) {
              statusEl.textContent = firstErr || data.message || 'Unable to subscribe right now.';
              statusEl.classList.add(res.status === 409 ? 'is-info' : 'is-error');
            }
          }
        } catch (_) {
          if (statusEl) {
            statusEl.textContent = 'Newsletter service is currently unreachable. Please try again later.';
            statusEl.classList.add('is-error');
          }
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
      });
    });
  }

  // Run setup after injection is complete
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupNavbar);
  } else {
    setTimeout(setupNavbar, 0);
  }

})();
