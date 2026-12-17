/* Shared navigation and contact behaviour. No framework or build step required. */
'use strict';
const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#nav-links');
function closeMenu() { menu.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
toggle.addEventListener('click', () => { const open = menu.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); });
menu.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && menu.classList.contains('open')) { closeMenu(); toggle.focus(); } });
document.addEventListener('click', event => { if (!event.target.closest('.nav')) closeMenu(); });
window.matchMedia('(min-width: 761px)').addEventListener('change', closeMenu);
document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
const form = document.querySelector('#contactForm');
if (form) {
  const button = form.querySelector('button[type="submit"]');
  const status = document.querySelector('#form-status');
  form.addEventListener('invalid', event => {
    event.target.setAttribute('aria-invalid', 'true');
  }, true);
  form.addEventListener('input', event => {
    if (event.target.validity?.valid) event.target.removeAttribute('aria-invalid');
    if (status.dataset.state && !button.disabled) {
      status.textContent = '';
      delete status.dataset.state;
    }
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled || !form.reportValidity()) return;
    button.disabled = true;
    form.setAttribute('aria-busy', 'true');
    const loadingDelay = setTimeout(() => {
      button.classList.add('is-sending');
      button.textContent = 'Sending…';
      status.dataset.state = 'sending';
      status.textContent = 'Sending your message…';
    }, 3000);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' }, signal: controller.signal });
      if (!response.ok) throw new Error('Submission failed');
      status.dataset.state = 'success';
      status.textContent = '✓ Thank you! Your message has been sent.';
      form.reset();
    } catch (error) {
      status.dataset.state = 'error';
      status.textContent = 'Your message could not be sent. Please try again or email binkaiff99@gmail.com.';
    } finally {
      clearTimeout(timeout);
      clearTimeout(loadingDelay);
      button.disabled = false;
      button.classList.remove('is-sending');
      form.setAttribute('aria-busy', 'false');
      button.textContent = 'Send message ↗';
    }
  });
}

// Preserve the author’s line breaks and the italic emphasis in the headline.
(() => {
  const title = document.querySelector('.hero-copy h1');
  if (!title || !title.querySelector('br')) return;
  const lines = document.createDocumentFragment();
  let row = document.createElement('span');
  let order = 0;
  const appendLine = () => {
    row.className = 'bk-line';
    row.style.setProperty('--line-order', order++);
    lines.append(row);
    row = document.createElement('span');
  };
  for (const node of Array.from(title.childNodes)) {
    if (node.nodeName === 'BR') appendLine();
    else row.append(node);
  }
  appendLine();
  title.replaceChildren(lines);
})();

/* Subtle, once-only entrance animations. Content stays visible if unsupported. */
(() => {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (preference.matches || !('IntersectionObserver' in window) ||
      typeof Element.prototype.animate !== 'function') return;
  const running = new Set();
  const observer = new IntersectionObserver(entries => {
    let order = 0;
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      if (preference.matches) return;
      const animation = entry.target.animate(
        [{ opacity: 0.15, transform: 'translateY(18px)' },
         { opacity: 1, transform: 'translateY(0)' }],
        { duration: 1050, delay: Math.min(order++ * 150, 450), easing: 'cubic-bezier(0.28, 0.7, 0.32, 1)', fill: 'backwards' }
      );
      running.add(animation);
      const done = () => running.delete(animation);
      animation.addEventListener('finish', done, { once: true });
      animation.addEventListener('cancel', done, { once: true });
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.section-heading, .split > div, .skill-card, .experience-row .role-meta > :not(.company-logo), .experience-row .role-content, .education-card, .project-card, .showcase-card:not([data-clone]), .document-card, .cta-band, .contact-grid > div')
    .forEach(element => observer.observe(element));
  preference.addEventListener('change', event => {
    if (event.matches) {
      observer.disconnect();
      running.forEach(animation => animation.cancel());
      running.clear();
    }
  });
})();

/* The reading position controls the line in both scroll directions. */
(() => {
  const list = document.querySelector('#experience .experience-list');
  if (!list) return;
  const rows = Array.from(list.querySelectorAll('.experience-row'));
  const logos = rows.map(row => row.querySelector('.company-logo'));
  if (!rows.length || logos.some(logo => !logo)) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let pending = false;
  let visible = true;
  function render() {
    pending = false;
    if (!visible) return;
    const marker = window.innerHeight * 0.48;
    const boxes = logos.map(logo => logo.getBoundingClientRect());
    let active = 0;
    boxes.forEach((box, i) => {
      if (box.top + box.height / 2 <= marker) active = i;
    });
    rows.forEach((row, i) => {
      row.classList.toggle('is-reached', reduced.matches || i <= active);
      row.classList.toggle('is-current', !reduced.matches && i === active);
      if (i === rows.length - 1) return;
      const start = boxes[i].top + boxes[i].height / 2 + 9;
      const end = boxes[i + 1].top + boxes[i + 1].height / 2 - 9;
      const fill = Math.max(0, Math.min(1, (marker - start) / Math.max(1, end - start)));
      const value = reduced.matches ? '1' : fill.toFixed(4);
      if (row.style.getPropertyValue('--progress') !== value) {
        row.style.setProperty('--progress', value);
      }
    });
  }
  function schedule() {
    if (pending || !visible) return;
    pending = true;
    requestAnimationFrame(render);
  }
  if ('IntersectionObserver' in window) {
    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    }, {rootMargin: '120px'});
    viewport.observe(list);
  }
  if ('ResizeObserver' in window) {
    const size = new ResizeObserver(schedule);
    rows.forEach(row => size.observe(row));
  }
  window.addEventListener('scroll', schedule, {passive: true});
  window.addEventListener('resize', schedule);
  window.addEventListener('pageshow', schedule);
  reduced.addEventListener?.('change', schedule);
  schedule();
})();
