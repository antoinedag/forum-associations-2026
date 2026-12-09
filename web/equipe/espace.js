const repo = 'https://github.com/antoinedag/forum-associations-2026';
const statuses = ['À faire', 'En cours', 'En revue', 'Terminé'];
const board = document.querySelector('#colonnes');
const progress = document.querySelector('#sprint-progress');
const pages = document.querySelector('#pages');
const docIds = ['planning', 'decision', 'recette', 'retrospective'];

function node(tag, value) {
  const element = document.createElement(tag);
  if (value) element.textContent = value;
  return element;
}

async function get(path) {
  const response = await fetch(`/equipe/${path}`);
  if (!response.ok) throw new Error('Données indisponibles.');
  return response;
}

function renderTicket(ticket) {
  const details = node('details');
  details.className = 'ticket';
  const meta = node('p', `${ticket.points} points · ${ticket.priority}`);
  meta.className = 'meta';
  const list = node('ul');
  for (const criterion of ticket.criteria) list.append(node('li', criterion));
  const link = node('a', 'Voir l’issue GitHub');
  link.href = `${repo}/issues/${ticket.issue}`;
  details.append(node('summary', `${ticket.id} · ${ticket.title}`), meta, node('p', ticket.story), list, link);
  return details;
}

async function renderBoard() {
  const tickets = await (await get('tickets.json')).json();
  for (const status of statuses) {
    const column = node('section');
    column.className = 'column';
    const group = tickets.filter((ticket) => ticket.status === status);
    const label = node('h3', status);
    label.append(node('span', String(group.length)));
    column.append(label);
    if (!group.length) {
      const empty = node('p', 'Aucune story');
      empty.className = 'empty-column';
      column.append(empty);
    }
    column.append(...group.map(renderTicket));
    board.append(column);
  }
  const done = tickets.filter((ticket) => ticket.status === 'Terminé');
  const points = done.reduce((sum, ticket) => sum + ticket.points, 0);
  progress.textContent = `${done.length} stories livrées · ${points} points réalisés · État à la remise`;
}

function renderDoc(id, markdown) {
  const article = node('article');
  article.id = id;
  article.className = 'doc';
  let list;
  for (const rawLine of markdown.split(/\r?\n/)) {
    const line = rawLine.replace(/\x60/g, '');
    if (line.startsWith('- ')) {
      if (!list) {
        list = node('ul');
        article.append(list);
      }
      list.append(node('li', line.slice(2)));
      continue;
    }
    list = null;
    if (line.startsWith('## ')) article.append(node('h4', line.slice(3)));
    else if (line.startsWith('# ')) article.append(node('h3', line.slice(2)));
    else if (line.trim()) article.append(node('p', line));
  }
  return article;
}

renderBoard().catch(() => { progress.textContent = 'Le tableau est disponible via GitHub.'; });
Promise.all(docIds.map(async (id) => renderDoc(id, await (await get(`${id}.md`)).text())))
  .then((articles) => {
    pages.append(...articles);
    const anchor = articles.find((article) => `#${article.id}` === location.hash);
    anchor?.scrollIntoView();
  })
  .catch(() => {
    const backup = node('a', 'Consulter la documentation sur GitHub');
    backup.href = `${repo}/tree/main/docs`;
    pages.append(backup);
  });
