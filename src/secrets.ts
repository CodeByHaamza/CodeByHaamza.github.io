// Haut, haut, bas, bas, gauche, droite, gauche, droite, B, A : le temps
// s'arrete sur tout le site, cinq secondes, comme dans JoJo.
//
// Ce qui tournait se fige, et ce qu'on lance pendant l'arret part un
// instant puis reste suspendu en l'air, jusqu'a ce que le temps reprenne.

import type { Langue } from "./contenu/donnees";
import { bloc, calme, dire, el, figer, surSortie } from "./ui";

const CODE = ["arrowup", "arrowup", "arrowdown", "arrowdown", "arrowleft",
  "arrowright", "arrowleft", "arrowright", "b", "a"];
const SECONDES = 5;
const ELAN = 330;
let enCours = false;

export function arreterLeTemps(l: Langue): void {
  if (enCours) return;
  enCours = true;
  figer(true);

  const mot = el("p", "monde-mot", "The World");
  const compte = el("p", "monde-compte", dire(l, "Le temps s'arrête.", "Time stops."));
  const texte = bloc("div", "monde-texte", mot, compte);
  texte.setAttribute("role", "status");
  const voile = bloc("div", "monde", el("div", "monde-sphere"), el("div", "monde-gris"), texte);
  if (calme()) voile.classList.add("calme");
  document.body.append(voile);

  const figes = new Set<Animation>();
  const videos = new Set<HTMLVideoElement>();
  // Ce qui part pendant l'arret garde un peu d'elan avant de se figer.
  const geler = (elan: number) => {
    for (const a of document.getAnimations()) {
      const cible = (a.effect as KeyframeEffect | null)?.target;
      if (a.playState !== "running" || (cible && voile.contains(cible))) continue;
      if (Number(a.currentTime ?? 0) < elan) continue;
      a.pause();
      figes.add(a);
    }
    for (const v of document.querySelectorAll("video")) {
      if (v.paused) continue;
      v.pause();
      videos.add(v);
    }
  };
  geler(0);
  const gel = window.setInterval(() => geler(ELAN), 50);

  let s = 0;
  let fini = false;
  const horloge = window.setInterval(() => {
    s++;
    if (s <= SECONDES) {
      compte.textContent = dire(l,
        `${s} seconde${s > 1 ? "s" : ""}`, `${s} second${s > 1 ? "s" : ""}`);
      return;
    }
    compte.textContent = dire(l, "Le temps reprend son cours.", "Time flows again.");
    reprendre();
    voile.classList.add("fin");
    window.setTimeout(() => voile.remove(), 1600);
  }, 1000);

  /** Rend la main : a la fin du compte, ou des qu'on change de page. */
  function reprendre(): void {
    if (fini) return;
    fini = true;
    enCours = false;
    window.clearInterval(gel);
    window.clearInterval(horloge);
    figer(false);
    for (const a of figes) if (a.playState === "paused") a.play();
    for (const v of videos) if (v.isConnected) void v.play().catch(() => undefined);
  }
  surSortie(() => {
    reprendre();
    voile.remove();
  });
}

/** Ecoute le code partout, sauf la ou l'on ecrit. */
export function ecouterLeCode(langue: () => Langue): void {
  let rang = 0;
  document.addEventListener("keydown", (ev) => {
    const c = ev.target as HTMLElement | null;
    if (c && (c.tagName === "INPUT" || c.tagName === "TEXTAREA")) return;
    if (ev.repeat) return;
    const touche = ev.key.toLowerCase();
    if (touche === CODE[rang]) rang++;
    // Trois fois haut, c'est encore deux fois haut.
    else if (touche === "arrowup") rang = rang === 2 ? 2 : 1;
    else rang = 0;
    if (rang < CODE.length) return;
    rang = 0;
    arreterLeTemps(langue());
  });
  // Le terminal a sa propre porte (terminal.ts), utile au telephone.
  window.addEventListener("secret:temps", () => arreterLeTemps(langue()));
}
