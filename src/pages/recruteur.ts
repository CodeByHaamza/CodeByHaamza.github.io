// En 30 secondes : la page pour qui n'a pas le temps.
//
// Meme regle que le parcours : rien ici qui ne soit deja sur mon CV. Une
// feuille de papier, une reponse par ligne, et le titre qui decompte.

import { CV, LIENS, MAIL, type Bi, type Langue } from "../contenu/donnees";
import { trouver } from "../contenu/projets";
import { bloc, calme, chaque, dire, el, image, lien } from "../ui";

const LIGNES: { q: Bi; fort: Bi; suite?: Bi }[] = [
  {
    q: { fr: "Je suis", en: "I am" },
    fort: { fr: "Développeur full-stack TypeScript", en: "A full-stack TypeScript developer" },
    suite: {
      fr: "3e année de BUT Informatique à Nice, en alternance chez Ciffréo Bona.",
      en: "Third year of a CS degree in Nice, work-study at Ciffréo Bona.",
    },
  },
  {
    q: { fr: "Je travaille avec", en: "I work with" },
    fort: { fr: "React, Next.js, NestJS, PostgreSQL", en: "React, Next.js, NestJS, PostgreSQL" },
    suite: {
      fr: "Et aussi Python, Docker, GitLab CI et GitHub Actions.",
      en: "Also Python, Docker, GitLab CI and GitHub Actions.",
    },
  },
  {
    q: { fr: "Je vise", en: "I am aiming for" },
    fort: { fr: "Le cycle ingénieur de Polytech Nice Sophia", en: "The engineering degree at Polytech Nice Sophia" },
    suite: {
      fr: "En alternance, à partir de 2027, pour aller vers l'architecture logicielle.",
      en: "Work-study, from 2027, to move towards software architecture.",
    },
  },
  {
    q: { fr: "J'habite", en: "I live in" },
    fort: { fr: "Les Alpes-Maritimes", en: "The French Riviera" },
  },
  {
    q: { fr: "Je parle", en: "I speak" },
    fort: { fr: "Français, anglais (B2), espagnol", en: "French, English (B2), Spanish" },
  },
];

const PREUVES: { v: string; n: Bi }[] = [
  { v: "20/20", n: { fr: "la note de mon stage chez Ciffréo Bona", en: "the grade of my internship at Ciffréo Bona" } },
  { v: "160", n: { fr: "agences derrière la boutique en ligne sur laquelle je travaille", en: "branches behind the online shop I work on" } },
  { v: "33", n: { fr: "mois en CDI à temps partiel, pendant mes études", en: "months in a permanent part-time job while studying" } },
];

const A_OUVRIR: { id: string; pourquoi: Bi }[] = [
  {
    id: "personadle",
    pourquoi: {
      fr: "En ligne, avec des comptes, un classement et 2 065 tests.",
      en: "Live, with accounts, a leaderboard and 2,065 tests.",
    },
  },
  {
    id: "viscocrowd",
    pourquoi: {
      fr: "À trois, dont je suis le principal contributeur. 1 280 tests.",
      en: "A team of three, I am the main contributor. 1,280 tests.",
    },
  },
  {
    id: "maison",
    pourquoi: {
      fr: "Mon serveur : 22 conteneurs surveillés par un bot. 2 450 tests.",
      en: "My server: 22 containers watched by a bot. 2,450 tests.",
    },
  },
];

/** Le titre decompte pour de vrai. Le lecteur d'ecran, lui, lit le titre. */
function titre(l: Langue): HTMLElement {
  const n = el("span", "presse-chrono", "30");
  const vu = bloc("span", "", dire(l, "En ", "In "), n, dire(l, " secondes", " seconds"));
  vu.setAttribute("aria-hidden", "true");
  const h = bloc("h1", "presse-titre",
    el("span", "cache", dire(l, "En 30 secondes", "In 30 seconds")), vu);
  if (calme()) return h;
  let reste = 30;
  chaque(1000, () => {
    if (reste < 0) return;
    reste--;
    if (reste >= 0) n.textContent = String(reste);
    else vu.textContent = dire(l, "Voilà, c'est moi", "And that is me");
  });
  return h;
}

export function pageRecruteur(l: Langue): HTMLElement {
  const fiche = el("dl", "presse-fiche");
  for (const x of LIGNES) {
    fiche.append(bloc("div", "", el("dt", undefined, x.q[l]),
      bloc("dd", "", el("strong", undefined, x.fort[l]),
        x.suite ? el("span", undefined, x.suite[l]) : null)));
  }

  const preuves = el("dl", "presse-preuves");
  for (const p of PREUVES) {
    preuves.append(bloc("div", "", el("dt", undefined, p.n[l]), el("dd", undefined, p.v)));
  }

  const projets = el("div", "presse-projets");
  for (const x of A_OUVRIR) {
    const p = trouver(x.id);
    if (!p) continue;
    const a = lien(`/projets/${p.id}`, "", "presse-projet");
    const i = image(p.couverture, "", 640, 400);
    i.loading = "eager";
    a.append(i, bloc("span", "", el("strong", undefined, p.nom), el("span", undefined, x.pourquoi[l])));
    projets.append(a);
  }

  const pdf = (n: Langue, texte: string) => {
    const a = lien(CV[n], texte, "btn");
    a.target = "_blank";
    return a;
  };
  const linkedin = LIENS.find((x) => x.nom === "LinkedIn");
  const face = image("/img/moi/studio-2.webp", "Hamza Karrouchi", 864, 1152, "presse-face");
  face.loading = "eager";

  return bloc("section", "presse",
    bloc("div", "presse-tete", titre(l), face),
    bloc("div", "presse-corps", fiche,
      bloc("div", "presse-cote", preuves,
        bloc("div", "actions",
          lien(`mailto:${MAIL}`, dire(l, "M'écrire", "Write to me"), "btn btn-plein"),
          pdf("fr", dire(l, "CV en français", "CV in French")),
          pdf("en", dire(l, "CV en anglais", "CV in English")),
          linkedin ? lien(linkedin.url, "LinkedIn", "btn") : null),
        el("p", "presse-mail", MAIL))),
    el("h2", "presse-sous", dire(l, "Trois projets à ouvrir en premier", "Three projects to open first")),
    projets);
}
