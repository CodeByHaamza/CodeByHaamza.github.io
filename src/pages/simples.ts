// Projets, equipes, moi, contact.

import {
  A_PROPOS, CV, GOUTS, LANGUES, LIENS, MATERIEL, PILE,
  type Bi, type Contexte, type Langue, type Projet,
} from "../contenu/donnees";
import { EQUIPES, RELEVE } from "../contenu/equipes";
import { PROJETS, trouver } from "../contenu/projets";
import { bloc, bouton, dire, el, image, lien, logo, puces, reveler } from "../ui";
import { CONTEXTES } from "./projet";

/* ------------------------------------------------------ projets */

function carte(p: Projet, l: Langue): HTMLElement {
  const a = lien(`/projets/${p.id}`, "", "carte");
  a.dataset.univers = p.id;
  const technos = el("span", "carte-technos");
  technos.setAttribute("aria-hidden", "true");
  // Cinq au plus, et jamais deux fois la meme image.
  const vus = new Set<string | undefined>();
  for (const t of p.pile) {
    const v = logo(t);
    const src = v?.querySelector("img")?.src;
    if (!v || vus.has(src) || vus.size === 5) continue;
    vus.add(src);
    v.title = t;
    technos.append(v);
  }
  a.append(
    bloc("span", "carte-image", image(p.couverture, "", 640, 400)),
    bloc("span", "carte-corps",
      el("strong", "carte-nom", p.nom),
      el("span", "carte-resume", p.resume[l]),
      bloc("span", "carte-pied",
        el("span", "carte-meta", `${CONTEXTES[p.contexte][l]}, ${p.annee}`), technos)));
  return a;
}

export function pageProjets(l: Langue): HTMLElement {
  const filtres: { cle: Contexte | "tous"; nom: Bi }[] = [
    { cle: "tous", nom: { fr: "Tous", en: "All" } },
    { cle: "perso", nom: { fr: "Personnels", en: "Personal" } },
    { cle: "equipe", nom: { fr: "En équipe", en: "With a team" } },
    { cle: "universite", nom: { fr: "À l'université", en: "At university" } },
  ];
  const grille = el("div", "grille");
  const compte = el("p", "note");
  compte.setAttribute("role", "status");
  const barre = el("div", "filtres");
  barre.setAttribute("role", "group");
  barre.setAttribute("aria-label", dire(l, "Filtrer les projets", "Filter projects"));

  function filtrer(cle: Contexte | "tous"): void {
    const liste = PROJETS.filter((p) => cle === "tous" || p.contexte === cle);
    grille.replaceChildren(...liste.map((p) => carte(p, l)));
    compte.textContent = dire(l, `${liste.length} projets`, `${liste.length} projects`);
    [...barre.children].forEach((b, i) =>
      b.setAttribute("aria-pressed", String(filtres[i].cle === cle)));
  }
  for (const f of filtres) barre.append(bouton(f.nom[l], "filtre", () => filtrer(f.cle)));
  filtrer("tous");

  return bloc("section", "section page-simple",
    el("h1", "titre-page", dire(l, "Projets", "Projects")),
    el("p", "intro", dire(l,
      "Chacun a son univers, et un morceau à essayer dans la page. Derrière, la même honnêteté : le problème, ce qui a été fait, et ce qui a coûté cher.",
      "Each has its own world, and a piece of it to try on the page. Behind that, the same honesty: the problem, what was done, and what it cost.")),
    bloc("div", "filtres-barre", barre, compte), grille);
}

/* ------------------------------------------------------ equipes */

export function pageEquipes(l: Langue): HTMLElement {
  const f = el("div");
  f.append(bloc("section", "section page-simple",
    el("h1", "titre-page", dire(l, "En équipe", "Teams")),
    el("p", "intro", dire(l,
      "Une bonne partie de mon code n'est pas chez moi. Elle est dans ces cinq organisations, relue par d'autres et mêlée à la leur.",
      "A good part of my code does not live on my profile. It lives in these five organisations, reviewed by others and mixed with theirs."))));

  for (const e of EQUIPES) {
    const depots = el("ul", "depots");
    for (const d of e.depots) {
      const li = bloc("li", "",
        el("span", "depot-nom", d.nom),
        el("span", "depot-piste"),
        bloc("span", "depot-compte", el("strong", undefined, String(d.moi)), ` / ${d.total}`));
      li.style.setProperty("--part", `${(d.moi / d.total) * 100}%`);
      depots.append(li);
    }
    const gens = el("ul", "u-gens");
    for (const g of e.avec) gens.append(bloc("li", "", lien(`https://github.com/${g}`, g)));
    const s = reveler(bloc("section", "equipe",
      bloc("div", "equipe-tete",
        el("h2", undefined, e.nom),
        el("p", "equipe-mission", e.mission[l]),
        bloc("div", "actions",
          e.projet && trouver(e.projet)
            ? lien(`/projets/${e.projet}`, dire(l, "Voir le projet", "See the project"), "btn") : null,
          lien(e.url, dire(l, "L'organisation", "The organisation"), "btn"))),
      bloc("div", "equipe-detail",
        el("h3", undefined, dire(l, "Ce que j'y fais", "What I do there")),
        el("p", undefined, e.jeFais[l]),
        depots,
        el("h3", undefined, dire(l, "Avec", "With")), gens)));
    s.style.setProperty("--c", e.couleur);
    f.append(s);
  }
  f.append(el("p", "note", RELEVE[l]));
  return f;
}

