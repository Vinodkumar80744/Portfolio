'use strict';

// Mobile contact sidebar
const sidebar = document.querySelector('[data-sidebar]');
const sidebarButton = document.querySelector('[data-sidebar-btn]');

sidebarButton.addEventListener('click', () => {
  const expanded = sidebar.classList.toggle('active');
  sidebarButton.setAttribute('aria-expanded', String(expanded));
  sidebarButton.querySelector('span').textContent = expanded ? 'Hide contacts' : 'Show contacts';
});

// Section navigation, including direct links and browser history
const pages = [...document.querySelectorAll('[data-page]')];
const navigation = [...document.querySelectorAll('[data-nav-link]')];

function showPage(name, { scroll = true } = {}) {
  if (!pages.some(page => page.dataset.page === name)) name = 'about';

  pages.forEach(page => {
    page.classList.toggle('active', page.dataset.page === name);
  });

  navigation.forEach(button => {
    const active = button.dataset.navLink === name;
    button.classList.toggle('active', active);
    if (active) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });

  if (scroll) window.scrollTo({ top: 0, behavior: 'instant' });
}

function navigate(name) {
  if (location.hash !== '#' + name) location.hash = name;
  showPage(name);
}

navigation.forEach(button => {
  button.addEventListener('click', () => navigate(button.dataset.navLink));
});

document.querySelectorAll('[data-go]').forEach(button => {
  button.addEventListener('click', () => navigate(button.dataset.go));
});

window.addEventListener('hashchange', () => showPage(location.hash.slice(1)));
showPage(location.hash.slice(1), { scroll: false });

// Project category and text filters
const filterButtons = [...document.querySelectorAll('[data-filter]')];
const projectCards = [...document.querySelectorAll('.project-card')];
const search = document.querySelector('#project-search');
const count = document.querySelector('#project-count');
const empty = document.querySelector('#empty-state');
let category = 'All';

function updateProjects() {
  const query = search.value.trim().toLowerCase();
  const words = query.split(/\s+/).filter(Boolean);
  let visible = 0;

  projectCards.forEach(card => {
    const categoryMatch = category === 'All' || card.dataset.category === category;
    const text = card.textContent.toLowerCase();
    const searchMatch = words.every(word => text.includes(word));

    card.hidden = !(categoryMatch && searchMatch);
    if (!card.hidden) visible += 1;
  });

  filterButtons.forEach(button => {
    const active = button.dataset.filter === category;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });

  count.textContent = visible === projectCards.length
    ? visible + ' projects'
    : visible + ' of ' + projectCards.length + ' projects';

  empty.hidden = visible !== 0;
}

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    category = button.dataset.filter;
    updateProjects();
  });
});

search.addEventListener('input', updateProjects);
document.querySelector('#clear-filters').addEventListener('click', () => {
  category = 'All';
  search.value = '';
  updateProjects();
  search.focus();
});

updateProjects();

// Static contact form: open an email draft, never claim a message was sent.
const form = document.querySelector('[data-form]');
const feedback = document.querySelector('[data-form-feedback]');
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const values = new FormData(form);
  const name = String(values.get('fullname')).trim();
  const email = String(values.get('email')).trim();
  const message = String(values.get('message')).trim();
  const subject = 'Portfolio enquiry from ' + name;
  const body = message + '\n\nFrom: ' + name + '\nEmail: ' + email;

  feedback.textContent = 'Your email draft is ready to open. Send it from your email app; no message has been sent yet.';
  location.href = 'mailto:nathivinodkumar23@gmail.com?subject='
    + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
});
