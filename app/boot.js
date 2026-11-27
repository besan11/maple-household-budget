// Maple Household Budget — first-load script. This file is the whole
// first load besides the page and the stylesheet: it reads the hash route
// and lazily imports the data, pages and charts, so they never count in
// the first load's bytes. It imports nothing itself, on purpose.

const view = document.getElementById('view');
const nav = document.getElementById('nav');

let pages = null;

async function loadPages() {
  if (!pages) pages = await import('./views.js');
  return pages;
}

function route() {
  const hash = window.location.hash || '#/';
  const path = hash.slice(1).split('?')[0] || '/';
  return path;
}

function markNav(path) {
  nav.querySelectorAll('a').forEach((a) => {
    const p = a.getAttribute('href').slice(1) || '/';
    if (p === path) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}

async function render(keepSearch = false) {
  const path = route();
  const { render: renderPage, bind } = await loadPages();
  if (keepSearch) {
    const active = document.activeElement;
    const hadSearch = active && active.id === 'txn-search';
    view.innerHTML = renderPage(path);
    bind(view, (k) => render(k));
    markNav(path);
    if (hadSearch) {
      const input = view.querySelector('#txn-search');
      if (input) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
    }
    return;
  }
  view.innerHTML = renderPage(path);
  bind(view, (k) => render(k));
  markNav(path);
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', () => render());

render();