/* ---------------------------------------------------------- moi */

const PHOTOS: { id: string; l: number; h: number; alt: Bi }[] = [
  { id: "dune", l: 1000, h: 1250, alt: { fr: "Debout sur une dune orange", en: "Standing on an orange dune" } },
  { id: "voiture", l: 747, h: 996, alt: { fr: "Dans une voiture la nuit, derrière une vitre mouillée", en: "In a car at night, behind a wet window" } },
  { id: "cabine", l: 1000, h: 1333, alt: { fr: "Au téléphone dans une cabine, la nuit", en: "On the phone in a booth, at night" } },
  { id: "studio-1", l: 864, h: 1152, alt: { fr: "Portrait sur fond rouge, manteau noir", en: "Portrait on a red background, black coat" } },
  { id: "jardin", l: 1000, h: 1333, alt: { fr: "De dos, devant les jardins d'un palais", en: "From behind, facing a palace garden" } },
];

export function pageMoi(l: Langue): HTMLElement {
  const texte = el("div", "moi-texte");
  for (const para of A_PROPOS[l].join("\n").split("\n\n")) {
    texte.append(el("p", undefined, para.replace(/\n/g, " ")));
  }
  const cv = lien(CV[l], dire(l, "Mon CV en PDF", "My CV as a PDF"), "btn");
  cv.target = "_blank";
  texte.append(bloc("div", "actions",
    lien("/contact", dire(l, "Me contacter", "Contact me"), "btn btn-plein"),
    lien("/parcours", dire(l, "Mon parcours", "My experience"), "btn"),
    cv));
  const face = image("/img/moi/studio-2.webp", dire(l, "Hamza Karrouchi, portrait", "Hamza Karrouchi, portrait"), 864, 1152, "moi-face");
  face.loading = "eager";

  const photos = el("div", "moi-photos");
  PHOTOS.forEach((p, i) => photos.append(reveler(image(`/img/moi/${p.id}.webp`, p.alt[l], p.l, p.h), i)));

  const gouts = el("dl", "lignes");
  for (const g of GOUTS[l]) {
    const i = g.indexOf("  ");
    gouts.append(bloc("div", "", el("dt", undefined, g.slice(0, i).trim()), el("dd", undefined, g.slice(i).trim())));
  }
  const lignes = (xs: [string, string][]) => {
    const dl = el("dl", "lignes");
    for (const [a, b] of xs) dl.append(bloc("div", "", el("dt", undefined, a), el("dd", undefined, b)));
    return dl;
  };
  const pile = el("div", "moi-pile");
  for (const c of PILE) pile.append(bloc("div", "", el("h3", undefined, c.cat[l]), puces(c.items, "autocollants")));

  return bloc("div", "moi",
    bloc("section", "moi-tete", face,
      bloc("div", "moi-intro", el("h1", "titre-page", dire(l, "Salut", "Hi")), texte)),
    bloc("section", "section", photos,
      bloc("p", "note", dire(l, "Le reste est sur ", "More on "),
        lien("https://www.instagram.com/hamza_06510/", "Instagram", "lien-texte"), ".")),
    bloc("section", "section",
      el("h2", undefined, dire(l, "Avec quoi je travaille", "What I work with")), pile),
    bloc("section", "section duo",
      bloc("div", "", el("h2", undefined, dire(l, "Loin du code", "Away from the code")), gouts),
      bloc("figure", "moi-tusk",
        image("/img/tusk.gif", "Tusk, Steel Ball Run", 220, 220),
        el("figcaption", undefined, dire(l,
          "Tusk Act 4. Steel Ball Run est la meilleure partie, pas de débat.",
          "Tusk Act 4. Steel Ball Run is the best part, no debate.")))),
    bloc("section", "section duo",
      bloc("div", "", el("h2", undefined, dire(l, "Sur mon bureau", "On my desk")),
        lignes(MATERIEL.map((m) => [m.nom[l], m.v[l]]))),
      bloc("div", "", el("h2", undefined, dire(l, "Je parle", "I speak")),
        lignes(LANGUES.map((x) => [x.nom[l], x.niveau[l]])))));
}

/* ------------------------------------------------------ contact */

export function pageContact(l: Langue): HTMLElement {
  const liste = el("div", "contacts");
  LIENS.forEach((x, i) => {
    const a = lien(x.url, "", "contact");
    a.append(el("strong", undefined, x.nom), el("span", undefined, x.affiche));
    liste.append(reveler(a, i));
  });
  return bloc("section", "section page-simple",
    el("h1", "titre-page", dire(l, "Contact", "Contact")),
    el("p", "intro", dire(l,
      "Le plus simple reste le mail. Pour parler Persona, JoJo ou serveurs, Discord marche aussi.",
      "Email is the simplest. To talk Persona, JoJo or servers, Discord works too.")),
    liste,
    bloc("p", "note contact-presse", dire(l, "Tu recrutes ? Tout tient ", "Hiring? It all fits "),
      lien("/recruteur", dire(l, "en 30 secondes", "in 30 seconds"), "lien-texte"), "."));
}
