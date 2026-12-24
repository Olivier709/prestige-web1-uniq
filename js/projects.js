'use strict';

const cards = [...document.querySelectorAll('#projectsGrid [data-id]')];
const categories = document.querySelectorAll('[data-filter]');
const search = document.querySelector('#projectSearch');
const count = document.querySelector('#projectCount');
const reset = document.querySelector('#clearFilters');
const onlyFavorites = document.querySelector('#onlyFavorites');
let category = 'all';
let favoritesOnly = false;

// 1. La recherche ignore les accents, les majuscules et les espaces en trop.
function normalizeText(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .trim().replace(/\s+/g, ' ');
}

function filterProjects() {
  const query = normalizeText(search.value);
  let total = 0;
  cards.forEach(card => {
    const matchesText = normalizeText(card.textContent).includes(query);
    const matchesCategory = category === 'all' || card.dataset.category === category;
    const matchesFavorite = !favoritesOnly || favorites.has(card.dataset.id);
    card.hidden = !(matchesText && matchesCategory && matchesFavorite);
    if (!card.hidden) total++;
  });

  categories.forEach(button => {
    const selected = button.dataset.filter === category;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', selected);
  });
  onlyFavorites.setAttribute('aria-pressed', favoritesOnly);
  reset.hidden = !search.value && category === 'all' && !favoritesOnly;
  count.textContent = total + (total === 1 ? ' projet' : ' projets');
  if (total === 0) {
    count.textContent = favoritesOnly && !favorites.size
      ? 'Aucun favori. Cliquez sur un cœur pour enregistrer un projet.'
      : 'Aucun projet ne correspond à ces critères.';
  }
}

search.addEventListener('input', filterProjects);
categories.forEach(button => {
  button.addEventListener('click', () => {
    category = button.dataset.filter;
    filterProjects();
  });
});
reset.addEventListener('click', () => {
  search.value = '';
  category = 'all';
  favoritesOnly = false;
  filterProjects();
  search.focus();
});

// 2. Seuls les identifiants des projets favoris sont stockés.
const storageKey = 'prestige-favoris';
const favorites = new Set();
const warning = document.querySelector('#storageWarning');
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
  if (Array.isArray(saved)) {
    cards.forEach(card => {
      if (saved.includes(card.dataset.id)) favorites.add(card.dataset.id);
    });
  }
} catch {
  warning.hidden = false;
}

function updateFavorites() {
  document.querySelector('#favoriteCount').textContent = favorites.size;
  cards.forEach(card => {
    const selected = favorites.has(card.dataset.id);
    const button = card.querySelector('.favorite');
    const title = card.querySelector('h2').textContent;
    button.setAttribute('aria-label', 'Favori pour ' + title);
    button.title = selected ? 'Retirer des favoris' : 'Ajouter aux favoris';
    button.setAttribute('aria-pressed', selected);
    button.querySelector('i').className = selected ? 'bi bi-heart-fill' : 'bi bi-heart';
  });
  filterProjects();
}

cards.forEach(card => {
  card.querySelector('.favorite').addEventListener('click', () => {
    const id = card.dataset.id;
    if (favorites.has(id)) favorites.delete(id);
    else favorites.add(id);
    try {
      localStorage.setItem(storageKey, JSON.stringify([...favorites]));
      warning.hidden = true;
    } catch {
      warning.hidden = false;
    }
    updateFavorites();
    if (card.hidden) onlyFavorites.focus();
  });
});

onlyFavorites.addEventListener('click', () => {
  favoritesOnly = !favoritesOnly;
  filterProjects();
});
updateFavorites();
