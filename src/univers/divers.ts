// Les signatures courtes : T'ecoutes ca et GRUB.

import type { Langue } from "../contenu/donnees";
import { bloc, dire, el, image } from "../ui";

/* -------------------------------------------------- T'ecoutes ca */

export const tecoutes = {
  signature(l: Langue): HTMLElement {
    return bloc("section", "signature tecoutes-signature",
      el("h2", undefined, dire(l, "Une manche, du début à la fin", "One round, start to finish")),
      bloc("div", "tecoutes-manche",
        image("/img/tecoutes/manche.svg", dire(l,
          "Animation d'une manche : le compte à rebours, l'extrait, les votes, puis la révélation",
          "Animation of a round: countdown, clip, votes, then the reveal"), 1200, 700)));
  },
  galerie(l: Langue): HTMLElement {
    return bloc("section", "galerie",
      el("h2", undefined, dire(l, "La fin de partie", "The end of the game")),
      bloc("div", "tecoutes-duo",
        bloc("figure", "", image("/img/tecoutes/podium.webp", dire(l, "Le podium et les titres de fin de partie", "The podium and end-of-game titles"), 800, 1252),
          el("figcaption", undefined, dire(l,
            "Le podium, puis les titres que chacun récolte.",
            "The podium, then the titles everyone picks up."))),
        bloc("figure", "", image("/img/tecoutes/stats.webp", dire(l, "Les statistiques d'un joueur", "A player's statistics"), 640, 726),
          el("figcaption", undefined, dire(l,
            "Les statistiques d'un joueur : c'est moi qui les ai faites.",
            "A player's statistics: I built those.")))),
      bloc("p", "tecoutes-orga",
        image("/img/tecoutes/shazanny.svg", "Shazanny", 1200, 330),
        dire(l,
          "Shazanny, c'est Shaleena, Hamza et Lenny dans le même mot.",
          "Shazanny is Shaleena, Hamza and Lenny in one word.")));
  },
};

/* ---------------------------------------------------------- GRUB */

const THEMES: [string, string, string][] = [
  ["joker", "Joker", "Persona 5 Royal"], ["violet", "Violet", "Persona 5 Royal"],
  ["crow", "Crow", "Persona 5 Royal"], ["queen", "Queen", "Persona 5 Royal"],
  ["oracle", "Oracle", "Persona 5 Royal"], ["fox", "Fox", "Persona 5 Royal"],
  ["wonder", "Wonder", "Persona 5: The Phantom X"], ["rin", "Rin", "Persona 5: The Phantom X"],
  ["phoebe", "Phoebe", "Persona 5: The Phantom X"],
  ["makoto", "Makoto", "Persona 3 Reload"], ["aigis", "Aigis", "Persona 3 Reload"],
  ["kotone", "Kotone", "Persona 3 Reload"], ["mitsuru", "Mitsuru", "Persona 3 Reload"],
];

export const grub = {
  signature(l: Langue): HTMLElement {
    const ecran = el("div", "grub-ecran");
    const menu = el("div", "grub-menu");
    menu.setAttribute("role", "listbox");
    menu.setAttribute("aria-label", dire(l, "Thèmes", "Themes"));
    menu.tabIndex = 0;
    let choisi = 0;

    function choisir(i: number): void {
      choisi = (i + THEMES.length) % THEMES.length;
      const [id, nom, jeu] = THEMES[choisi];
      const img = image(`/img/grub/${id}.webp`, dire(l,
        `Le menu de démarrage aux couleurs de ${nom}, ${jeu}`,
        `The boot menu in ${nom}'s colours, ${jeu}`), 1280, 720);
      img.loading = "eager";
      ecran.replaceChildren(img);
      [...menu.children].forEach((o, j) => {
        o.setAttribute("aria-selected", String(j === choisi));
        // Sans scrollIntoView : il ferait defiler toute la page.
        if (j === choisi) {
          const h = o as HTMLElement;
          menu.setAttribute("aria-activedescendant", h.id);
          if (h.offsetTop < menu.scrollTop) menu.scrollTop = h.offsetTop;
          else if (h.offsetTop + h.offsetHeight > menu.scrollTop + menu.clientHeight) {
            menu.scrollTop = h.offsetTop + h.offsetHeight - menu.clientHeight;
          }
        }
      });
    }
    THEMES.forEach(([id, nom, jeu], i) => {
      const o = bloc("div", "grub-option", el("span", undefined, nom), el("small", undefined, jeu));
      o.id = `grub-${id}`;
      o.setAttribute("role", "option");
      o.addEventListener("click", () => choisir(i));
      menu.append(o);
    });
    menu.addEventListener("keydown", (ev) => {
      const pas = { ArrowDown: 1, ArrowUp: -1, Home: -choisi, End: THEMES.length - 1 - choisi }[ev.key];
      if (pas === undefined) return;
      ev.preventDefault();
      choisir(choisi + pas);
    });
    choisir(0);

    return bloc("section", "signature grub-signature",
      el("h2", undefined, dire(l, "Choisis comme au démarrage", "Choose, as you would at boot")),
      bloc("div", "grub-poste", ecran,
        bloc("div", "grub-liste", menu,
          el("p", "grub-aide", dire(l,
            "Les flèches ↑ et ↓ changent la ligne.",
            "Use the ↑ and ↓ keys to change the line.")))));
  },
};
