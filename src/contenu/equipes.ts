// Le travail dans les organisations GitHub.
//
// Les nombres sont des pull requests fusionnees, robots exclus, releves a
// la main le 15 decembre 2026 : certains depots sont prives, donc le build
// ne peut pas les recompter.

import type { Bi } from "./donnees.ts";

export interface Depot {
  nom: string;
  /** Mes pull requests fusionnees, puis le total de l'equipe. */
  moi: number;
  total: number;
}

export interface Equipe {
  id: string;
  nom: string;
  url: string;
  /** La couleur de l'univers du projet. */
  couleur: string;
  avec: string[];
  mission: Bi;
  jeFais: Bi;
  depots: Depot[];
  projet?: string;
}

export const RELEVE: Bi = {
  fr: "Pull requests fusionnées, robots exclus, relevées le 15 décembre 2026.",
  en: "Merged pull requests, bots excluded, counted on 15 December 2026.",
};

export const EQUIPES: Equipe[] = [
  {
    id: "grimoire",
    nom: "Grimoire du Cœur",
    url: "https://github.com/Grimoire-du-Coeur",
    couleur: "#e0314b",
    avec: ["chenetulipe", "tyron2611", "Garloulou", "acepliplp"],
    mission: {
      fr: "Traduire les jeux Persona et Megaten en français, et faire vivre la communauté autour.",
      en: "Translating Persona and Megaten games into French, and keeping the community around them alive.",
    },
    jeFais: {
      fr: "La traduction de l'histoire de Persona 2, l'architecture de Persona Q2, les outils de relecture, l'intégration continue, et les bots avec chenetulipe et acepliplp.",
      en: "The story translation of Persona 2, the architecture of Persona Q2, the proofreading tools, continuous integration, and the bots with chenetulipe and acepliplp.",
    },
    depots: [
      { nom: "Persona 2", moi: 133, total: 477 },
      { nom: "Persona 1", moi: 61, total: 118 },
      { nom: "Persona Q2", moi: 10, total: 40 },
      { nom: "bots", moi: 54, total: 55 },
    ],
    projet: "grimoire",
  },
  {
    id: "viscocrowd",
    nom: "ViscoCrowd",
    url: "https://github.com/ViscoCrowd",
    couleur: "#35c9d6",
    avec: ["lennymgrd", "shalee-pnt"],
    mission: {
      fr: "Simuler l'évacuation d'une piscine, équation par équation.",
      en: "Simulating a pool evacuation, equation by equation.",
    },
    jeFais: {
      fr: "Le modèle de déplacement, l'intégration continue, les tests et une bonne part des relectures.",
      en: "The movement model, continuous integration, the tests and a good share of the reviews.",
    },
    depots: [{ nom: "simulation", moi: 87, total: 191 }],
    projet: "viscocrowd",
  },
  {
    id: "scubatana",
    nom: "Scubatana",
    url: "https://github.com/Scubatana",
    couleur: "#f0855a",
    avec: ["Picsou06", "shalee-pnt", "Tiretinium"],
    mission: {
      fr: "Scubanion : un compagnon qui grandit quand tu marches, et des bornes en ville.",
      en: "Scubanion: a companion that grows when you walk, and kiosks around town.",
    },
    jeFais: {
      fr: "La borne de bout en bout, l'animation du compagnon, les amis, la carte et la supervision.",
      en: "The kiosk end to end, the companion's animation, friends, the map and monitoring.",
    },
    depots: [{ nom: "scubanion", moi: 44, total: 92 }],
    projet: "scubanion",
  },
  {
    id: "shazanny",
    nom: "Shazanny",
    url: "https://github.com/Shazanny",
    couleur: "#4f8ff7",
    avec: ["shalee-pnt", "lennymgrd"],
    mission: {
      fr: "T'écoutes ça ?, le blind test entre amis. Le nom mélange les nôtres : Shaleena, Hamza et Lenny.",
      en: "T'écoutes ça?, the music quiz between friends. The name blends ours: Shaleena, Hamza and Lenny.",
    },
    jeFais: {
      fr: "Deux des trois modes de jeu, les titres de fin de partie, les statistiques, les tests.",
      en: "Two of the three game modes, the end-of-game titles, the statistics, the tests.",
    },
    depots: [{ nom: "tecoutes-ca", moi: 21, total: 59 }],
    projet: "tecoutes-ca",
  },
  {
    id: "eniv",
    nom: "ENIV",
    url: "https://github.com/ENIV-ENT",
    couleur: "#4a90e2",
    avec: ["Kevin-OVI", "Picsou06", "Tiretinium"],
    mission: {
      fr: "Le cahier de textes partagé de la classe, porté par Kevin-OVI.",
      en: "The shared class homework diary, led by Kevin-OVI.",
    },
    jeFais: {
      fr: "Les commentaires en direct, les notifications, l'agenda et la sécurité.",
      en: "Live comments, notifications, the calendar and security.",
    },
    depots: [{ nom: "ENIV", moi: 7, total: 35 }],
    projet: "eniv",
  },
];

export const MES_PR = EQUIPES.flatMap((e) => e.depots)
  .reduce((a, d) => a + d.moi, 0);
