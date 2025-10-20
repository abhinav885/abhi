// Scroll progress bar and back-to-top
const progressBar = document.querySelector('.scroll-progress');
const toTop = document.getElementById('to-top');

function onScroll() {
  const doc = document.documentElement;
  const scrollTop = doc.scrollTop || document.body.scrollTop;
  const scrollHeight = doc.scrollHeight - doc.clientHeight;
  const progress = Math.min(1, scrollTop / scrollHeight);
  progressBar.style.width = `${progress * 100}%`;
  if (scrollTop > 600) {
    toTop.classList.add('show');
  } else {
    toTop.classList.remove('show');
  }
}
window.addEventListener('scroll', onScroll, { passive: true });

// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('show');
  });
}

// Smooth scroll
for (const link of document.querySelectorAll('a[href^="#"]')) {
  link.addEventListener('click', e => {
    const id = link.getAttribute('href');
    if (id.length > 1) {
      e.preventDefault();
      document.querySelector(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
      nav?.classList.remove('show');
      navToggle?.setAttribute('aria-expanded', 'false');
    }
  });
}

toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Scroll reveal
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) entry.target.classList.add('in');
  }
}, { threshold: 0.1 });

for (const el of document.querySelectorAll('[data-animate]')) observer.observe(el);

// Scroll spy: highlight active nav link
const sections = [...document.querySelectorAll('section[id]')];
const navLinks = [...document.querySelectorAll('.nav a')];
const spy = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
    }
  }
}, { threshold: 0.6 });
sections.forEach(s => spy.observe(s));

// Subtle tilt for avatar
const avatar = document.querySelector('[data-tilt]');
if (avatar) {
  const strength = 12;
  avatar.addEventListener('mousemove', (e) => {
    const rect = avatar.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rx = (y - 0.5) * -strength;
    const ry = (x - 0.5) * strength;
    avatar.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  avatar.addEventListener('mouseleave', () => {
    avatar.style.transform = 'rotateX(0) rotateY(0)';
  });
}
