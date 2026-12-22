// La liste des adresses du site, avec le titre, la description et l'image
// de chacune.
//
// Une seule source pour deux usages : le routeur (titre de l'onglet) et
// outils/routes.mjs, qui ecrit un vrai fichier HTML par adresse pour que
// Discord, LinkedIn et les moteurs de recherche aient un bon apercu.

import type { Bi } from "./donnees.ts";
import { ENTREPRISES } from "./parcours.ts";
import { PROJETS } from "./projets.ts";

export interface Route {
  chemin: string;
  titre: Bi;
  description: Bi;
  /** Nom du fichier dans /apercus, sans extension. */
  apercu: string;
}

export const ROUTES: Route[] = [
  {
    chemin: "/",
    titre: { fr: "Hamza Karrouchi, développeur full-stack", en: "Hamza Karrouchi, full-stack developer" },
    description: {
      fr: "Développeur full-stack en alternance à Nice. Un jeu quotidien, des traductions de jeux Persona, un serveur qui parle, une foule simulée : vingt et un projets, chacun son univers.",
      en: "Work-study full-stack developer in Nice. A daily game, Persona fan translations, a talking server, a simulated crowd: twenty-one projects, each its own world.",
    },
    apercu: "accueil",
  },
  {
    chemin: "/projets",
    titre: { fr: "Projets", en: "Projects" },
    description: {
      fr: "Tous mes projets, personnels, en équipe et à l'université.",
      en: "All my projects: personal, with teams and at university.",
    },
    apercu: "accueil",
  },
  {
    chemin: "/parcours",
    titre: { fr: "Parcours", en: "Experience" },
    description: {
      fr: "Ciffréo Bona, Auptimum TP, McDonald's, et le BUT Informatique de Nice.",
      en: "Ciffréo Bona, Auptimum TP, McDonald's, and a CS degree in Nice.",
    },
    apercu: "accueil",
  },
  {
    chemin: "/equipes",
    titre: { fr: "En équipe", en: "Teams" },
    description: {
      fr: "Ce que je fais dans les organisations GitHub où je travaille avec d'autres.",
      en: "What I do in the GitHub organisations where I work with others.",
    },
    apercu: "accueil",
  },
  {
    chemin: "/moi",
    titre: { fr: "Moi", en: "Me" },
    description: {
      fr: "Qui je suis, avec quoi je travaille, et ce que je lis le soir.",
      en: "Who I am, what I work with, and what I read at night.",
    },
    apercu: "accueil",
  },
  {
    chemin: "/contact",
    titre: { fr: "Contact", en: "Contact" },
    description: { fr: "Où m'écrire.", en: "Where to write to me." },
    apercu: "accueil",
  },
  {
    chemin: "/recruteur",
    titre: { fr: "En 30 secondes", en: "In 30 seconds" },
    description: {
      fr: "L'essentiel pour un recruteur pressé : ce que je fais, avec quoi, ce que je vise, et trois projets à ouvrir.",
      en: "The essentials for a recruiter in a hurry: what I do, what I use, what I am aiming for, and three projects to open.",
    },
    apercu: "recruteur",
  },
  ...PROJETS.map((p): Route => ({
    chemin: `/projets/${p.id}`,
    titre: { fr: p.nom, en: p.nom },
    description: p.resume,
    apercu: p.id,
  })),
  ...ENTREPRISES.map((e): Route => ({
    chemin: `/parcours/${e.id}`,
    titre: { fr: e.nom, en: e.nom },
    description: e.accroche,
    apercu: "accueil",
  })),
];

/** Les anciennes adresses, encore en circulation. */
export const REDIRECTIONS: Record<string, string> = {
  "/a-propos": "/moi",
};

export function routePour(chemin: string): Route | undefined {
  return ROUTES.find((r) => r.chemin === chemin);
}
