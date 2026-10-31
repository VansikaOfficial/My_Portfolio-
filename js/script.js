/**
 * Vansika R K | Creative Designer & Developer Portfolio JavaScript
 * Handles dynamic section loading, theme toggling, responsive navigation,
 * active link highlighting, and scroll animations.
 */

(function () {
  'use strict';

  // Sections configuration
  const sectionList = [
    { id: 'navbar-placeholder', file: 'sections/navbar.html' },
    { id: 'hero-placeholder', file: 'sections/hero.html' },
    { id: 'about-placeholder', file: 'sections/about.html' },
    { id: 'skills-placeholder', file: 'sections/skills.html' },
    { id: 'soft-skills-placeholder', file: 'sections/soft-skills.html' },
    { id: 'experience-placeholder', file: 'sections/experience.html' },
    { id: 'projects-placeholder', file: 'sections/projects.html' },
    { id: 'contact-placeholder', file: 'sections/contact.html' },
    { id: 'footer-placeholder', file: 'sections/footer.html' }
  ];

  /* --------------------------------------------------------------------------
     1. Theme Management (Early Initialization)
     -------------------------------------------------------------------------- */
  function getPreferredTheme() {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  let currentTheme = getPreferredTheme();
  if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }

  function updateThemeToggleUI(theme) {
    const toggleBtn = document.getElementById('themeToggle');
    if (!toggleBtn) return;

    if (theme === 'dark') {
      toggleBtn.textContent = '☀️';
      toggleBtn.setAttribute('aria-label', 'Switch to light theme');
      toggleBtn.setAttribute('title', 'Switch to light theme');
    } else {
      toggleBtn.textContent = '🌙';
      toggleBtn.setAttribute('aria-label', 'Switch to dark theme');
      toggleBtn.setAttribute('title', 'Switch to dark theme');
    }
  }

  function toggleTheme() {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    if (currentTheme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    localStorage.setItem('theme', currentTheme);
    updateThemeToggleUI(currentTheme);
  }

  /* --------------------------------------------------------------------------
     2. Dynamic HTML Section Loader
     -------------------------------------------------------------------------- */
  async function loadAllSections() {
    try {
      const results = await Promise.all(
        sectionList.map(async (item) => {
          const response = await fetch(item.file);
          if (!response.ok) {
            throw new Error(`Failed to load ${item.file} (${response.status})`);
          }
          const html = await response.text();
          return { id: item.id, html };
        })
      );

      results.forEach(({ id, html }) => {
        const placeholder = document.getElementById(id);
        if (placeholder) {
          placeholder.outerHTML = html;
        }
      });

      // Initialize all interactive components after DOM injection
      initApp();
    } catch (error) {
      console.error('Error loading portfolio sections:', error);
      const main = document.querySelector('main');
      if (main && window.location.protocol === 'file:') {
        main.innerHTML = `
          <div style="text-align: center; padding: 60px 20px; color: var(--text-color);">
            <h2>Local Server Required</h2>
            <p style="margin-top: 15px; font-size: 1.1rem;">
              HTML sections are loaded dynamically via Vanilla JavaScript fetch().<br>
              Browsers restrict fetch() requests over <code>file://</code> protocol.
            </p>
            <p style="margin-top: 15px; color: var(--primary-color); font-weight: 600;">
              Please open this folder with VS Code Live Server or run a local HTTP server.
            </p>
          </div>
        `;
      }
    }
  }

  /* --------------------------------------------------------------------------
     3. Responsive Navigation & Hamburger Menu
     -------------------------------------------------------------------------- */
  function initNavigation() {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navLinks = document.getElementById('navLinks');

    if (!hamburgerBtn || !navLinks) return;

    function openMenu() {
      hamburgerBtn.classList.add('active');
      navLinks.classList.add('active');
      hamburgerBtn.setAttribute('aria-expanded', 'true');
    }

    function closeMenu() {
      hamburgerBtn.classList.remove('active');
      navLinks.classList.remove('active');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
    }

    // Toggle menu on hamburger click
    hamburgerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navLinks.classList.contains('active');
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close menu when clicking any nav link
    const links = navLinks.querySelectorAll('a');
    links.forEach((link) => {
      link.addEventListener('click', () => {
        closeMenu();
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (navLinks.classList.contains('active')) {
        if (!navLinks.contains(e.target) && !hamburgerBtn.contains(e.target)) {
          closeMenu();
        }
      }
    });

    // Close menu on ESC key press
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('active')) {
        closeMenu();
      }
    });

    // Reset mobile menu state on window resize > 768px
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && navLinks.classList.contains('active')) {
        closeMenu();
      }
    });
  }

  /* --------------------------------------------------------------------------
     4. Active Navigation Link on Scroll
     -------------------------------------------------------------------------- */
  function initActiveNavHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    if (!sections.length || !navLinks.length) return;

    function highlightActiveLink() {
      const scrollY = window.pageYOffset || document.documentElement.scrollTop;

      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
          navLinks.forEach((link) => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${sectionId}`) {
              link.classList.add('active');
            }
          });
        }
      });
    }

    window.addEventListener('scroll', highlightActiveLink, { passive: true });
    highlightActiveLink();
  }

  /* --------------------------------------------------------------------------
     5. Scroll Fade-In Animations
     -------------------------------------------------------------------------- */
  function initScrollAnimations() {
    const fadeSections = document.querySelectorAll('.fade-section');
    if (!fadeSections.length) return;

    if ('IntersectionObserver' in window) {
      const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
      };

      const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, observerOptions);

      fadeSections.forEach((section) => {
        sectionObserver.observe(section);
      });
    } else {
      function checkFade() {
        fadeSections.forEach((section) => {
          const rect = section.getBoundingClientRect();
          if (rect.top < window.innerHeight - 80) {
            section.classList.add('visible');
          }
        });
      }
      window.addEventListener('scroll', checkFade, { passive: true });
      window.addEventListener('load', checkFade);
      checkFade();
    }
  }

  /* --------------------------------------------------------------------------
     6. Handle Hash Scroll on Load
     -------------------------------------------------------------------------- */
  function handleInitialHash() {
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }

  /* --------------------------------------------------------------------------
     7. Initialize Complete Application
     -------------------------------------------------------------------------- */
  function initApp() {
    // Bind Theme Toggle
    const toggleBtn = document.getElementById('themeToggle');
    if (toggleBtn) {
      updateThemeToggleUI(currentTheme);
      toggleBtn.addEventListener('click', toggleTheme);
    }

    // Initialize Components
    initNavigation();
    initActiveNavHighlight();
    initScrollAnimations();
    handleInitialHash();
  }

  // Kick off section loading on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadAllSections);
  } else {
    loadAllSections();
  }
})();
