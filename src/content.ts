export type Language = 'fr' | 'en';
export type Localized = Record<Language, string>;
export const l = (fr: string, en: string): Localized => ({ fr, en });

/** Contenu éditorial : ajoutez ici les fichiers et liens lorsqu'ils sont prêts.
 * Les chemins de fichiers sont relatifs à public/, sans slash initial.
 * null affiche un emplacement honnête, sans lien cassé.
 */
export const profile = {
  name: 'Taha Zazari',
  github: 'https://github.com/tahazaz',
  email: null as string | null,
  linkedin: null as string | null,
  internshipReport: null as string | null,
  photo: null as string | null,
  cv: { fr: null, en: null } as Record<Language, string | null>,
};

export const navigation = [
  ['accueil', l('Accueil', 'Home')],
  ['apropos', l('À propos', 'About')],
  ['formation', l('Formation', 'Education')],
  ['experience', l('Expérience', 'Experience')],
  ['competences', l('Compétences', 'Skills')],
  ['projets', l('Projets', 'Projects')],
  ['preuves', l('Portfolio de compétences', 'Skills portfolio')],
  ['recherche', l('Projet professionnel', 'Career & research')],
  ['mobilite', l('Mobilité internationale', 'International mobility')],
  ['contact', l('CV & contact', 'CV & contact')],
] as const;

