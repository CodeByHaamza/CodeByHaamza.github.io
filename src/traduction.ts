// D'une langue a l'autre. Un rideau de lettres traverse l'ecran : devant
// lui l'ancienne langue, derriere lui la nouvelle. C'est le trait de la page
// du Grimoire, en grand.

import type { Langue } from "./contenu/donnees";
import { bloc, calme, el } from "./ui";

const LETTRES: Record<Langue, string> = {
  fr: "éèêëàâçùûîïôœÉÀÇ«»’!?",
  en: "thwkyghsTHWKY&’\"!?",
};
const COLONNES = 4;

export function traduire(vers: Langue, poser: () => void): void {
  if (!document.startViewTransition || calme()) {
    poser();
    return;
  }
  const rideau = el("div", "rideau");
  rideau.setAttribute("aria-hidden", "true");
  const rangs = Math.ceil(window.innerHeight / 40) + 1;
  // Au debut, le rideau est encore plein de l'ancienne langue.
  let melange = LETTRES[vers === "fr" ? "en" : "fr"] + LETTRES[vers];
  const colonnes = Array.from({ length: COLONNES }, () => el("span"));
  const brasser = () => {
    for (const c of colonnes) {
      c.textContent = Array.from({ length: rangs },
        () => melange[Math.floor(Math.random() * melange.length)]).join("\n");
    }
  };
  brasser();
  rideau.append(...colonnes, bloc("strong", "", vers.toUpperCase()));

  const racine = document.documentElement;
  racine.dataset.traduit = vers;
  const passage = document.startViewTransition(() => {
    poser();
    document.body.append(rideau);
  });
  const tic = window.setInterval(() => {
    melange = LETTRES[vers];
    brasser();
  }, 70);
  void passage.finished.finally(() => {
    window.clearInterval(tic);
    rideau.remove();
    // Un second clic pendant le passage a deja pu ouvrir un autre rideau.
    if (!document.querySelector(".rideau")) delete racine.dataset.traduit;
  });
}
