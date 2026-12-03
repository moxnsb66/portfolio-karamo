const translations = {
  "fr": {
    "navHome": "Accueil",
    "navAbout": "À propos",
    "navProjects": "Projets",
    "navContact": "Contact",
    "eyebrow": "ÉTUDIANT EN GÉNIE INFORMATIQUE",
    "heroTitle": "Bonjour, je suis Karamo Kaba.",
    "heroDescription": "Je construis des applications web complètes, de la base de données jusqu'à l'interface, et les systèmes embarqués m'intéressent aussi.",
    "viewProjects": "Voir mes projets",
    "downloadCV": "Télécharger mon CV",
    "aboutLabel": "MON PARCOURS",
    "aboutTitle": "À propos de moi",
    "aboutText": "Je suis étudiant au baccalauréat en génie informatique à l'Université du Québec à Chicoutimi. Je développe mes compétences à travers des projets en programmation, algorithmique et systèmes informatiques et électroniques.",
    "skillsTitle": "Compétences techniques",
    "projectsLabel": "MES RÉALISATIONS",
    "projectsTitle": "Projets sélectionnés",
    "project1Title": "Optimisation des trajets STS",
    "project1Description": "Modélisation d'un réseau de transport et recherche d'itinéraires avec BFS et Dijkstra.",
    "project2Title": "Simulation XBot",
    "project2Description": "Développement d'une simulation de robots utilisant les principes de programmation orientée objet.",
    "project3Title": "Téléopération minière",
    "project3Description": "Projet universitaire portant sur la commande à distance d'équipements miniers et les communications.",
    "contactLabel": "RESTONS EN CONTACT",
    "contactTitle": "Travaillons ensemble",
    "contactText": "Ouvert aux opportunités de stage en génie informatique pour l'été 2027.",
    "contactButton": "Me contacter",
    "skipLink": "Aller au contenu",
    "navigationLabel": "Navigation principale",
    "languageLabel": "Choisir la langue",
    "roleLabel": "Mon rôle",
    "technologyLabel": "Technologies",
    "challengeLabel": "Difficultés résolues",
    "resultLabel": "Résultats",
    "project1Technologies": "C++ · BFS · Dijkstra",
    "project2Technologies": "C++ · Programmation orientée objet",
    "project3Technologies": "Réseaux · Simulation",
    "systemsLabel": "Systèmes",
    "metaDescription": "Portfolio de Karamo Kaba, étudiant en génie informatique à l'UQAC : applications web, algorithmique et systèmes.",
    "codeProgram": "\"Génie informatique\"",
    "codeSeeking": "\"Stage, été 2027\"",
    "kabaTitle": "Kaba Realty, gestion immobilière",
    "kabaDescription": "Application web de gestion locative (propriétés, unités, locataires, baux, paiements et réparations), construite pour ma propre compagnie.",
    "kabaRole": "Conception et développement : base de données, serveur et interface.",
    "kabaTechnologies": "Python (Flask) · PostgreSQL · Docker · Stripe",
    "kabaChallenge": "Séparer les données de chaque organisation directement dans PostgreSQL (sécurité par ligne), pour que chaque client n'accède qu'à ses propres données.",
    "kabaResult": "En ligne, avec un espace propriétaire et un espace locataire, le paiement du loyer par Stripe et la génération des baux en PDF.",
    "liveLabel": "Application en ligne, accès sur compte :",
    "githubLink": "Profil GitHub : moxnsb66",
    "linkedinLink": "Profil LinkedIn : Karamo Kaba"
  },
  "en": {
    "navHome": "Home",
    "navAbout": "About",
    "navProjects": "Projects",
    "navContact": "Contact",
    "eyebrow": "COMPUTER ENGINEERING STUDENT",
    "heroTitle": "Hi, I'm Karamo Kaba.",
    "heroDescription": "I build complete web applications, from the database to the interface, and I am also interested in embedded systems.",
    "viewProjects": "View my projects",
    "downloadCV": "Download my résumé",
    "aboutLabel": "MY BACKGROUND",
    "aboutTitle": "About me",
    "aboutText": "I am pursuing a bachelor’s degree in computer engineering at Université du Québec à Chicoutimi. I develop my skills through projects in programming, algorithms, and computer systems and electronics.",
    "skillsTitle": "Technical skills",
    "projectsLabel": "MY WORK",
    "projectsTitle": "Featured projects",
    "project1Title": "STS route optimization",
    "project1Description": "Modeling a transit network and finding routes using BFS and Dijkstra algorithms.",
    "project2Title": "XBot simulation",
    "project2Description": "Building a robot simulation using object-oriented programming principles.",
    "project3Title": "Mining teleoperation",
    "project3Description": "University project exploring remote control of mining equipment and communications.",
    "contactLabel": "GET IN TOUCH",
    "contactTitle": "Let's work together",
    "contactText": "Open to computer engineering internship opportunities for summer 2027.",
    "contactButton": "Contact me",
    "skipLink": "Skip to content",
    "navigationLabel": "Main navigation",
    "languageLabel": "Choose a language",
    "roleLabel": "My role",
    "technologyLabel": "Technologies",
    "challengeLabel": "Challenges solved",
    "resultLabel": "Results",
    "project1Technologies": "C++ · BFS · Dijkstra",
    "project2Technologies": "C++ · Object-oriented programming",
    "project3Technologies": "Networks · Simulation",
    "systemsLabel": "Systems",
    "metaDescription": "Portfolio of Karamo Kaba, computer engineering student at UQAC: web applications, algorithms and systems.",
    "codeProgram": "\"Computer engineering\"",
    "codeSeeking": "\"Internship, summer 2027\"",
    "kabaTitle": "Kaba Realty, property management",
    "kabaDescription": "Web application for rental management (properties, units, tenants, leases, payments and repairs), built for my own company.",
    "kabaRole": "Design and development: database, server and interface.",
    "kabaTechnologies": "Python (Flask) · PostgreSQL · Docker · Stripe",
    "kabaChallenge": "Keeping each organization's data separate inside PostgreSQL itself (row-level security), so each client can only reach its own data.",
    "kabaResult": "Live, with an owner area and a tenant area, rent payment through Stripe and PDF lease generation.",
    "liveLabel": "Live application, account access only:",
    "githubLink": "GitHub profile: moxnsb66",
    "linkedinLink": "LinkedIn profile: Karamo Kaba"
  }
};

