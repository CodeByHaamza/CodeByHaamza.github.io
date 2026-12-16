// En 30 secondes : la page pour qui n'a pas le temps.
//
// Meme regle que le parcours : rien ici qui ne soit deja sur mon CV. Une
// feuille de papier, une reponse par ligne, et un chronometre pose sur le
// titre : ma photo au milieu, l'anneau qui se vide pendant que ca decompte.

import { CV, LIENS, MAIL, type Bi, type Langue } from "../contenu/donnees";
import { trouver } from "../contenu/projets";
import { arrivee, bloc, calme, chaque, dire, el, enReprise, image, lien, logo, puces } from "../ui";

interface Ligne {
  q: Bi;
  fort?: Bi;
  /** Un logo colle a la fin de `fort`. */
  techno?: string;
  suite?: Bi;
  /** A la place de `fort` et `suite` : des technos, les principales d'abord. */
  pile?: [string[], string[]];
}

const LIGNES: Ligne[] = [
  {
    q: { fr: "Je suis", en: "I am" },
    fort: { fr: "Développeur full-stack TypeScript", en: "A full-stack developer, TypeScript" },
    techno: "TypeScript",
    suite: {
      fr: "3e année de BUT Informatique à Nice, en alternance chez Ciffréo Bona.",
      en: "Third year of a CS degree in Nice, work-study at Ciffréo Bona.",
    },
  },
  {
    q: { fr: "Je travaille avec", en: "I work with" },
    pile: [["React", "Next.js", "NestJS", "PostgreSQL"], ["Python", "Docker", "GitLab CI", "GitHub Actions"]],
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

const DUREE = 30;
let reste = DUREE;

/** Le titre et le chronometre, qui decomptent ensemble. Le lecteur d'ecran,
 * lui, lit simplement le titre. */
function tete(l: Langue): HTMLElement {
  // Changer de langue n'est pas une arrivee : le decompte continue.
  if (!enReprise()) reste = DUREE;

  const n = el("span", "presse-chrono");
  const mots = [dire(l, "En", "In"), n, dire(l, "secondes", "seconds")]
    .map((m) => bloc("span", "presse-mot", bloc("span", "", m)));
  const vu = bloc("span", "presse-mots", mots[0], " ", mots[1], " ", mots[2]);
  vu.setAttribute("aria-hidden", "true");
  const titre = bloc("h1", "presse-titre",
    el("span", "cache", dire(l, "En 30 secondes", "In 30 seconds")), vu);

  const face = image("/img/moi/studio-2.webp", "Hamza Karrouchi", 864, 1152);
  face.loading = "eager";
  const montre = bloc("div", "montre",
    el("span", "montre-bouton"), el("span", "montre-anneau"),
    bloc("span", "montre-photo", face), el("span", "montre-aiguille"));

  const poser = () => {
    montre.style.setProperty("--reste", String(Math.max(reste, 0) / DUREE));
    if (reste > 0) n.textContent = String(reste);
    else {
      vu.textContent = dire(l, "Voilà, c'est moi", "And that is me");
      montre.classList.add("sonne");
    }
  };
  poser();
  if (arrivee()) remonter(n);
  if (!calme()) {
    // Le temps d'entrer en scene ne compte pas dans les trente secondes.
    let avance = arrivee() ? 1 : 0;
    chaque(1000, () => {
      if (avance > 0) avance -= 1;
      else if (reste > 0) { reste -= 1; poser(); }
    });
  }
  return bloc("div", "presse-tete", titre, montre);
}

/** A l'arrivee, le compteur se remonte de 0 a 30 avec l'anneau. */
function remonter(n: HTMLElement): void {
  const debut = performance.now() + 620;
  const pas = (t: number) => {
    const p = Math.min(Math.max((t - debut) / 520, 0), 1);
    n.textContent = String(Math.round(DUREE * p));
    if (p < 1) requestAnimationFrame(pas);
  };
  requestAnimationFrame(pas);
}

function reponse(x: Ligne, l: Langue): HTMLElement {
  if (x.pile) return bloc("dd", "", puces(x.pile[0], "presse-pile"), puces(x.pile[1], "presse-pile-2"));
  return bloc("dd", "",
    bloc("strong", "", x.fort?.[l], x.techno ? " " : null, x.techno ? logo(x.techno) : null),
    x.suite ? el("span", undefined, x.suite[l]) : null);
}

export function pageRecruteur(l: Langue): HTMLElement {
  const fiche = el("dl", "presse-fiche");
  for (const x of LIGNES) fiche.append(bloc("div", "", el("dt", undefined, x.q[l]), reponse(x, l)));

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

  const page = bloc("section", "presse",
    tete(l),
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
  if (arrivee()) {
    page.classList.add("arrive");
    page.querySelectorAll<HTMLElement>(".presse-fiche > div, .presse-preuves > div, .presse .actions, .presse-mail, .presse-sous, .presse-projet")
      .forEach((x, i) => x.style.setProperty("--rang", String(i)));
  }
  return page;
}
