// L'accueil : l'etagere d'abord, puis quelques projets qui bougent pour de
// vrai, le parcours, les equipes et les chiffres.

import { EQUIPES, MES_PR } from "../contenu/equipes";
import { CV, MAIL, type Langue, type Projet } from "../contenu/donnees";
import { ENTREPRISES } from "../contenu/parcours";
import { TOMES, trouver } from "../contenu/projets";
import stats from "../../data/github.json";
import { defile } from "../univers/maison";
import { sequence } from "../univers/jojo";
import { atelier } from "../univers/myconfig";
import { compagnon } from "../univers/scubanion";
import { simulation } from "../univers/viscocrowd";
import { bloc, compteur, dire, el, image, lien, logo, reveler } from "../ui";
import { piece } from "./piece";

/* ------------------------------------------------------ l'etagere */

/** Chaque projet est un tome : une tranche, et une couverture qui sort. */
export function etagere(l: Langue): HTMLElement {
  const rang = el("div", "etagere");
  const ouvrir = (t: HTMLElement) => {
    for (const x of rang.children) x.classList.toggle("ouvert", x === t);
  };
  TOMES.forEach((p, i) => {
    const t = lien(`/projets/${p.id}`, "", "tome");
    t.dataset.tome = p.id;
    t.style.setProperty("--i", String(i));
    const couv = image(p.couverture, "", 640, 400, "tome-image");
    couv.loading = "eager";
    t.append(
      bloc("span", "tome-dos",
        el("span", "tome-num", String(i + 1)),
        el("span", "tome-nom", p.nom)),
      bloc("span", "tome-face",
        couv,
        bloc("span", "tome-texte",
          el("span", "tome-accroche", p.accroche[l]),
          el("span", "tome-ouvrir", dire(l, "Ouvrir", "Open")))));
    t.addEventListener("pointerenter", (ev) => { if (ev.pointerType === "mouse") ouvrir(t); });
    t.addEventListener("focus", () => ouvrir(t));
    if (i === 0) t.classList.add("ouvert");
    rang.append(t);
  });
  return rang;
}

/* ---------------------------------------------------- les vitrines */

function vitrine(
  l: Langue, id: string, titre: string, texte: string, contenu: HTMLElement,
): HTMLElement {
  const p = trouver(id) as Projet;
  const s = bloc("section", "vitrine",
    bloc("div", "vitrine-texte",
      el("p", "vitrine-nom", p.nom),
      el("h2", undefined, titre),
      el("p", "vitrine-detail", texte),
      lien(`/projets/${id}`, dire(l, "Entrer dans le projet", "Enter the project"), "btn")),
    bloc("div", "vitrine-piece", contenu));
  s.dataset.univers = id;
  return s;
}

/* -------------------------------------------------------- sections */

function parcours(l: Langue): HTMLElement {
  const liste = el("div", "pro-rang");
  ENTREPRISES.forEach((e, i) => {
    const a = lien(`/parcours/${e.id}`, "", "pro-carte");
    a.dataset.univers = e.id;
    a.append(
      bloc("span", "pro-enseigne", e.logo
        ? image(e.logo.src, e.nom, e.logo.l, e.logo.h)
        : el("span", "pro-nom", e.nom)),
      el("span", "pro-accroche", e.accroche[l]),
      el("span", "pro-poste", e.poste[l]),
      el("span", "pro-periode", e.periode[l]));
    liste.append(reveler(a, i));
  });
  return bloc("section", "section",
    bloc("div", "entete-section",
      el("h2", undefined, dire(l, "Au travail", "At work")),
      lien("/parcours", dire(l, "Tout le parcours", "Full experience"), "lien-suite")),
    liste);
}

export function barresEquipe(l: Langue): HTMLElement {
  const g = el("div", "equipes-barres");
  for (const e of EQUIPES) {
    const moi = e.depots.reduce((a, d) => a + d.moi, 0);
    const total = e.depots.reduce((a, d) => a + d.total, 0);
    const b = bloc("div", "equipe-barre",
      el("span", "equipe-nom", e.nom),
      bloc("span", "equipe-piste", el("span", "equipe-part")),
      bloc("span", "equipe-compte", el("strong", undefined, String(moi)), ` / ${total}`));
    b.style.setProperty("--part", `${(moi / total) * 100}%`);
    b.style.setProperty("--c", e.couleur);
    b.title = dire(l,
      `${moi} pull requests fusionnées sur ${total}`,
      `${moi} merged pull requests out of ${total}`);
    g.append(b);
  }
  return g;
}

function equipes(l: Langue): HTMLElement {
  const n = el("strong", "grand-nombre");
  compteur(n, MES_PR, l);
  return bloc("section", "section duo",
    bloc("div", "duo-texte",
      el("h2", undefined, dire(l, "Je ne code pas seul", "I do not code alone")),
      bloc("p", "grand-fait", n, " ", dire(l,
        "de mes contributions fusionnées dans cinq équipes.",
        "of my contributions merged across five teams.")),
      el("p", "doux", dire(l,
        "Traduire un jeu, simuler une foule, construire une borne : ça se fait à plusieurs, avec des relectures et des désaccords.",
        "Translating a game, simulating a crowd, building a kiosk: that takes several people, with reviews and disagreements.")),
      lien("/equipes", dire(l, "Qui fait quoi", "Who does what"), "btn")),
    reveler(barresEquipe(l)));
}

