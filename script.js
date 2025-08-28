// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const primaryMenu = document.getElementById('primary-menu');
if (navToggle && primaryMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = primaryMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// Smooth scroll for internal links
const internalLinks = document.querySelectorAll('a[href^="#"]');
for (const link of internalLinks) {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href');
    if (!targetId || targetId === '#') return;
    const target = document.querySelector(targetId);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (primaryMenu && primaryMenu.classList.contains('open')) {
      primaryMenu.classList.remove('open');
      navToggle?.setAttribute('aria-expanded', 'false');
    }
  });
}

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// Basic form UX (no backend wiring here)
const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const name = formData.get('name');
    alert(`Thanks ${name || ''}! Your request has been received.`);
    form.reset();
  });
}

// FAQ accordion: ensure only one open (optional behavior)
const faqDetails = document.querySelectorAll('#faq details');
for (const detail of faqDetails) {
  detail.addEventListener('toggle', () => {
    if (detail.open) {
      for (const other of faqDetails) {
        if (other !== detail) other.open = false;
      }
    }
  });
}

// Gallery lightbox
(() => {
  const galleryImages = Array.from(document.querySelectorAll('.gallery img'));
  const lightbox = document.getElementById('lightbox');
  if (!galleryImages.length || !lightbox) return;
  const imgEl = lightbox.querySelector('.lightbox-image');
  const btnClose = lightbox.querySelector('.lightbox-close');
  const btnPrev = lightbox.querySelector('.lightbox-prev');
  const btnNext = lightbox.querySelector('.lightbox-next');
  let currentIndex = 0;

  function openAt(index) {
    currentIndex = (index + galleryImages.length) % galleryImages.length;
    const target = galleryImages[currentIndex];
    const fullSrc = target.getAttribute('data-full') || target.getAttribute('src');
    imgEl.setAttribute('src', fullSrc);
    imgEl.setAttribute('alt', target.getAttribute('alt') || 'Gallery image');
    lightbox.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    lightbox.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }
  function next() { openAt(currentIndex + 1); }
  function prev() { openAt(currentIndex - 1); }

  galleryImages.forEach((img, i) => img.addEventListener('click', () => openAt(i)));
  btnClose?.addEventListener('click', close);
  btnNext?.addEventListener('click', next);
  btnPrev?.addEventListener('click', prev);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });
  window.addEventListener('keydown', (e) => {
    if (lightbox.hasAttribute('hidden')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  });
})();
