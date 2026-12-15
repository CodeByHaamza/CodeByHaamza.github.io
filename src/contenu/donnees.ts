// Les types communs et ce qui me concerne moi. Les projets sont dans
// projets.ts, le parcours dans parcours.ts, le travail d'equipe dans
// equipes.ts.
//
// Ces fichiers sont aussi lus par Node au moment du build
// (outils/routes.mjs) : pas d'enum ni de namespace, et des imports avec
// leur extension.

export type Langue = "fr" | "en";

/** Un texte dans les deux langues. */
export type Bi = Record<Langue, string>;

export type Contexte = "perso" | "equipe" | "universite";
export type Domaine =
  "web" | "jeu" | "traduction" | "systeme" | "science" | "mobile";

export interface Projet {
  id: string;
  nom: string;
  /** Les projets a univers ont leur page habillee et leur tome. */
  univers?: boolean;
  annee: string;
  contexte: Contexte;
  domaine: Domaine;
  pile: string[];
  /** Quelques mots, sur la couverture. */
  accroche: Bi;
  /** Une phrase : listes, apercus de lien, terminal. */
  resume: Bi;
  /** Ce que j'ai fait, moi. A remplir des qu'on est plusieurs. */
  role?: Bi;
  equipe?: string[];
  faits?: { v: string; n: Bi }[];
  etude: { probleme: Bi; approche: Bi; difficile: Bi; preuve: Bi };
  /** Vide : la carte affiche `mot` a la place. */
  couverture: string;
  mot?: Bi;
  code?: string;
  demo?: string;
  liens?: { nom: Bi; url: string }[];
  images?: { src: string; legende: Bi; l: number; h: number }[];
}

export const A_PROPOS: Record<Langue, string[]> = {
  fr: [
    "Je m'appelle Hamza Karrouchi. Je suis en 3e année de BUT Informatique à",
    "Nice, et développeur full-stack en alternance chez Ciffréo Bona.",
    "",
    "J'aime comprendre un système de bout en bout, de la base de données à",
    "l'écran. C'est pour ça que mes projets partent dans tous les sens : un",
    "jeu quotidien, des traductions de jeux PSP, un serveur qui me parle sur",
    "Discord avec la voix de personnages de manga, une foule simulée.",
    "",
    "Leur point commun : ils tournent. Des tests, un déploiement, des gens",
    "qui s'en servent. La suite que je vise, c'est le cycle ingénieur de",
    "Polytech Nice Sophia, toujours en alternance.",
  ],
  en: [
    "I'm Hamza Karrouchi. I'm in the third year of a CS degree (BUT) in Nice,",
    "and a work-study full-stack developer at Ciffréo Bona.",
    "",
    "I like understanding a system end to end, from the database to the",
    "screen. That is why my projects go in every direction: a daily game,",
    "translations of PSP games, a server that talks to me on Discord in the",
    "voice of manga characters, a simulated crowd.",
    "",
    "What they share: they run. Tests, a deployment, people using them. Next",
    "goal: the engineering degree at Polytech Nice Sophia, still work-study.",
  ],
};

export const PILE: { cat: Bi; items: string[] }[] = [
  {
    cat: { fr: "langages", en: "languages" },
    items: ["TypeScript", "JavaScript", "Python", "Java", "PHP", "SQL", "C"],
  },
  {
    cat: { fr: "web et back-end", en: "web and back end" },
    items: ["React", "Next.js", "NestJS", "TypeORM", "Spring Boot", "Laravel",
      "Nuxt", "Vite"],
  },
  {
    cat: { fr: "données", en: "data" },
    items: ["PostgreSQL", "MySQL / MariaDB", "SQLite", "Redis", "pandas"],
  },
  {
    cat: { fr: "mise en production", en: "shipping" },
    items: ["Docker", "GitLab CI", "GitHub Actions", "Linux", "Grafana",
      "Prometheus"],
  },
  {
    cat: { fr: "qualité", en: "quality" },
    items: ["Vitest", "Playwright", "pytest", "PHPUnit", "TDD", "Scrum / Jira"],
  },
  {
    cat: { fr: "terriers de lapin", en: "rabbit holes" },
    items: ["ROM hacking PSP et 3DS", "MediaPipe", "ONNX Runtime Web",
      "pygame-ce", "ESP32 / NFC"],
  },
];