function setLanguage(lang) {
  if (!Object.hasOwn(translations, lang)) return;

  const dictionary = translations[lang];
  document.documentElement.lang = lang;
  document.querySelector('meta[name="description"]').content = dictionary.metaDescription;

  document.querySelectorAll('[data-i18n]').forEach(element => {
    const translation = dictionary[element.dataset.i18n];
    if (translation) element.textContent = translation;
  });

  document.querySelectorAll('[data-i18n-aria-label]').forEach(element => {
    const label = dictionary[element.dataset.i18nAriaLabel];
    if (label) element.setAttribute('aria-label', label);
  });

  document.querySelectorAll('.lang-btn').forEach(button => {
    const selected = button.dataset.lang === lang;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });

  try {
    localStorage.setItem('portfolio-language', lang);
  } catch {
    // Language switching also works when browser storage is unavailable.
  }
}

document.querySelectorAll('.lang-btn').forEach(button => {
  button.addEventListener('click', () => setLanguage(button.dataset.lang));
});

document.getElementById('year').textContent = new Date().getFullYear();
let initialLanguage = 'fr';
try {
  const savedLanguage = localStorage.getItem('portfolio-language');
  if (Object.hasOwn(translations, savedLanguage)) initialLanguage = savedLanguage;
} catch {
  // French is the default when browser storage is unavailable.
}
setLanguage(initialLanguage);
document.documentElement.classList.remove('i18n-pending');

// Track wrapping and text zoom instead of assuming a fixed header height.
const header = document.querySelector('.header');
function updateHeaderHeight() {
  const height = getComputedStyle(header).position === 'sticky'
    ? header.getBoundingClientRect().height
    : 0;
  document.documentElement.style.setProperty('--header-height', height + 'px');
}
if ('ResizeObserver' in window) {
  new ResizeObserver(updateHeaderHeight).observe(header);
}
window.addEventListener('resize', updateHeaderHeight);
updateHeaderHeight();
