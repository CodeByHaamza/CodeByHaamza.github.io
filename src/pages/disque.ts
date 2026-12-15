// Le disque de la piece, en volume. Sert a l'accueil et a la rotation d'or.

import { bloc, el, image } from "../ui";

const EPAISSEUR = 12;

/** L'axe est un peu penche : une piece lancee ne tourne jamais bien droit. */
export const pose = (angle: number) => `rotateZ(14deg) rotateX(${angle}deg) rotateZ(-14deg)`;

function cote(src: string, angle: number): { n: HTMLElement; img: HTMLImageElement } {
  const img = image(src, "", 400, 400);
  img.loading = "eager";
  const n = bloc("span", "piece-cote", img);
  n.style.transform = `${pose(angle)} translateZ(${EPAISSEUR / 2}px)`;
  return { n, img };
}

/** Le disque seul : deux cotes, et la tranche entre les deux. */
export function disquePiece(recto: string, verso: string): { n: HTMLElement; images: HTMLImageElement[] } {
  const n = el("span", "piece-disque");
  // La tranche : des disques stries empiles, un par pixel d'epaisseur.
  for (let z = -EPAISSEUR / 2; z < EPAISSEUR / 2; z++) {
    const t = el("span", "piece-tranche");
    t.style.transform = `translateZ(${z + 0.5}px)`;
    n.append(t);
  }
  const a = cote(recto, 0);
  const b = cote(verso, 180);
  n.append(a.n, b.n);
  return { n, images: [a.img, b.img] };
}
