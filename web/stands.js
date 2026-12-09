const filters = document.querySelector('#filtres-stands');
const search = document.querySelector('#recherche-stand');
const theme = document.querySelector('#theme-stand');
const results = document.querySelector('#resultats-stands');

function normalize(text) {
  return text.toLocaleLowerCase('fr').normalize('NFD')
    .replace(/\p{Diacritic}/gu, '').replace(/[’']/g, ' ');
}

const stands = Array.from(document.querySelectorAll('.stand'), (element) => ({
  element,
  theme: element.dataset.theme,
  text: normalize(element.textContent),
}));

function updateStands() {
  const terms = normalize(search.value).trim().split(/\s+/).filter(Boolean);
  let visible = 0;
  for (const stand of stands) {
    const matchesTheme = theme.value === 'all' || theme.value === stand.theme;
    stand.element.hidden = !(matchesTheme && terms.every((term) => stand.text.includes(term)));
    if (!stand.element.hidden) visible += 1;
  }
  const label = visible === 1 ? 'stand' : 'stands';
  results.textContent = visible ? `${visible} ${label}` : 'Aucun stand ne correspond à ces filtres.';
}

filters.hidden = false;
results.hidden = false;
search.addEventListener('input', updateStands);
theme.addEventListener('change', updateStands);
updateStands();
