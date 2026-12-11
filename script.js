/* Ali Shah Safdari — portfolio behaviour */

const projects = [
  {
    id: 'flights',
    title: 'Noor Al Majlis Flights',
    year: '2026',
    role: 'Full-stack developer',
    featured: true,
    summary: 'A flight search and booking site for a travel agency, with live fares from airline APIs.',
    description:
      'Noor Al Majlis is a travel site with a flight booking flow. Travellers choose a route and date, compare fares from several airlines, and pick a flight. I work on the Laravel server and the React and TypeScript front end. I also built the flight API integration: it searches suppliers, reads fares and availability, and sends the booking back to the supplier.',
    tags: ['Laravel', 'React', 'TypeScript', 'Flight API'],
    facts: [
      ['Role', 'Full-stack developer'],
      ['Team', '2 developers'],
      ['Time', '18 months'],
      ['Stack', 'Laravel, React, TypeScript'],
    ],
    points: [
      'React and TypeScript front end for flight search: route, dates and passenger count.',
      'Laravel server that calls airline APIs and returns fares and availability.',
      'Flight API integration: request mapping, error handling and the booking flow.',
      'Shared Git flow and code review with my teammate.',
    ],
    image: './Image/flights.png',
    live: 'https://almajlistrv.com/flights/home',
    source: '',
  },
  {
    id: 'budget-app',
    title: 'Budget App',
    year: '2023',
    role: 'Full-stack developer',
    summary: 'A mobile-first web app for tracking a budget, with user accounts and category totals.',
    description:
      'Budget App helps you plan spending and see where the money goes. Users sign in, add categories and expenses, and see totals for each month. Built with Ruby on Rails on the server and a responsive mobile layout.',
    tags: ['Rails', 'JavaScript', 'HTML', 'CSS'],
    image: './Image/newBudgetcomputer.png',
    live: 'https://budget-app-ax9d.onrender.com/',
    source: 'https://github.com/AliShahSafdari/budget-app',
  },
  {
    id: 'weather-hub',
    title: 'WeatherHub',
    year: '2023',
    role: 'Front-end developer',
    summary: 'Live weather for major cities, with a clean search and detail view.',
    description:
      'WeatherHub shows current conditions in major cities. It reads data from a weather API and shows temperature, wind and humidity in a layout that stays readable on a phone.',
    tags: ['React', 'Redux', 'JavaScript', 'CSS'],
    image: './Image/WheaterHub.png',
    live: 'https://weather-1glk.onrender.com/',
    source: 'https://github.com/AliShahSafdari/weather',
  },
  {
    id: 'shopping',
    title: 'Shopping',
    year: '2023',
    role: 'Front-end developer',
    summary: 'A store front that reads product data from an API. No account needed.',
    description:
      'A shopping app that loads products from a public API. Shoppers browse by category, view details and fill a cart. There is no sign-up, so the first visit is the useful one.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    image: './Image/shopping.png',
    live: 'https://fakeshop.onrender.com/',
    source: 'https://github.com/AliShahSafdari/shop-api',
  },
  {
    id: 'bookstore',
    title: 'BookStore',
    year: '2023',
    role: 'Front-end developer',
    summary: 'A React and Redux app to browse a book list and keep your own collection.',
    description:
      'BookStore is a React app with Redux state. You can browse books, add one to your list and remove it again. The state changes stay in sync across every view.',
    tags: ['React', 'Redux', 'JavaScript', 'CSS'],
    image: './Image/bookstore.png',
    live: 'https://bookstore-vcok.onrender.com/',
    source: 'https://github.com/AliShahSafdari/bookstore',
  },
];

const grid = document.getElementById('projectGrid');
const featuredWrap = document.getElementById('featuredProject');

/* ---------- Render project cards ---------- */

function tagList(tags) {
  return `<ul class="tag-row">${tags.map((t) => `<li class="tag">${t}</li>`).join('')}</ul>`;
}

const featured = projects.find((p) => p.featured);
const others = projects.filter((p) => !p.featured);

function renderFeatured(project) {
  if (!project || !featuredWrap) return;

  featuredWrap.innerHTML = `
    <article class="featured reveal">
      <div class="featured-media">
        <img src="${project.image}" alt="${project.title} screenshot" loading="eager" decoding="async" />
      </div>
      <div class="featured-body">
        <span class="featured-badge">Live · ${project.year}</span>
        <h3 class="featured-title">${project.title}</h3>
        <p class="featured-lead">${project.summary}</p>
        <dl class="facts">
          ${project.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}
        </dl>
        <ul class="featured-points">
          ${project.points.map((p) => `<li>${p}</li>`).join('')}
        </ul>
        <div class="featured-foot">
          <a class="btn btn-primary" href="${project.live}" target="_blank" rel="noopener">
            Visit the site
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </a>
          ${tagList(project.tags)}
        </div>
      </div>
    </article>`;
}

