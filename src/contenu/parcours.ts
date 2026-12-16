// Le parcours : entreprises et formation.
//
// Regle : rien ici qui ne soit deja sur mon CV, ou un chiffre arrondi publiable. Pas de capture, pas de
// code, pas de nom de collegue, pas d'outil interne.

import type { Bi } from "./donnees.ts";

export interface Entreprise {
  id: string;
  nom: string;
  lieu: Bi;
  periode: Bi;
  /** Sert a placer la frise, en annees decimales. */
  debut: number;
  fin: number;
  poste: Bi;
  accroche: Bi;
  intro: Bi;
  points: { titre: Bi; texte: Bi }[];
  faits: { v: string; n: Bi }[];
  pile: string[];
  appris: Bi;
  logo?: { src: string; l: number; h: number };
  site?: string;
}

export const ENTREPRISES: Entreprise[] = [
  {
    id: "ciffreo-bona",
    nom: "Ciffréo Bona",
    lieu: { fr: "Projets et Innovation, Carros", en: "Projects and Innovation, Carros" },
    periode: { fr: "avril 2026 → aujourd'hui", en: "April 2026 → today" },
    debut: 2026.25,
    fin: 2027,
    poste: {
      fr: "Développeur full-stack : stage, puis CDD, puis alternance",
      en: "Full-stack developer: internship, then contract, then work-study",
    },
    accroche: {
      fr: "La boutique en ligne des professionnels du bâtiment",
      en: "The online shop for building professionals",
    },
    intro: {
      fr: "Ciffréo Bona fournit des matériaux aux artisans et aux entreprises du bâtiment. J'y développe la plateforme e-commerce des trois enseignes du groupe. Je suis le seul développeur interne d'une équipe de prestataires.",
      en: "Ciffréo Bona supplies materials to builders and construction companies. I develop the e-commerce platform for the group's three brands. I am the only in-house developer in a team of contractors.",
    },
    points: [
      {
        titre: { fr: "Les comptes multiples", en: "Multiple accounts" },
        texte: {
          fr: "Mon plus gros chantier. Un client professionnel passe d'un compte à l'autre, et retrouve à chaque fois ses prix, son panier et ses commandes. J'ai aussi travaillé sur les devis et l'espace des commerciaux.",
          en: "My biggest piece of work. A trade customer switches between accounts, and finds the right prices, basket and orders each time. I also worked on quotes and on the sales team's area.",
        },
      },
      {
        titre: { fr: "Ciffréo BFA Studio", en: "Ciffréo BFA Studio" },
        texte: {
          fr: "Une application de bureau en Python, conçue seul, pour un calcul comptable annuel. Plusieurs heures sous Excel deviennent quelques secondes, au centime près. Environ 250 tests veillent dessus.",
          en: "A Python desktop app I designed on my own, for a yearly accounting calculation. Several hours in Excel become a few seconds, right to the cent. About 250 tests watch over it.",
        },
      },
      {
        titre: { fr: "Livrer sans casser", en: "Shipping without breaking" },
        texte: {
          fr: "Plus de 150 modifications relues puis acceptées en huit mois. Des tests d'intégration, une vérification automatique à chaque envoi, et des livraisons sur Kubernetes.",
          en: "Over 150 changes reviewed and accepted in eight months. Integration tests, automatic checks on every push, and deliveries on Kubernetes.",
        },
      },
    ],
    faits: [
      { v: "3", n: { fr: "enseignes", en: "brands" } },
      { v: "160", n: { fr: "agences", en: "branches" } },
      { v: "70 000", n: { fr: "références", en: "products" } },
      { v: "20/20", n: { fr: "la note du stage", en: "internship grade" } },
    ],
    pile: ["TypeScript", "Next.js", "NestJS", "PostgreSQL", "Python", "GitLab CI", "Kubernetes"],
    appris: {
      fr: "Entrer dans un grand code déjà en service, et comprendre le métier avant d'écrire la première ligne.",
      en: "Walking into a large codebase already in use, and understanding the trade before writing the first line.",
    },
    logo: { src: "/img/pro/ciffreo.webp", l: 492, h: 109 },
  },
  {
    id: "auptimum-tp",
    nom: "AUPTIMUM TP",
    lieu: { fr: "en indépendant, missions ponctuelles", en: "independent, one-off assignments" },
    periode: { fr: "janvier 2025 → aujourd'hui", en: "January 2025 → today" },
    debut: 2025,
    fin: 2027,
    poste: {
      fr: "Développeur et technicien informatique",
      en: "Developer and IT technician",
    },
    accroche: {
      fr: "Huit catalogues, une seule base",
      en: "Eight catalogues, one database",
    },
    intro: {
      fr: "Auptimum TP travaille dans les travaux publics. Ses produits venaient de huit catalogues fournisseurs, chacun avec son format et ses habitudes. J'ai construit la base qui les rassemble.",
      en: "Auptimum TP works in civil engineering. Its products came from eight supplier catalogues, each with its own format and habits. I built the database that brings them together.",
    },
    points: [
      {
        titre: { fr: "Aller chercher", en: "Collect" },
        texte: {
          fr: "Des programmes Python qui lisent les fiches des catalogues à ma place, page après page.",
          en: "Python programs that read the catalogue sheets for me, page after page.",
        },
      },
      {
        titre: { fr: "Ranger", en: "Sort" },
        texte: {
          fr: "Une structure commune en MySQL, pour qu'un même produit se décrive pareil d'où qu'il vienne.",
          en: "A shared MySQL structure, so a product is described the same way wherever it comes from.",
        },
      },
      {
        titre: { fr: "Dépanner", en: "Fix" },
        texte: {
          fr: "Et tout ce qui touche à l'informatique d'une petite entreprise, parce qu'il faut bien que quelqu'un le fasse.",
          en: "And everything else a small company needs from IT, because somebody has to do it.",
        },
      },
    ],
    faits: [
      { v: "29 300", n: { fr: "produits, à peu près", en: "products, give or take" } },
      { v: "8", n: { fr: "catalogues fournisseurs", en: "supplier catalogues" } },
    ],
    pile: ["Python", "MySQL", "Docker"],
    appris: {
      fr: "Travailler en direct avec un client, et traduire un besoin flou en quelque chose qui tourne.",
      en: "Working directly with a client, and turning a vague need into something that runs.",
    },
    logo: { src: "/img/pro/auptimum.webp", l: 900, h: 203 },
    site: "auptimumtp.com",
  },
  {
    id: "mcdonalds",
    nom: "McDonald's",
    lieu: { fr: "Gattières", en: "Gattières" },
    periode: { fr: "novembre 2023 → juillet 2026", en: "November 2023 → July 2026" },
    debut: 2023.83,
    fin: 2026.5,
    poste: {
      fr: "Responsable de formation, équipier polyvalent",
      en: "Training lead and all-round crew member",
    },
    accroche: {
      fr: "Presque trois ans de coups de feu",
      en: "Almost three years of rush hours",
    },
    intro: {
      fr: "Un CDI à temps partiel, en parallèle du lycée puis du BUT. Entré comme équipier, j'ai fini par former les nouveaux, en lien avec les managers.",
      en: "A permanent part-time job alongside high school, then university. I started as crew and ended up training newcomers, working with the managers.",
    },
    points: [
      {
        titre: { fr: "Former", en: "Train" },
        texte: {
          fr: "Montrer un geste, le refaire avec la personne, puis la laisser faire. Encadrer sans surveiller.",
          en: "Show a move, do it again together, then let them do it. Guide without hovering.",
        },
      },
      {
        titre: { fr: "Tenir le rythme", en: "Keep the pace" },
        texte: {
          fr: "Cuisine, comptoir, salle : savoir prendre n'importe quel poste quand il manque quelqu'un.",
          en: "Kitchen, counter, dining room: being able to take any station when someone is missing.",
        },
      },
      {
        titre: { fr: "Rester calme", en: "Stay calm" },
        texte: {
          fr: "Après un samedi soir en plein service, une mise en production un peu tendue fait nettement moins peur.",
          en: "After a Saturday night in full swing, a slightly tense deployment is a lot less scary.",
        },
      },
    ],
    faits: [
      { v: "33", n: { fr: "mois, en même temps que les études", en: "months, alongside my studies" } },
      { v: "CDI", n: { fr: "à temps partiel", en: "permanent, part-time" } },
    ],
    pile: [],
    appris: {
      fr: "Expliquer clairement. C'est ce qui me sert le plus aujourd'hui en équipe de développement.",
      en: "Explaining clearly. It is what helps me most today in a development team.",
    },
  },
];

export interface Etape {
  nom: Bi;
  lieu: Bi;
  periode: string;
  detail: Bi;
}

export const FORMATION: Etape[] = [
  {
    nom: { fr: "Cycle ingénieur", en: "Engineering degree" },
    lieu: { fr: "Polytech Nice Sophia, en alternance", en: "Polytech Nice Sophia, work-study" },
    periode: "2027 →",
    detail: {
      fr: "L'objectif. Pour aller vers l'architecture logicielle.",
      en: "The goal. To move towards software architecture.",
    },
  },
  {
    nom: { fr: "BUT Informatique", en: "BUT in Computer Science" },
    lieu: { fr: "IUT Nice Côte d'Azur", en: "IUT Nice Côte d'Azur" },
    periode: "2024 - 2027",
    detail: {
      fr: "3e année en alternance, parcours Réalisation d'applications.",
      en: "Third year, work-study, application development track.",
    },
  },
  {
    nom: { fr: "Bac général, mention Assez bien", en: "French baccalauréat, with honours" },
    lieu: { fr: "spécialités Mathématiques et NSI", en: "Mathematics and Computer Science" },
    periode: "2021 - 2024",
    detail: {
      fr: "Le point de départ.",
      en: "Where it started.",
    },
  },
];
