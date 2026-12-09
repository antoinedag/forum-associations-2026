const filters = document.querySelector('#filtres-programme');
const buttons = Array.from(filters.querySelectorAll('button'));
const events = document.querySelectorAll('.schedule [data-period]');

filters.hidden = false;
filters.addEventListener('click', (event) => {
  const selected = event.target.closest('button');
  if (!selected) return;

  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button === selected));
  }
  for (const entry of events) {
    entry.hidden = selected.dataset.period !== 'all' && selected.dataset.period !== entry.dataset.period;
  }
});
