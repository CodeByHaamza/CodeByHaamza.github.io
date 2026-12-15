// JoJo Arena : les sequences du jeu, et la grille des combattants.

import type { Bi, Langue } from "../contenu/donnees";
import { bloc, bouton, dire, el, image, video } from "../ui";

const SEQUENCES: [string, Bi, Bi][] = [
  ["time_stop", { fr: "Arrêt du temps", en: "Time stop" },
    { fr: "Le temps se fige, sauf pour celui qui l'a arrêté.", en: "Time freezes, except for whoever stopped it." }],
  ["clash", { fr: "Duel de rafales", en: "Rush clash" },
    { fr: "Deux rafales se croisent : il faut marteler plus vite que l'autre.", en: "Two rushes collide: mash faster than the other player." }],
  ["overdrive", { fr: "Overdrive", en: "Overdrive" },
    { fr: "Le Hamon, l'onde du soleil.", en: "Hamon, the ripple of the sun." }],
  ["emperor", { fr: "Emperor", en: "Emperor" },
    { fr: "Le revolver de Hol Horse tire des balles qui tournent.", en: "Hol Horse's revolver fires bullets that turn." }],
  ["web", { fr: "La toile", en: "The web" },
    { fr: "On piège l'arène avant d'attaquer.", en: "Trap the arena before striking." }],
  ["finish", { fr: "Le coup final", en: "The finisher" },
    { fr: "Le dernier coup a droit à sa mise en scène.", en: "The last blow gets its own staging." }],
];

const ROSTER: [string, string][] = [
  ["jonathan", "Jonathan"], ["dio_p1", "Dio"], ["zeppeli", "Zeppeli"], ["speedwagon", "Speedwagon"],
  ["straizo", "Straizo"], ["bruford", "Bruford"], ["tarkus", "Tarkus"],
  ["joseph_p2", "Joseph"], ["caesar", "Caesar"], ["lisa_lisa", "Lisa Lisa"], ["stroheim", "Stroheim"],
  ["santana", "Santana"], ["esidisi", "Esidisi"], ["wamuu", "Wamuu"], ["kars", "Kars"],
  ["jotaro_p3", "Jotaro"], ["joseph_p3", "Joseph"], ["kakyoin", "Kakyoin"], ["polnareff", "Polnareff"],
  ["avdol", "Avdol"], ["iggy", "Iggy"], ["dio_p3", "DIO"], ["hol_horse", "Hol Horse"],
  ["vanilla_ice", "Vanilla Ice"], ["pet_shop", "Pet Shop"], ["ndoul", "N'Doul"], ["mariah", "Mariah"], ["anubis", "Anubis"],
];

export const sequence = (id: string, nom: string) =>
  video(`/img/jojo/${id}.mp4`, nom, 640, 360, "/img/jojo/fight.webp");

export function signature(l: Langue): HTMLElement {
  const ecran = el("div", "jojo-ecran");
  const texte = el("p", "jojo-texte");
  const menu = el("div", "jojo-menu");
  menu.setAttribute("role", "group");
  menu.setAttribute("aria-label", dire(l, "Séquences du jeu", "Game clips"));

  function montrer(i: number): void {
    const [id, nom, detail] = SEQUENCES[i];
    ecran.replaceChildren(sequence(id, nom[l]));
    texte.textContent = detail[l];
    [...menu.children].forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
  }
  SEQUENCES.forEach(([, nom], i) => menu.append(bouton(nom[l], "jojo-choix", () => montrer(i))));
  montrer(0);

  return bloc("section", "signature jojo-signature",
    el("h2", undefined, dire(l, "Choisis ton attaque", "Pick your move")),
    bloc("div", "jojo-borne", ecran, menu), texte);
}

export function galerie(l: Langue): HTMLElement {
  const g = el("ul", "jojo-roster");
  for (const [id, nom] of ROSTER) {
    g.append(bloc("li", "", image(`/img/jojo/faces/${id}.png`, "", 66, 66), el("span", undefined, nom)));
  }
  return bloc("section", "galerie",
    el("h2", undefined, dire(l, "Les 28 combattants", "The 28 fighters")),
    el("p", "sous-titre", dire(l,
      "Chaque visage est calculé : il n'y a pas un seul fichier de dessin dans le jeu.",
      "Every face is computed: there is not a single art file in the game.")),
    g,
    bloc("div", "jojo-arenes",
      image("/img/jojo/select.webp", dire(l, "L'écran de sélection des personnages", "The character select screen"), 960, 540),
      image("/img/jojo/castle.webp", dire(l, "Un combat dans l'arène du château", "A fight in the castle arena"), 960, 540)));
}
