import '../css/main.css';
import './player.js';

// Initial dark/light apply is inlined in default.hbs to avoid FOUC.
// This module binds the header toggle + the mobile drawer.

const STORAGE_KEY = 'pod-color-scheme';

function applyScheme(scheme) {
  document.documentElement.setAttribute('data-color-scheme', scheme);
  document.querySelectorAll('[data-pod-toggle-scheme]').forEach((btn) => {
    btn.setAttribute('aria-pressed', scheme === 'dark' ? 'true' : 'false');
    const sun = btn.querySelector('[data-icon-sun]');
    const moon = btn.querySelector('[data-icon-moon]');
    if (sun) sun.style.display = scheme === 'dark' ? '' : 'none';
    if (moon) moon.style.display = scheme === 'dark' ? 'none' : '';
  });
}

function bindSchemeToggle() {
  document.querySelectorAll('[data-pod-toggle-scheme]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-color-scheme') || 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (e) {
        /* ignore quota / private mode */
      }
      applyScheme(next);
    });
  });
}

function bindMobileMenu() {
  const button = document.querySelector('[data-pod-toggle-menu]');
  const menu = document.querySelector('[data-pod-mobile-menu]');
  if (!button || !menu) return;

  const setOpen = (open) => {
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
    button.setAttribute(
      'aria-label',
      open ? button.dataset.labelClose || 'Close menu' : button.dataset.labelOpen || 'Open menu',
    );
    menu.classList.toggle('hidden', !open);
    const iconMenu = button.querySelector('[data-icon-menu]');
    const iconClose = button.querySelector('[data-icon-close]');
    if (iconMenu) iconMenu.style.display = open ? 'none' : '';
    if (iconClose) iconClose.style.display = open ? '' : 'none';
    document.body.style.overflow = open ? 'hidden' : '';
  };

  button.addEventListener('click', () => {
    const isOpen = button.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });

  menu.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      button.focus();
    }
  });

  // Tailwind lg: breakpoint, where the header nav takes over from the drawer.
  const mq = window.matchMedia('(min-width: 1024px)');
  mq.addEventListener('change', (e) => {
    if (e.matches) setOpen(false);
  });
}

// Follow system preference only when the user hasn't picked manually.
function bindSystemPreference() {
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  mq.addEventListener('change', (e) => {
    let stored = null;
    try {
      stored = localStorage.getItem(STORAGE_KEY);
    } catch (err) {
      /* ignore */
    }
    if (!stored) {
      applyScheme(e.matches ? 'dark' : 'light');
    }
  });
}

// Code blocks and tables wider than the column scroll sideways; keyboard users
// need to be able to focus them to scroll (WCAG 2.1.1).
function focusableScrollers() {
  document.querySelectorAll('.post-content pre, .post-content table').forEach((el) => {
    if (el.scrollWidth > el.clientWidth) el.tabIndex = 0;
  });
}

function init() {
  bindSchemeToggle();
  bindSystemPreference();
  bindMobileMenu();
  focusableScrollers();
  applyScheme(document.documentElement.getAttribute('data-color-scheme') || 'light');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