export const LANGUES: { nom: Bi; niveau: Bi }[] = [
  {
    nom: { fr: "Français", en: "French" },
    niveau: { fr: "langue maternelle", en: "native" },
  },
  {
    nom: { fr: "Anglais", en: "English" },
    niveau: { fr: "B2, TOEIC en préparation", en: "B2, TOEIC in progress" },
  },
  {
    nom: { fr: "Espagnol", en: "Spanish" },
    niveau: { fr: "intermédiaire", en: "intermediate" },
  },
];

export const MATERIEL: { nom: Bi; v: Bi }[] = [
  {
    nom: { fr: "processeur", en: "cpu" },
    v: { fr: "Ryzen 9 9950X3D", en: "Ryzen 9 9950X3D" },
  },
  {
    nom: { fr: "graphique", en: "gpu" },
    v: { fr: "RTX 5080", en: "RTX 5080" },
  },
  {
    nom: { fr: "mémoire", en: "memory" },
    v: { fr: "32 Go de DDR5", en: "32 GB of DDR5" },
  },
  {
    nom: { fr: "écrans", en: "screens" },
    v: { fr: "deux 27 pouces en 1440p", en: "two 27-inch 1440p" },
  },
  {
    nom: { fr: "serveur", en: "server" },
    v: {
      fr: "un vieux portable ASUS sous Ubuntu",
      en: "an old ASUS laptop running Ubuntu",
    },
  },
];

export const MAIL = "hamza.karrouchi.dev@gmail.com";

export const LIENS: { nom: string; url: string; affiche: string }[] = [
  { nom: "GitHub", url: "https://github.com/CodeByHaamza", affiche: "CodeByHaamza" },
  { nom: "LinkedIn", url: "https://www.linkedin.com/in/hamza-karrouchi/", affiche: "in/hamza-karrouchi" },
  { nom: "Mail", url: `mailto:${MAIL}`, affiche: MAIL },
  { nom: "Instagram", url: "https://www.instagram.com/hamza_06510/", affiche: "@hamza_06510" },
  { nom: "Discord", url: "https://discord.com/users/690536004758536192", affiche: "discord.com" },
  { nom: "Steam", url: "https://steamcommunity.com/profiles/76561199179744533/", affiche: "steamcommunity.com" },
];

/** Le CV public, dans public/cv : sans telephone ni adresse. */
export const CV: Bi = {
  fr: "/cv/hamza-karrouchi-cv.pdf",
  en: "/cv/hamza-karrouchi-cv-en.pdf",
};

export const GOUTS: Record<Langue, string[]> = {
  fr: [
    "manga      JoJo partie 7 (Steel Ball Run), Goodnight Punpun, Uzumaki",
    "anime      Fullmetal Alchemist Brotherhood, L'Attaque des Titans",
    "jeux       Persona 5 Royal, Elden Ring, Bloodborne, Black Myth Wukong",
    "films      la trilogie Spider-Verse, sans discussion",
    "étagère    environ 300 tomes, dont des exclusifs et des éditions limitées",
  ],
  en: [
    "manga      JoJo Part 7 (Steel Ball Run), Goodnight Punpun, Uzumaki",
    "anime      Fullmetal Alchemist Brotherhood, Attack on Titan",
    "games      Persona 5 Royal, Elden Ring, Bloodborne, Black Myth Wukong",
    "films      the Spider-Verse trilogy, no debate",
    "shelf      about 300 volumes, including exclusives and limited editions",
  ],
};
