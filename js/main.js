/* ============================================================
   KNGU — main.js
   Handles: hero slider · mobile nav · filter tabs · scroll reveal
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── TOP BAR CLOSE ──────────────────────────────────── */
  const topbar = document.querySelector('.topbar');
  const topbarClose = document.querySelector('.topbar-close');
  if (topbarClose) {
    topbarClose.addEventListener('click', () => {
      topbar.style.height = '0';
      topbar.style.overflow = 'hidden';
      topbar.style.padding = '0';
      topbar.style.transition = 'height .3s ease, padding .3s ease';
      // Shift sticky header up to compensate
      const header = document.querySelector('.header');
      if (header) header.style.top = '0';
    });
  }

  /* ── MOBILE NAV TOGGLE ──────────────────────────────── */
  const burger = document.getElementById('burger');
  const nav    = document.getElementById('main-nav');

  if (burger && nav) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('open');
      nav.classList.toggle('open');
    });

    // Dropdown inside mobile nav
    document.querySelectorAll('.has-dropdown > a').forEach(link => {
      link.addEventListener('click', e => {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          link.parentElement.classList.toggle('open');
        }
      });
    });

    // Close nav on outside click
    document.addEventListener('click', e => {
      if (!nav.contains(e.target) && !burger.contains(e.target)) {
        burger.classList.remove('open');
        nav.classList.remove('open');
      }
    });
  }

  /* ── HERO SLIDER ────────────────────────────────────── */
  const slides     = document.querySelectorAll('.hero-slide');
  const dots       = document.querySelectorAll('.hero .dot');
  const btnPrev    = document.querySelector('.hero .slider-prev');
  const btnNext    = document.querySelector('.hero .slider-next');
  let   current    = 0;
  let   autoTimer  = null;

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current]?.classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current]?.classList.add('active');
  }

  function startAuto() {
    autoTimer = setInterval(() => goTo(current + 1), 5000);
  }

  function resetAuto() {
    clearInterval(autoTimer);
    startAuto();
  }

  if (slides.length > 1) {
    btnNext?.addEventListener('click', () => { goTo(current + 1); resetAuto(); });
    btnPrev?.addEventListener('click', () => { goTo(current - 1); resetAuto(); });
    dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); resetAuto(); }));
    startAuto();

    // Touch / swipe support
    let touchStartX = 0;
    const heroEl = document.querySelector('.hero');
    heroEl.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    heroEl.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) { goTo(diff > 0 ? current + 1 : current - 1); resetAuto(); }
    });
  }

  /* ── TESTIMONIAL SLIDER ─────────────────────────────── */
  const testSlides    = document.querySelectorAll('.testimonial-slide');
  const testDots      = document.querySelectorAll('.testimonial-section .dot');
  const testPrev      = document.querySelector('.testimonial-section .slider-prev');
  let   testCurrent   = 0;

  function testGoTo(index) {
    if (!testSlides.length) return;
    testSlides[testCurrent].classList.remove('active');
    testDots[testCurrent]?.classList.remove('active');
    testCurrent = (index + testSlides.length) % testSlides.length;
    testSlides[testCurrent].classList.add('active');
    testDots[testCurrent]?.classList.add('active');
  }

  testPrev?.addEventListener('click', () => testGoTo(testCurrent - 1));
  testDots.forEach((d, i) => d.addEventListener('click', () => testGoTo(i)));

  /* ── FILTER TABS ────────────────────────────────────── */
  document.querySelectorAll('.filter-tabs').forEach(tabs => {
    tabs.querySelectorAll('.filter-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        // In a real project this would filter products.
        // Here we just animate the grid to simulate a response.
        const grid = tabs.closest('.section')?.querySelector('.products-grid');
        if (grid) {
          grid.style.opacity = '0';
          grid.style.transform = 'translateY(10px)';
          setTimeout(() => {
            grid.style.transition = 'opacity .3s ease, transform .3s ease';
            grid.style.opacity = '1';
            grid.style.transform = 'translateY(0)';
          }, 200);
        }
      });
    });
  });

  /* ── SCROLL REVEAL ──────────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings if inside same parent
        const siblings = entry.target.parentElement.querySelectorAll('.reveal');
        let delay = 0;
        siblings.forEach((sib, idx) => {
          if (sib === entry.target) delay = idx * 80;
        });
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => observer.observe(el));

  /* ── STICKY HEADER SHADOW ───────────────────────────── */
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.10)';
    } else {
      header.style.boxShadow = '0 2px 12px rgba(0,0,0,0.07)';
    }
  }, { passive: true });

  /* ── NEWSLETTER ─────────────────────────────────────── */
  const newsletterForm = document.querySelector('.newsletter-form');
  newsletterForm?.addEventListener('submit', e => {
    e.preventDefault();
    const input = newsletterForm.querySelector('input');
    if (input.value.trim()) {
      const btn = newsletterForm.querySelector('.btn');
      btn.textContent = 'Subscribed ✓';
      btn.style.background = '#4caf50';
      input.value = '';
      setTimeout(() => {
        btn.textContent = 'Subscribe';
        btn.style.background = '';
      }, 3000);
    }
  });

  // Prevent default form submission (there's no <form> but just in case)
  document.querySelectorAll('button[type="submit"]').forEach(btn => {
    btn.addEventListener('click', e => e.preventDefault());
  });

});