export const copy = {
  skip: l('Aller au contenu', 'Skip to content'),
  menu: l('Ouvrir le menu', 'Open menu'),
  close: l('Fermer le menu', 'Close menu'),
  light: l('Activer le mode clair', 'Switch to light mode'),
  dark: l('Activer le mode sombre', 'Switch to dark mode'),
  eyebrow: l('Élève-ingénieur · Sciences du Numérique', 'Engineering student · Digital Sciences'),
  hero: l('Des mathématiques aux systèmes intelligents.', 'From mathematics to intelligent systems.'),
  intro: l('En deuxième année à Toulouse INP – ENSEEIHT, j’explore l’intelligence artificielle et les mathématiques appliquées, avec la recherche comme horizon.', 'A second-year engineering student at Toulouse INP – ENSEEIHT, exploring artificial intelligence and applied mathematics, with a future in research in mind.'),
  explore: l('Découvrir mes projets', 'Explore my projects'),
  journey: l('Mon parcours', 'My background'),
  heroNote: l('Comprendre. Modéliser. Construire.', 'Understand. Model. Build.'),
  illustration: l('Exploration mathématique · illustration', 'Mathematical exploration · illustration'),
  aboutLabel: l('À propos de moi', 'About me'),
  aboutTitle: l('La curiosité comme point de départ.', 'Curiosity is the starting point.'),
  aboutText: l('Je suis Taha Zazari, élève-ingénieur en Sciences du Numérique à l’ENSEEIHT. Après une CPGE en Mathématiques et Physique à Al Zahrawi, à Rabat, je poursuis un parcours à la croisée des mathématiques et de l’informatique.', 'I’m Taha Zazari, a Digital Sciences engineering student at ENSEEIHT. Following preparatory classes in Mathematics and Physics at Al Zahrawi in Rabat, I’m continuing my studies at the intersection of mathematics and computer science.'),
  aboutMore: l('L’apprentissage automatique, le traitement d’images et du signal, l’optimisation et les systèmes autonomes nourrissent mes intérêts. Mon ambition est de poursuivre en doctorat et de contribuer à la recherche et au développement.', 'Machine learning, image and signal processing, optimization, and autonomous systems shape my interests. My ambition is to pursue a PhD and contribute to research and development.'),
  photo: l('Photo à venir', 'Photo coming soon'),
  construction: l('En cours de construction', 'Under construction'),
  educationLabel: l('Formation', 'Education'),
  educationTitle: l('Des fondations scientifiques solides.', 'A foundation in science.'),
  current: l('Formation actuelle', 'Current studies'),
  engineering: l('Cycle ingénieur · Deuxième année', 'Engineering degree · Second year'),
  department: l('Département Sciences du Numérique', 'Department of Digital Sciences'),
  previous: l('Formation précédente', 'Previous studies'),
  cpge: l('CPGE · Mathématiques et Physique', 'Preparatory classes · Mathematics & Physics'),
  cpgePlace: l('Al Zahrawi · Rabat, Maroc', 'Al Zahrawi · Rabat, Morocco'),
  educationDates: l('Dates de scolarité : en cours de construction.', 'Dates of study: under construction.'),
  experienceLabel: l('Expérience professionnelle', 'Professional experience'),
  experienceTitle: l('Du code à un usage concret.', 'Code with a practical purpose.'),
  internship: l('Stage · Juillet – août 2026', 'Internship · July – August 2026'),
  experienceText: l('Participation au développement d’une application interne de gestion des ressources humaines, avec Java, SQL et du développement frontend.', 'Contributed to the development of an internal human resources management application, using Java, SQL and frontend development.'),
  experienceNote: l('Rapport de stage et détail des contributions : en cours de construction.', 'Internship report and details of contributions: under construction.'),
  skillsLabel: l('Compétences techniques et scientifiques', 'Technical & scientific skills'),
  skillsTitle: l('Une boîte à outils en construction.', 'A growing toolkit.'),
  skillsNote: l('Technologies et méthodes mobilisées dans mes expériences et projets. Les preuves détaillées sont présentées dans le portfolio de compétences.', 'Technologies and methods used in my experience and projects. Supporting evidence is outlined in the skills portfolio.'),
  projectsLabel: l('Projets personnels et académiques', 'Personal & academic projects'),
  projectsTitle: l('Apprendre en construisant.', 'Learning by building.'),
  projectsIntro: l('Une sélection de projets, de l’apprentissage automatique aux réseaux. Les rapports et démonstrations seront ajoutés progressivement.', 'Selected projects, from machine learning to networks. Reports and demonstrations will be added progressively.'),
  all: l('Tous les projets', 'All projects'),
  personal: l('Personnel', 'Personal'),
  academic: l('Académique', 'Academic'),
  details: l('Détails du projet', 'Project details'),
  development: l('En développement', 'In development'),
  academicProject: l('Projet académique', 'Academic project'),
  objective: l('Sujet du projet', 'Project scope'),
  evidence: l('Rapport / preuve', 'Report / evidence'),
  demo: l('Démonstration', 'Demo'),
  source: l('Code source', 'Source code'),
  results: l('Résultats et contributions détaillées', 'Results and detailed contributions'),
  evidenceLabel: l('Portfolio de compétences', 'Skills portfolio'),
  evidenceTitle: l('Relier les compétences aux réalisations.', 'Connecting skills with work.'),
  evidenceIntro: l('Chaque compétence est reliée à une expérience ou à un projet identifié. Les documents justificatifs restent à ajouter ; aucun niveau de maîtrise ni résultat chiffré n’est revendiqué.', 'Each skill is linked to an identified experience or project. Supporting documents are still to be added; no proficiency ratings or quantitative results are claimed.'),
  skill: l('Compétence mobilisée', 'Skill applied'),
  realization: l('Réalisation associée', 'Related work'),
  proof: l('Preuve documentaire', 'Supporting evidence'),
  researchLabel: l('Projet professionnel & recherche', 'Career goals & research'),
  researchTitle: l('La recherche comme horizon.', 'Looking towards research.'),
  researchIntro: l('Je souhaite poursuivre en doctorat, puis travailler dans la recherche et le développement. Ces domaines d’intérêt dessinent la direction que je veux donner à mon parcours.', 'I aim to pursue a PhD and then work in research and development. These areas of interest outline the direction I want to take.'),
  interests: l('Domaines d’intérêt', 'Areas of interest'),
  researchNote: l('Sujet de thèse, laboratoire et programme doctoral : en cours de construction.', 'Thesis topic, laboratory and doctoral programme: under construction.'),
  mobilityLabel: l('Mobilité internationale', 'International mobility'),
  mobilityTitle: l('Ouvrir de nouvelles perspectives.', 'Opening new perspectives.'),
  mobilityIntro: l('Deux établissements envisagés pour une mobilité internationale. Ces pistes correspondent à des intentions de candidature ; aucune admission n’est annoncée.', 'Two institutions under consideration for international mobility. These are potential applications; no admission is claimed.'),
  planned: l('Candidature envisagée', 'Application under consideration'),
  mobilityNote: l('Programme, calendrier et dossier : en cours de construction.', 'Programme, timeline and application: under construction.'),
  contactLabel: l('CV & contact', 'CV & contact'),
  contactTitle: l('Poursuivons la conversation.', 'Let’s continue the conversation.'),
  contactIntro: l('Retrouvez mon profil GitHub. Mon CV et mes autres coordonnées professionnelles seront ajoutés ici.', 'Visit my GitHub profile. My CV and additional professional contact details will be added here.'),
  github: l('Mon profil GitHub', 'My GitHub profile'),
  download: l('Télécharger le CV', 'Download CV'),
  cvNote: l('CV PDF · En cours de construction', 'PDF CV · Under construction'),
  emailNote: l('Adresse de contact · En cours de construction', 'Contact email · Under construction'),
  footer: l('Un portfolio en évolution, comme mon parcours.', 'A portfolio that grows with my journey.'),
  privacy: l('Sans suivi publicitaire. Seuls la langue et le thème sont mémorisés dans votre navigateur.', 'No advertising trackers. Only language and theme preferences are stored in your browser.'),
  top: l('Retour en haut', 'Back to top'),
};