function renderProjects() {
  grid.innerHTML = others
    .map(
      (p) => `
    <article class="project-card reveal" data-tags="${p.tags.join(',')}">
      <div class="project-media">
        <img src="${p.image}" alt="${p.title} preview" loading="lazy" decoding="async" />
      </div>
      <div class="project-body">
        <p class="project-year">${p.year} · ${p.role}</p>
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.summary}</p>
        ${tagList(p.tags)}
        <div class="project-foot">
          <button class="link-btn" type="button" data-project="${p.id}">
            Case study
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </button>
          <a class="link-muted" href="${p.live}" target="_blank" rel="noopener">Live site</a>
        </div>
      </div>
    </article>`,
    )
    .join('');

  observeReveals();
}

/* ---------- Project modal ---------- */

const modal = document.getElementById('projectModal');
const modalTitle = document.getElementById('modalTitle');
const modalMeta = document.getElementById('modalMeta');
const modalText = document.getElementById('modalText');
const modalTags = document.getElementById('modalTags');
const modalImage = document.getElementById('modalImage');
const modalLive = document.getElementById('modalLive');
const modalSource = document.getElementById('modalSource');
let lastFocus = null;

function openModal(project) {
  lastFocus = document.activeElement;
  modalTitle.textContent = project.title;
  modalMeta.textContent = `${project.role} · ${project.year}`;
  modalText.textContent = project.description;
  modalTags.innerHTML = project.tags.map((t) => `<li class="tag">${t}</li>`).join('');
  modalImage.src = project.image;
  modalImage.alt = `${project.title} screenshot`;
  modalLive.href = project.live;
  if (project.source) {
    modalSource.href = project.source;
    modalSource.hidden = false;
  } else {
    modalSource.hidden = true;
  }

  modal.hidden = false;
  document.body.classList.add('no-scroll');
  modal.querySelector('.modal-close').focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.classList.remove('no-scroll');
  if (lastFocus) lastFocus.focus();
}

grid.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-project]');
  if (!trigger) return;
  const project = projects.find((p) => p.id === trigger.dataset.project);
  if (project) openModal(project);
});

modal.addEventListener('click', (event) => {
  if (event.target.hasAttribute('data-close')) closeModal();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !modal.hidden) closeModal();
});

// Keep keyboard focus inside the dialog while it is open.
modal.addEventListener('keydown', (event) => {
  if (event.key !== 'Tab') return;
  const focusable = modal.querySelectorAll('a[href], button:not([disabled])');
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

/* ---------- Header state ---------- */

const header = document.getElementById('siteHeader');
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');

window.addEventListener(
  'scroll',
  () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  },
  { passive: true },
);

navToggle.addEventListener('click', () => {
  const open = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!open));
  navToggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
  mobileMenu.classList.toggle('is-open', !open);
  header.classList.toggle('menu-open', !open);
});

mobileMenu.addEventListener('click', (event) => {
  if (!event.target.matches('a')) return;
  mobileMenu.classList.remove('is-open');
  header.classList.remove('menu-open');
  navToggle.setAttribute('aria-expanded', 'false');
});

/* ---------- Active nav link ---------- */

const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.nav a')];

if ('IntersectionObserver' in window) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) =>
          link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`),
        );
      });
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  sections.forEach((section) => spy.observe(section));
}

/* ---------- Reveal on scroll ---------- */

let revealObserver = null;

function observeReveals() {
  const items = document.querySelectorAll('.reveal:not(.is-visible)');

  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12 },
    );
  }

  items.forEach((el) => revealObserver.observe(el));
}

/* ---------- Count-up numbers ---------- */

const counters = document.querySelectorAll('.count');

if (counters.length) {
  const runCount = (el) => {
    const target = Number(el.dataset.count);
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / 900, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          runCount(entry.target);
          countObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.6 },
    );
    counters.forEach((el) => countObserver.observe(el));
  }
}

/* ---------- Contact form ---------- */

const form = document.querySelector('.contact-card');
const status = document.getElementById('formStatus');

form.addEventListener('submit', (event) => {
  const name = form.fullname;
  const email = form.email;
  const message = form.message;
  const errors = [];

  [name, email, message].forEach((field) => field.setAttribute('aria-invalid', 'false'));

  if (name.value.trim().length < 2) {
    errors.push('Please enter your name.');
    name.setAttribute('aria-invalid', 'true');
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    errors.push('Please enter a valid email address.');
    email.setAttribute('aria-invalid', 'true');
  }

  if (message.value.trim().length < 10) {
    errors.push('Please write a message of at least 10 characters.');
    message.setAttribute('aria-invalid', 'true');
  }

  status.classList.remove('is-ok');

  if (errors.length) {
    event.preventDefault();
    status.textContent = errors.join(' ');
    return;
  }

  name.value = name.value.trim();
  email.value = email.value.trim().toLowerCase();
  message.value = message.value.trim();
  status.textContent = 'Sending…';
  status.classList.add('is-ok');
});

/* ---------- Footer year ---------- */

document.getElementById('year').textContent = String(new Date().getFullYear());

renderFeatured(featured);
renderProjects();
