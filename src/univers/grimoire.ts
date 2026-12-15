// Grimoire du Coeur : la meme scene en anglais et en francais, avec un
// curseur qu'on tire. C'est le projet en une image.

import type { Bi, Langue } from "../contenu/donnees";
import { bloc, dire, el, image } from "../ui";

const SCENES: { id: string; nom: Bi; l: number; h: number; alt: Bi }[] = [
  {
    id: "p1-dialogue", l: 1120, h: 630,
    nom: { fr: "Persona 1, un dialogue", en: "Persona 1, a dialogue" },
    alt: { fr: "Un élève parle dans une salle de classe", en: "A student speaks in a classroom" },
  },
  {
    id: "p1-menu", l: 1120, h: 630,
    nom: { fr: "Persona 1, l'écran titre", en: "Persona 1, the title screen" },
    alt: { fr: "L'écran titre de Persona", en: "Persona's title screen" },
  },
  {
    id: "p1-ouverture", l: 1120, h: 630,
    nom: { fr: "Persona 1, la première phrase", en: "Persona 1, the opening line" },
    alt: { fr: "La phrase du papillon, sur fond noir", en: "The butterfly line, on black" },
  },
  {
    id: "pq2-morgana", l: 800, h: 480,
    nom: { fr: "Persona Q2, Morgana", en: "Persona Q2, Morgana" },
    alt: { fr: "Morgana parle dans Persona Q2", en: "Morgana speaks in Persona Q2" },
  },
  {
    id: "pq2-choix", l: 800, h: 480,
    nom: { fr: "Persona Q2, un choix", en: "Persona Q2, a choice" },
    alt: { fr: "Un choix de réponse dans Persona Q2", en: "A reply choice in Persona Q2" },
  },
];

export function signature(l: Langue): HTMLElement {
  const s = el("section", "signature avant-apres");
  const cadre = el("div", "aa-cadre");
  const onglets = el("div", "aa-onglets");
  onglets.setAttribute("role", "group");
  onglets.setAttribute("aria-label", dire(l, "Choisir une scène", "Pick a scene"));

  const curseur = el("input", "aa-curseur");
  curseur.type = "range";
  curseur.min = "0";
  curseur.max = "100";
  curseur.value = "50";
  curseur.setAttribute("aria-label",
    dire(l, "Faire glisser entre l'anglais et le français", "Slide between English and French"));
  const placer = () => cadre.style.setProperty("--coupe", `${curseur.value}%`);
  curseur.addEventListener("input", placer);

  function montrer(i: number): void {
    const sc = SCENES[i];
    const en = image(`/img/grimoire/${sc.id}-en.webp`, `${sc.alt[l]}, ${dire(l, "en anglais", "in English")}`, sc.l, sc.h, "aa-en");
    const fr = image(`/img/grimoire/${sc.id}-fr.webp`, `${sc.alt[l]}, ${dire(l, "en français", "in French")}`, sc.l, sc.h, "aa-fr");
    en.loading = "eager";
    fr.loading = "eager";
    cadre.style.setProperty("--ratio", `${sc.l} / ${sc.h}`);
    cadre.replaceChildren(en, fr, el("span", "aa-trait"), curseur,
      el("span", "aa-langue aa-gauche", "English"), el("span", "aa-langue aa-droite", "Français"));
    placer();
    [...onglets.children].forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
  }
  SCENES.forEach((sc, i) => {
    const b = el("button", "aa-onglet", sc.nom[l]);
    b.type = "button";
    b.addEventListener("click", () => montrer(i));
    onglets.append(b);
  });
  montrer(0);

  s.append(
    el("h2", undefined, dire(l, "Tire le trait", "Drag the line")),
    el("p", "sous-titre", dire(l,
      "À gauche, le jeu tel qu'il est sorti. À droite, le nôtre.",
      "On the left, the game as released. On the right, ours.")),
    cadre, onglets);
  return s;
}

export function galerie(l: Langue): HTMLElement {
  const jeux: { nom: string; etat: Bi; url: string }[] = [
    {
      nom: "Persona 2: Innocent Sin",
      etat: { fr: "Mené par chenetulipe. Histoire traduite à 100 %.", en: "Led by chenetulipe. Story 100% translated." },
      url: "https://github.com/Grimoire-du-Coeur/P2-IS-FR-PSP",
    },
    {
      nom: "Persona",
      etat: { fr: "Tout le texte est traduit, on relit ensemble en ligne.", en: "All text translated, proofreading together online." },
      url: "https://github.com/Grimoire-du-Coeur/P1-FR-PSP",
    },
    {
      nom: "Persona Q2",
      etat: { fr: "Lancé par tyron2611. Les outils sont prêts, la traduction avance.", en: "Started by tyron2611. Tools are ready, translation is moving." },
      url: "https://github.com/Grimoire-du-Coeur/PQ2-FR-3DS",
    },
    {
      nom: "Jack Bros., SMT II, Wolfsona",
      etat: { fr: "Portés par d'autres membres. J'y donne un coup de main.", en: "Carried by other members. I lend a hand." },
      url: "https://github.com/Grimoire-du-Coeur",
    },
  ];
  const liste = el("ul", "grimoire-jeux");
  for (const j of jeux) {
    const a = el("a");
    a.href = j.url;
    a.target = "_blank";
    a.rel = "noopener";
    a.append(el("strong", undefined, j.nom), el("span", undefined, j.etat[l]));
    liste.append(bloc("li", "", a));
  }
  return bloc("section", "galerie",
    el("h2", undefined, dire(l, "Les chantiers", "The works in progress")),
    liste,
    bloc("figure", "grimoire-accents",
      image("/img/grimoire/p1-accents.webp", dire(l, "Une réplique pleine d'accents dans Persona 1", "A line full of accents in Persona 1"), 1200, 148),
      el("figcaption", undefined, dire(l,
        "La police de Persona 1 n'avait aucun accent. Il a fallu les ajouter un par un.",
        "Persona 1's font had no accents at all. They had to be added one by one."))));
}