export const skillGroups = [
  { title: l('Développement', 'Development'), tags: ['Java', 'SQL', 'Ada'], text: l('Stage Full Stack et projets académiques de simulation et de routage.', 'Full Stack internship and academic simulation and routing projects.') },
  { title: l('Apprentissage automatique', 'Machine learning'), tags: ['SVM', 'PCA', 'K-means', 'DBSCAN'], text: l('Projets académiques en classification bayésienne, classification et regroupement de données.', 'Academic projects in Bayesian classification, classification and data clustering.') },
  { title: l('Socle scientifique', 'Scientific foundation'), tags: [l('Mathématiques', 'Mathematics'), l('Physique', 'Physics')], text: l('Formation en CPGE Mathématiques et Physique, puis en Sciences du Numérique.', 'Preparatory studies in Mathematics and Physics, followed by Digital Sciences.') },
];

export interface Project {
  id: string;
  title: Localized;
  category: 'personal' | 'academic';
  visual: 'plans' | 'network' | 'router' | 'clusters';
  tags: string[];
  description: Localized;
  report: string | null;
  demo: string | null;
  source: string | null;
}
export const projects: Project[] = [
  {
    id: 'plandiff', title: l('PlanDiff AI', 'PlanDiff AI'), category: 'personal', visual: 'plans',
    tags: ['IA', 'Plans industriels'],
    description: l('Projet personnel d’intelligence artificielle pour la comparaison de plans industriels et la détection d’anomalies. Le projet est actuellement en développement.', 'A personal artificial intelligence project for comparing industrial drawings and detecting anomalies. The project is currently in development.'),
    report: null, demo: null, source: null,
  },
  {
    id: 'air', title: l('Simulateur de réseau aérien', 'Air network simulator'), category: 'academic', visual: 'network',
    tags: ['Java', 'Simulation'],
    description: l('Projet académique de simulation d’un réseau aérien en Java. Le périmètre fonctionnel, les contributions et les résultats détaillés sont en cours de construction.', 'An academic air network simulation project in Java. Functional scope, contributions and detailed results are under construction.'),
    report: null, demo: null, source: null,
  },
  {
    id: 'ipv4', title: l('Routeur IPv4', 'IPv4 router'), category: 'academic', visual: 'router',
    tags: ['Ada', 'IPv4', 'Cache'],
    description: l('Projet académique de routeur IPv4 avec gestion du cache, développé en Ada. Le rapport, les choix d’implémentation et les résultats détaillés sont en cours de construction.', 'An academic IPv4 router project with cache management, developed in Ada. The report, implementation choices and detailed results are under construction.'),
    report: null, demo: null, source: null,
  },
  {
    id: 'ml', title: l('Explorer le Machine Learning', 'Exploring Machine Learning'), category: 'academic', visual: 'clusters',
    tags: ['SVM', 'PCA', 'K-means', 'DBSCAN'],
    description: l('Projets académiques autour des SVM, de la classification bayésienne, de la PCA, de K-means et de DBSCAN. Les jeux de données, protocoles et résultats sont en cours de construction.', 'Academic projects covering SVMs, Bayesian classification, PCA, K-means and DBSCAN. Datasets, experimental protocols and results are under construction.'),
    report: null, demo: null, source: null,
  },
];
export const evidenceRows = [
  { skill: l('Développement Java, SQL et frontend', 'Java, SQL and frontend development'), work: l('Stage Full Stack · I-Eteria', 'Full Stack internship · I-Eteria'), target: 'experience' },
  { skill: l('Programmation Java appliquée à la simulation', 'Java programming applied to simulation'), work: l('Simulateur de réseau aérien', 'Air network simulator'), target: 'project-air' },
  { skill: l('Programmation Ada et gestion du cache', 'Ada programming and cache management'), work: l('Routeur IPv4', 'IPv4 router'), target: 'project-ipv4' },
  { skill: l('Classification, réduction de dimension et clustering', 'Classification, dimensionality reduction and clustering'), work: l('Projets de Machine Learning', 'Machine Learning projects'), target: 'project-ml' },
];
export const researchAreas = [
  l('Intelligence artificielle', 'Artificial intelligence'),
  l('Machine Learning & Deep Learning', 'Machine Learning & Deep Learning'),
  l('Traitement d’images et du signal', 'Image & signal processing'),
  l('Mathématiques appliquées & optimisation', 'Applied mathematics & optimization'),
  l('Robotique & systèmes autonomes', 'Robotics & autonomous systems'),
];
