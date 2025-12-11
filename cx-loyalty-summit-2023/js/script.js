/* ================================
   script.js
   - menu toggle
   - fade-in scroll reveals
   - form submit simulation
   - premium dark-mode toggle + persistence
=================================== */

/* ---------- Mobile menu toggle ---------- */
function toggleMenu() {
  const menu = document.getElementById('menu');
  if (!menu) return;
  const isOpen = menu.style.display === 'flex';
  if (isOpen) {
    menu.style.display = 'none';
  } else {
    menu.style.display = 'flex';
    menu.style.flexDirection = 'column';
    menu.style.position = 'absolute';
    menu.style.top = '70px';
    menu.style.right = '20px';
    menu.style.background = '#fff';
    menu.style.padding = '18px';
    menu.style.border = '1px solid var(--border)';
    menu.style.borderRadius = '12px';
    menu.style.boxShadow = '0 10px 30px rgba(0,0,0,0.08)';
    menu.style.zIndex = '120';
  }
}

/* ---------- Fade-in scroll animation ---------- */
(function initFadeIns(){
  const fadeEls = document.querySelectorAll('.fade-in');
  if (!('IntersectionObserver' in window)) {
    // fallback - show all
    fadeEls.forEach(el => el.classList.add('visible'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  fadeEls.forEach(el => io.observe(el));
})();

/* ---------- Form submit (simulated) ---------- */
function submitForm(e) {
  e.preventDefault();
  const msg = document.getElementById('successMsg');
  if (msg) {
    msg.style.display = 'block';
    setTimeout(() => { msg.style.display = 'none'; }, 2400);
  }
  if (e.target && typeof e.target.reset === 'function') e.target.reset();
}

/* ---------- Dark mode toggle & persistence ---------- */
(function initTheme(){
  const THEME_KEY = 'theme'; // 'light'|'dark'
  const root = document.documentElement;

  // support multiple pages where toggle button may be present
  function setTheme(theme){
    const toggleBtns = document.querySelectorAll('#themeToggle');
    if (theme === 'dark') {
      root.setAttribute('data-theme','dark');
      toggleBtns.forEach(btn => btn.textContent = '☀️');
      try { localStorage.setItem(THEME_KEY,'dark'); } catch(e){}
    } else {
      root.removeAttribute('data-theme');
      toggleBtns.forEach(btn => btn.textContent = '🌙');
      try { localStorage.setItem(THEME_KEY,'light'); } catch(e){}
    }
  }

  function getPreferredTheme(){
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch(e){}
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function toggleTheme(){
    const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    setTheme(current === 'dark' ? 'light' : 'dark');
  }

  // attach click listeners to all toggles (multiple pages have button with same id)
  document.addEventListener('click', (ev) => {
    const target = ev.target;
    if (target && target.id === 'themeToggle') {
      toggleTheme();
    }
  }, { passive: true });

  // Initialize
  document.addEventListener('DOMContentLoaded', () => {
    const initial = getPreferredTheme();
    setTheme(initial);

    // If no saved pref, watch system preference changes
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (!saved && window.matchMedia) {
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
          setTheme(e.matches ? 'dark' : 'light');
        });
      }
    } catch (e) {
      // ignore
    }
  });
})();
