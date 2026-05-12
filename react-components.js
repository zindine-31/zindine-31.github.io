/* ============================================================
   CV Personnel Interactif — react-components.js
   Composants React :
     - ProjectCard  : carte projet avec tags et liens
     - ProjectGrid  : grille de 3 projets
     - ContactForm  : formulaire avec validation jQuery intégrée
   ============================================================ */

const { useState } = React;

/* ──────────────────────────────────────────────
   Données des projets
   ────────────────────────────────────────────── */
const PROJECTS = [
  {
    id: 1,
    emoji: '🌐',
    title: 'Portfolio Web',
    description:
      'CV personnel interactif hébergé sur GitHub Pages. Conçu avec HTML5, CSS3, jQuery et ReactJS. Design responsive, animations fluides et formulaire de contact validé.',
    tags: ['HTML5', 'CSS3', 'jQuery', 'ReactJS', 'GitHub Pages'],
    github: 'https://github.com',
    demo: 'https://github.com',
  },
  {
    id: 2,
    emoji: '🌤️',
    title: 'Application Météo',
    description:
      'Application météo en temps réel qui utilise l'API OpenWeatherMap pour afficher les prévisions selon la localisation de l'utilisateur, avec une interface claire et intuitive.',
    tags: ['JavaScript', 'REST API', 'CSS3', 'HTML5'],
    github: 'https://github.com',
    demo: 'https://github.com',
  },
  {
    id: 3,
    emoji: '🎮',
    title: 'Runner Game C++',
    description:
      'Jeu de type endless runner développé en C++ avec la bibliothèque SFML. Gestion des collisions, score dynamique, obstacles aléatoires et animation de sprite.',
    tags: ['C++', 'SFML', 'OOP', 'Algorithmes'],
    github: 'https://github.com',
    demo: null,
  },
];

/* ──────────────────────────────────────────────
   Composant : ProjectCard
   ────────────────────────────────────────────── */
function ProjectCard ({ emoji, title, description, tags, github, demo }) {
  return (
    React.createElement('div', { className: 'project-card' },

      /* En-tête : emoji + liens */
      React.createElement('div', { className: 'project-header' },
        React.createElement('span', { className: 'project-emoji' }, emoji),
        React.createElement('div', { className: 'project-links' },
          React.createElement('a', { href: github, target: '_blank', rel: 'noopener', title: 'GitHub' },
            /* SVG GitHub icon */
            React.createElement('svg', {
              viewBox: '0 0 24 24', width: '16', height: '16',
              fill: 'currentColor'
            },
              React.createElement('path', {
                d: 'M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z'
              })
            )
          ),
          demo && React.createElement('a', { href: demo, target: '_blank', rel: 'noopener', title: 'Démo live' },
            React.createElement('svg', {
              viewBox: '0 0 24 24', width: '16', height: '16',
              fill: 'none', stroke: 'currentColor',
              strokeWidth: '2', strokeLinecap: 'round', strokeLinejoin: 'round'
            },
              React.createElement('path', { d: 'M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6' }),
              React.createElement('polyline', { points: '15 3 21 3 21 9' }),
              React.createElement('line', { x1: '10', y1: '14', x2: '21', y2: '3' })
            )
          )
        )
      ),

      /* Titre */
      React.createElement('h3', { className: 'project-title' }, title),

      /* Description */
      React.createElement('p', { className: 'project-desc' }, description),

      /* Tags technologiques */
      React.createElement('div', { className: 'project-tags' },
        tags.map(tag =>
          React.createElement('span', { key: tag, className: 'tag' }, tag)
        )
      )
    )
  );
}

/* ──────────────────────────────────────────────
   Composant : ProjectGrid
   ────────────────────────────────────────────── */
function ProjectGrid () {
  return React.createElement(
    React.Fragment,
    null,
    PROJECTS.map(p =>
      React.createElement(ProjectCard, { key: p.id, ...p })
    )
  );
}

function ContactFormStatus () {
  const [sent, setSent] = useState(false);

  // Expose setSent pour que jQuery puisse le déclencher si besoin
  window.__setFormSent = setSent;

  if (sent) {
    return React.createElement('div', { id: 'form-success-react' },
      React.createElement('div', { style: {
        textAlign: 'center', padding: '1.5rem',
        background: 'rgba(0,201,167,.08)',
        border: '1px solid rgba(0,201,167,.3)',
        borderRadius: '14px', color: 'var(--accent)', fontWeight: '600'
      }},
        '✅ Merci ! Votre message a bien été envoyé.'
      )
    );
  }
  return null;
}

document.addEventListener('DOMContentLoaded', function () {

  /* Monte la grille de projets */
  const projectsRoot = document.getElementById('react-projects');
  if (projectsRoot) {
    ReactDOM.render(
      React.createElement(ProjectGrid),
      projectsRoot
    );
  }

});