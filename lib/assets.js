const html = 'text/html; charset=utf-8';
const css = 'text/css; charset=utf-8';
const js = 'text/javascript; charset=utf-8';
const text = 'text/plain; charset=utf-8';

export const assets = {
  '/': ['web/index.html', html],
  '/index.html': ['web/index.html', html],
  '/forum.css': ['web/forum.css', css],
  '/programme.js': ['web/programme.js', js],
  '/stands.js': ['web/stands.js', js],
  '/contact.js': ['web/contact.js', js],
  '/assets/forum.jpg': ['web/assets/forum.jpg', 'image/jpeg'],
  '/equipe': ['web/equipe/index.html', html],
  '/equipe/': ['web/equipe/index.html', html],
  '/equipe/espace.css': ['web/equipe/espace.css', css],
  '/equipe/espace.js': ['web/equipe/espace.js', js],
  '/equipe/tickets.json': ['web/equipe/tickets.json', 'application/json; charset=utf-8'],
  '/equipe/planning.md': ['docs/planning.md', text],
  '/equipe/decision.md': ['docs/decision.md', text],
  '/equipe/recette.md': ['docs/recette.md', text],
  '/equipe/retrospective.md': ['docs/retrospective.md', text],
};
