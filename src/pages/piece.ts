// Ma photo de profil, frappee comme une piece : ma photo d'un cote, mon
// avatar GitHub de l'autre. Elle se retourne seule de temps en temps ; au
// clic, on la lance.

import type { Langue } from "../contenu/donnees";
import { bloc, calme, chaque, dire, el, image } from "../ui";

const EPAISSEUR = 12;
/** L'axe est un peu penche : une piece lancee ne tourne jamais bien droit. */
const pose = (angle: number) => `rotateZ(14deg) rotateX(${angle}deg) rotateZ(-14deg)`;

function cote(src: string, angle: number): HTMLElement {
  const i = image(src, "", 400, 400);
  i.loading = "eager";
  const n = bloc("span", "piece-cote", i);
  n.style.transform = `${pose(angle)} translateZ(${EPAISSEUR / 2}px)`;
  return n;
}

export function piece(l: Langue): HTMLButtonElement {
  const disque = el("span", "piece-disque");
  // La tranche : des disques stries empiles, un par pixel d'epaisseur.
  for (let z = -EPAISSEUR / 2; z < EPAISSEUR / 2; z++) {
    const t = el("span", "piece-tranche");
    t.style.transform = `translateZ(${z + 0.5}px)`;
    disque.append(t);
  }
  disque.append(cote("/img/moi/pile.webp", 0), cote("/img/moi/face.webp", 180));

  const saut = bloc("span", "piece-saut", bloc("span", "piece-pose", disque));
  const b = bloc("button", "piece", saut);
  b.type = "button";

  let angle = 0;
  let enVol = false;
  let encore = false;
  let survol = false;
  let aLaMain = false;

  const nommer = () => b.setAttribute("aria-label", angle % 360 === 0
    ? dire(l, "Ma photo, de profil. Lancer la pièce", "My photo, in profile. Flip the coin")
    : dire(l, "Mon avatar GitHub, un dessin de manga. Lancer la pièce", "My GitHub avatar, a manga drawing. Flip the coin"));

  function arriver(fin: number): void {
    angle = fin % 360;
    disque.style.transform = pose(angle);
    b.classList.remove("vole");
    enVol = false;
    nommer();
    if (encore) {
      encore = false;
      retourner(5, 150, 1150);
    }
  }

  /** Un nombre impair de demi-tours : elle retombe toujours sur l'autre cote. */
  function retourner(demiTours: number, hauteur: number, duree: number): void {
    const fin = angle + 180 * demiTours;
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

  b.addEventListener("click", () => {
    aLaMain = true;
    if (enVol) encore = true;
    else retourner(5, 150, 1150);
  });
  b.addEventListener("pointerenter", (ev) => {
    if (ev.pointerType !== "mouse") return;
    survol = true;
    if (!enVol && !calme()) retourner(1, 26, 800);
  });
  b.addEventListener("pointerleave", () => { survol = false; });

  // Des qu'on l'a prise en main, elle ne bouge plus toute seule.
  chaque(4200, () => {
    if (!enVol && !survol && !aLaMain && !calme() && !b.matches(":focus-visible")) retourner(1, 26, 900);
  });

  disque.style.transform = pose(0);
  nommer();
  return b;
}