function chiffres(l: Langue): HTMLElement {
  const g = el("dl", "chiffres");
  const data: [number, string][] = [
    [stats.commits, dire(l, "commits sur un an", "commits this year")],
    [stats.etoiles, dire(l, "étoiles sur mes dépôts", "stars on my repositories")],
    [stats.etoilesEquipes, dire(l, "étoiles sur ceux de l'équipe Grimoire", "stars on the Grimoire team's")],
    [stats.depots, dire(l, "dépôts publics", "public repositories")],
  ];
  for (const [v, k] of data) {
    const dd = el("dd");
    compteur(dd, v, l);
    g.append(bloc("div", "", el("dt", undefined, k), dd));
  }
  const langages = el("ul", "langages");
  const max = Math.max(...stats.langages.map((x) => x.part), 1);
  for (const x of stats.langages) {
    const li = bloc("li", "",
      bloc("span", "langage-nom", logo(x.nom), x.nom === "autres" ? dire(l, "autres", "others") : x.nom),
      el("span", "langage-piste"),
      el("span", "langage-part", `${x.part.toLocaleString(l === "fr" ? "fr-FR" : "en-US", { maximumFractionDigits: 1 })} %`));
    li.style.setProperty("--part", `${(x.part / max) * 100}%`);
    langages.append(li);
  }
  return bloc("section", "section",
    el("h2", undefined, dire(l, "Sur GitHub", "On GitHub")),
    g, reveler(langages),
    el("p", "note", dire(l,
      `Relevé automatique du ${new Date(stats.releve).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}. Les langages ne comptent que le code public.`,
      `Measured automatically on ${new Date(stats.releve).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}. Languages only count public code.`)));
}

export function appel(l: Langue): HTMLElement {
  return bloc("section", "appel",
    bloc("div", "appel-inner",
      el("h2", undefined, dire(l, "On se parle ?", "Shall we talk?")),
      el("p", undefined, dire(l,
        "Un projet, une idée, une question sur un bout de code : écris-moi.",
        "A project, an idea, a question about some code: write to me.")),
      bloc("div", "actions",
        lien(`mailto:${MAIL}`, dire(l, "M'écrire", "Write to me"), "btn btn-plein"),
        lien("/contact", dire(l, "Les autres liens", "Other links"), "btn"))));
}

/* -------------------------------------------------------- la page */

export function pageAccueil(l: Langue): HTMLElement {
  const f = el("div", "accueil");

  const cv = lien(CV[l], dire(l, "Mon CV", "My CV"), "btn");
  cv.target = "_blank";
  const actions = bloc("div", "actions",
    lien("/projets", dire(l, "Voir les projets", "See the projects"), "btn btn-plein"),
    lien("/recruteur", dire(l, "Recruteur pressé ?", "Hiring, in a hurry?"), "btn"),
    cv);

  f.append(
    bloc("section", "hero",
      bloc("h1", "hero-nom", el("span", undefined, "Hamza"), " ", el("span", undefined, "Karrouchi")),
      bloc("div", "hero-bas",
        piece(l),
        bloc("div", "hero-texte",
          el("p", "hero-phrase", dire(l,
            "Développeur full-stack en alternance, à Nice. Je construis des jeux, des traductions et des outils, et je les garde en vie.",
            "Work-study full-stack developer, in Nice. I build games, translations and tools, and I keep them alive.")),
          actions))),
    bloc("section", "rayon",
      el("h2", "cache", dire(l, "Les douze projets", "The twelve projects")),
      etagere(l)),
    vitrine(l, "my-config",
      dire(l, "Mon PC se démonte", "My PC comes apart"),
      dire(l, "Chaque pièce est modélisée, à l'échelle. Prends-en une et tire dessus pour voir ce qu'il y a dedans.", "Every part is modelled, to scale. Grab one and pull to see what is inside."),
      atelier(l, true)),
    vitrine(l, "maison",
      dire(l, "Mon serveur a 45 voix", "My server has 45 voices"),
      dire(l, "Chaque tâche de la maison a son personnage, et tous m'écrivent sur Discord.", "Every chore at home has its character, and they all write to me on Discord."),
      defile(l)),
    vitrine(l, "viscocrowd",
      dire(l, "Cent personnes, une porte", "A hundred people, one door"),
      dire(l, "Une piscine qu'on évacue, calculée personne par personne. Ce n'est pas une vidéo : c'est le résultat du calcul, rejoué dans ton navigateur.", "A pool being evacuated, computed person by person. This is not a video: it is the result of the run, replayed in your browser."),
      simulation(l, true)),
    vitrine(l, "scubanion",
      dire(l, "Un compagnon à habiller", "A companion to dress up"),
      dire(l, "Dans l'appli, les accessoires se gagnent en sortant de chez soi. Ici, c'est cadeau.", "In the app, you earn accessories by leaving the house. Here, they are free."),
      compagnon(l, true)),
    vitrine(l, "jojo-arena",
      dire(l, "Le temps s'arrête", "Time stops"),
      dire(l, "Un jeu de combat où chaque pixel est dessiné par le code.", "A fighting game where every pixel is drawn by code."),
      sequence("time_stop", dire(l, "Séquence du jeu : l'arrêt du temps", "Game clip: the time stop"))),
    parcours(l), equipes(l), chiffres(l), appel(l));
  return f;
}
