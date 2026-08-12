const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Mobile nav toggle ---------- */
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});
navLinks.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  })
);

/* ---------- Nav scroll state + progress bar + active link ---------- */
const siteNav = document.getElementById('siteNav');
const navProgress = document.getElementById('navProgress');
const navAnchorLinks = document.querySelectorAll('.nav-links a[data-section]');
const trackedSections = Array.from(navAnchorLinks)
  .map(a => document.getElementById(a.dataset.section))
  .filter(Boolean);

function onScrollNav() {
  siteNav.classList.toggle('scrolled', window.scrollY > 40);

  const doc = document.documentElement;
  const scrollable = doc.scrollHeight - doc.clientHeight;
  const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  navProgress.style.width = pct + '%';

  const toTop = document.getElementById('toTop');
  if (toTop) toTop.classList.toggle('visible', window.scrollY > 500);
}
window.addEventListener('scroll', onScrollNav, { passive: true });
onScrollNav();

if ('IntersectionObserver' in window && trackedSections.length) {
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navAnchorLinks.forEach(a => {
          a.classList.toggle('active-link', a.dataset.section === id);
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
  trackedSections.forEach(s => navObserver.observe(s));
}

/* ---------- Back to top ---------- */
const toTop = document.getElementById('toTop');
if (toTop) {
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
}

/* ---------- Cursor-follow spotlight (global + hero + cards) ---------- */
if (!reduceMotion) {
  const pageSpot = document.getElementById('pageSpot');
  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth) * 100;
    const y = (e.clientY / window.innerHeight) * 100;
    if (pageSpot) {
      pageSpot.style.setProperty('--px', x + '%');
      pageSpot.style.setProperty('--py', y + '%');
    }
  });

  const spotFollow = document.getElementById('spotFollow');
  const hero = document.querySelector('.hero');
  if (spotFollow && hero) {
    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      spotFollow.style.setProperty('--mx', x + '%');
      spotFollow.style.setProperty('--my', y + '%');
    });
  }

  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mx', x + '%');
      card.style.setProperty('--my', y + '%');
    });
  });
}

/* ---------- Scroll reveal ---------- */
const revealTargets = document.querySelectorAll('[data-reveal], .reveal, .reveal-stagger');
if ('IntersectionObserver' in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealTargets.forEach(el => revealObserver.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('in-view'));
}

/* ---------- Stats counters ---------- */
const statNums = document.querySelectorAll('.stat-num[data-count]');
function animateCount(el) {
  const target = parseInt(el.dataset.count, 10) || 0;
  if (reduceMotion) { el.textContent = target; return; }
  const duration = 1400;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
if ('IntersectionObserver' in window && statNums.length) {
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  statNums.forEach(el => statObserver.observe(el));
}

/* ---------- Process rail fill (scroll-linked) ---------- */
const processRail = document.getElementById('processRail');
const processFill = document.getElementById('processFill');
if (processRail && processFill) {
  function updateProcessFill() {
    const rect = processRail.getBoundingClientRect();
    const vh = window.innerHeight;
    const total = rect.height + vh * 0.5;
    const traveled = vh * 0.75 - rect.top;
    const pct = Math.max(0, Math.min(1, traveled / total));
    processFill.style.width = (pct * 100) + '%';
  }
  window.addEventListener('scroll', updateProcessFill, { passive: true });
  window.addEventListener('resize', updateProcessFill);
  updateProcessFill();
}

/* ---------- FAQ accordion ---------- */
document.querySelectorAll('.faq-q').forEach(btn => {
  const answer = btn.nextElementSibling;
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    answer.style.maxHeight = expanded ? '0px' : answer.scrollHeight + 'px';
  });
});

/* ---------- Contact form (client-side validation demo) ---------- */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const name = document.getElementById('cf-name');
    const email = document.getElementById('cf-email');
    const message = document.getElementById('cf-message');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    [
      { el: name, ok: name.value.trim().length > 0 },
      { el: email, ok: emailPattern.test(email.value.trim()) },
      { el: message, ok: message.value.trim().length > 0 }
    ].forEach(({ el, ok }) => {
      el.closest('.field').classList.toggle('invalid', !ok);
      if (!ok) valid = false;
    });

    if (!valid) return;

    // No backend is wired up yet — see README for connecting a real endpoint.
    contactForm.classList.add('submitted');
  });
}
