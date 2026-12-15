// Ma photo de profil, frappee comme une piece : ma photo d'un cote, mon
// avatar GitHub de l'autre. Elle se retourne seule de temps en temps ; au
// clic, on la lance. Cinq lancers d'affilee, et la rotation devient d'or.

import type { Bi, Langue } from "../contenu/donnees";
import { bloc, calme, chaque, dire, tempsArrete } from "../ui";
import { disquePiece, pose } from "./disque";
import { rotationOr } from "./rotation";

const D_AFFILEE = 5;
/** Le temps laisse entre deux lancers pour qu'ils se suivent. */
const PATIENCE = 2500;
const CLE_OR = "rotation";

const FACES: { src: string; nom: Bi }[] = [
  { src: "/img/moi/pile.webp", nom: { fr: "Ma photo, de profil", en: "My photo, in profile" } },
  { src: "/img/moi/face.webp", nom: { fr: "Mon avatar GitHub, un dessin de manga", en: "My GitHub avatar, a manga drawing" } },
];
/** Le troisieme cote d'une piece : il se merite. */
const TUSK = { src: "/img/tusk.gif", nom: { fr: "Tusk, le troisième côté", en: "Tusk, the third side" } };

export function piece(l: Langue): HTMLButtonElement {
  const faces = localStorage.getItem(CLE_OR) ? [...FACES, TUSK] : [...FACES];
  const { n: disque, images } = disquePiece(faces[0].src, faces[1].src);
  const saut = bloc("span", "piece-saut", bloc("span", "piece-pose", disque));
  const b = bloc("button", "piece", saut);
  b.type = "button";

  let angle = 0;
  let face = 0;
  let enVol = false;
  let encore = false;
  let survol = false;
  let aLaMain = false;
  let serie = 0;
  let dernier = 0;

  const nommer = () => b.setAttribute("aria-label",
    `${faces[face].nom[l]}. ${dire(l, "Lancer la pièce", "Flip the coin")}`);

  function arriver(fin: number): void {
    angle = fin % 360;
    face = (face + 1) % faces.length;
    disque.style.transform = pose(angle);
    b.classList.remove("vole");
    enVol = false;
    nommer();
    if (serie >= D_AFFILEE) {
      dorer();
    } else if (encore) {
      encore = false;
      lancer();
    }
  }

  /** Un nombre impair de demi-tours : elle retombe toujours sur l'autre cote. */
  function retourner(demiTours: number, hauteur: number, duree: number): void {
    const fin = angle + 180 * demiTours;
    // Le cote cache recoit la face suivante avant de se montrer.
    const cache = images[angle % 360 === 0 ? 1 : 0];
    const suivante = faces[(face + 1) % faces.length].src;
    if (cache.getAttribute("src") !== suivante) cache.src = suivante;
    if (calme()) {
      arriver(fin);
      return;
    }
    enVol = true;
    b.classList.add("vole");
    saut.animate([
      { transform: "translateY(0)", easing: "cubic-bezier(.2, .7, .45, 1)" },
      { transform: `translateY(${-hauteur}px) scale(${1 + hauteur / 700})`, offset: 0.46, easing: "cubic-bezier(.55, 0, .8, .35)" },
      { transform: "translateY(0)", offset: 0.86, easing: "ease-out" },
      { transform: `translateY(${-hauteur / 14}px)`, offset: 0.93, easing: "ease-in" },
      { transform: "translateY(0)" },
    ], { duration: duree });
    disque.animate(
      [{ transform: pose(angle) }, { transform: pose(fin) }],
      { duration: duree * 0.86, easing: "cubic-bezier(.25, .35, .6, .95)", fill: "forwards" },
    ).onfinish = (ev) => {
      arriver(fin);
      (ev.target as Animation).cancel();
    };
  }

  /** A la main. Chaque lancer qui suit le precedent la fait briller plus. */
  function lancer(): void {
    serie = performance.now() - dernier < PATIENCE ? serie + 1 : 1;
    b.style.setProperty("--elan", String(serie / D_AFFILEE));
    if (serie >= D_AFFILEE) retourner(9, 210, 1500);
    else retourner(5, 150, 1150);
    dernier = performance.now() + (calme() ? 0 : 1150);
  }

  function dorer(): void {
    serie = 0;
    dernier = 0;
    encore = false;
    b.style.removeProperty("--elan");
    if (!faces.includes(TUSK)) faces.push(TUSK);
    localStorage.setItem(CLE_OR, "or");
    rotationOr(l, faces[face].src, b);
  }

  b.addEventListener("click", () => {
    aLaMain = true;
    if (enVol) encore = true;
    else lancer();
  });
  b.addEventListener("pointerenter", (ev) => {
    if (ev.pointerType !== "mouse") return;
    survol = true;
    if (!enVol && !calme() && !tempsArrete()) retourner(1, 26, 800);
  });
  b.addEventListener("pointerleave", () => { survol = false; });

  // Des qu'on l'a prise en main, elle ne bouge plus toute seule.
  chaque(4200, () => {
    if (!enVol && !survol && !aLaMain && !calme() && !b.matches(":focus-visible")) retourner(1, 26, 900);
  });
  // L'elan retombe si on s'arrete en route.
  chaque(500, () => {
    if (!enVol && serie && performance.now() - dernier > PATIENCE) {
      serie = 0;
      b.style.removeProperty("--elan");
    }
  });

  disque.style.transform = pose(0);
  nommer();
  return b;
}
