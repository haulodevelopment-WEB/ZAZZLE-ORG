/**
 * ZAZZLE SALON - DYNAMIC GLOBAL NAVBAR CONTROLLER
 * Features:
 * - Dynamic Component Auto-Loader (if #navbar-placeholder is present)
 * - Scroll Spy (automatically highlights active section link as user scrolls)
 * - Smooth Anchor Scrolling with Navbar Height Offset
 * - Frosted Glassmorphism Backdrop on Scroll
 * - Mobile Animated Drawer with Accessibility & Escape Key Controls
 */

(function initDynamicNavbar() {
  function setupNavbar() {
    const navbar = document.getElementById('global-navbar') || document.querySelector('.dynamic-navbar');
    const hamburger = document.getElementById('nav-hamburger');
    const drawer = document.getElementById('mobile-drawer');
    const navLinks = document.querySelectorAll('.nav-link');

    // 1. Scroll Effect (Smart Auto-Hide on Scroll Down, Reveal on Scroll Up + Glassmorphism)
    if (navbar) {
      let lastScrollY = window.scrollY;
      const scrollDelta = 8;

      const handleScroll = () => {
        const currentScrollY = window.scrollY;

        // Elevation / Glassmorphism
        if (currentScrollY > 25) {
          navbar.classList.add('is-scrolled');
        } else {
          navbar.classList.remove('is-scrolled');
        }

        // Auto Hide on Scroll Down, Reveal on Scroll Up
        if (currentScrollY <= 60) {
          // Near top: always reveal
          navbar.classList.remove('is-hidden');
        } else if (currentScrollY > lastScrollY && currentScrollY - lastScrollY > scrollDelta) {
          // Scrolling down: hide navbar if drawer is closed
          if (!drawer || !drawer.classList.contains('is-open')) {
            navbar.classList.add('is-hidden');
          }
        } else if (currentScrollY < lastScrollY && lastScrollY - currentScrollY > scrollDelta) {
          // Scrolling up: reveal navbar
          navbar.classList.remove('is-hidden');
        }

        lastScrollY = Math.max(0, currentScrollY);
      };

      window.addEventListener('scroll', handleScroll, { passive: true });
      handleScroll();
    }

    // 2. Dynamic Scroll Spy for On-Page Sections (#hero, #services, #portfolio, #journal, #about)
    const trackedSections = document.querySelectorAll('section[id], div.hero-canvas, div.hero-stage');
    if (trackedSections.length > 0) {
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

    // 3. Smooth Scrolling with Fixed Navbar Height Offset
    document.querySelectorAll('.nav-link[href^="#"], .drawer-link[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#' || !href.startsWith('#')) return;

        const targetEl = document.querySelector(href);
        if (targetEl) {
          e.preventDefault();
          const navHeight = navbar ? navbar.offsetHeight : 64;
          const targetPosition = targetEl.getBoundingClientRect().top + window.pageYOffset - navHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });

          if (drawer && drawer.classList.contains('is-open')) {
            toggleDrawer(false);
          }
        }
      });
    });

    // 4. Mobile Hamburger & Drawer Toggle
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
      hamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleDrawer();
      });

      // Close on outside click
      document.addEventListener('click', (e) => {
        if (drawer.classList.contains('is-open') && !drawer.contains(e.target) && !hamburger.contains(e.target)) {
          toggleDrawer(false);
        }
      });

      // Close on Escape key
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
          toggleDrawer(false);
        }
      });

      // Close on drawer link click
      drawer.querySelectorAll('.drawer-link, .drawer-cta-btn').forEach(l => {
        l.addEventListener('click', () => toggleDrawer(false));
      });
    }
  }

  // Auto-initialize or load into placeholder if present
  const placeholder = document.getElementById('navbar-placeholder');
  if (placeholder) {
    fetch('../components/navbar.html')
      .then(res => res.text())
      .then(html => {
        placeholder.innerHTML = html;
        setupNavbar();
      })
      .catch(() => setupNavbar());
  } else {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', setupNavbar);
    } else {
      setupNavbar();
    }
  }
})();
