// Projets, equipes, contact.

import { LIENS, type Bi, type Contexte, type Langue, type Projet } from "../contenu/donnees";
import { EQUIPES, RELEVE } from "../contenu/equipes";
import { PROJETS, trouver } from "../contenu/projets";
import { bloc, bouton, dire, el, image, lien, logo, reveler } from "../ui";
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
