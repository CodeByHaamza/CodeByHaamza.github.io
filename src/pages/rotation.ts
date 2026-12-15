// La rotation d'or. Dans Steel Ball Run, une rotation qui suit le rectangle
// d'or ne s'arrete jamais. Ici, le rectangle est la mise en page elle-meme :
// Tusk dans le grand carre, le texte dans le suivant, et la piece part se
// perdre au centre de la spirale.

import type { Langue } from "../contenu/donnees";
import { bloc, bouton, calme, dire, el, image, surSortie } from "../ui";
import { disquePiece } from "./disque";

const PHI = (1 + Math.sqrt(5)) / 2;
const TOURS = 9;
const SVG = "http://www.w3.org/2000/svg";

interface Carre { x: number; y: number; c: number }

/** Decoupe le rectangle d'or carre par carre : a gauche, en haut, a droite,
 * en bas, et on recommence dans ce qui reste. En portrait, on commence par
 * le haut. Chaque carre porte un quart de cercle, et ils s'enchainent. */
export function decouper(largeur: number, portrait: boolean): {
  hauteur: number; carres: Carre[]; spirale: string; centre: { x: number; y: number };
} {
  const hauteur = portrait ? largeur * PHI : largeur / PHI;
  let x = 0, y = 0, l = largeur, h = hauteur;
  const carres: Carre[] = [];
  let spirale = "";
  const premier = portrait ? 1 : 0;
  for (let i = 0; i < TOURS; i++) {
    const c = Math.min(l, h);
    const sens = (i + premier) % 4;
    const cx = sens === 2 ? x + l - c : x;
    const cy = sens === 3 ? y + h - c : y;
    carres.push({ x: cx, y: cy, c });
    const [de, a] = [
      [[cx, cy + c], [cx + c, cy]],
      [[cx, cy], [cx + c, cy + c]],
      [[cx + c, cy], [cx, cy + c]],
      [[cx + c, cy + c], [cx, cy]],
    ][sens];
    if (i === 0) spirale = `M${de[0].toFixed(2)} ${de[1].toFixed(2)}`;
    spirale += `A${c.toFixed(2)} ${c.toFixed(2)} 0 0 1 ${a[0].toFixed(2)} ${a[1].toFixed(2)}`;
    if (sens === 0) { x += c; l -= c; }
    else if (sens === 1) { y += c; h -= c; }
    else if (sens === 2) l -= c;
    else h -= c;
  }
  return { hauteur, carres, spirale, centre: { x: x + l / 2, y: y + h / 2 } };
}

function dessin(largeur: number, hauteur: number, carres: Carre[], spirale: string): SVGSVGElement {
  const s = document.createElementNS(SVG, "svg");
  s.setAttribute("viewBox", `0 0 ${largeur} ${hauteur}`);
  s.setAttribute("class", "or-dessin");
  s.setAttribute("aria-hidden", "true");
  for (const [i, c] of carres.entries()) {
    const r = document.createElementNS(SVG, "rect");
    for (const [k, v] of Object.entries({ x: c.x, y: c.y, width: c.c, height: c.c })) r.setAttribute(k, String(v));
    r.style.setProperty("--i", String(i));
    s.append(r);
  }
  const p = document.createElementNS(SVG, "path");
  p.setAttribute("d", spirale);
  p.setAttribute("pathLength", "1");
  s.append(p);
  return s;
}

export function rotationOr(l: Langue, visage: string, depuis: HTMLElement): void {
  const portrait = innerHeight > innerWidth;
  const marge = 2 * Math.max(16, innerWidth * 0.04);
  const largeur = Math.round(portrait
    ? Math.min(innerWidth - marge, (innerHeight - 40) / PHI)
    : Math.min(innerWidth - marge, (innerHeight - 40) * PHI, 1180));
  const { hauteur, carres, spirale, centre } = decouper(largeur, portrait);

  const d = bloc("dialog", portrait ? "or portrait" : "or");
  const scene = el("div", "or-scene");
  scene.style.width = `${largeur}px`;
  scene.style.height = `${hauteur}px`;
  const poser = (n: HTMLElement, c: Carre) => {
    Object.assign(n.style, { left: `${c.x}px`, top: `${c.y}px`, width: `${c.c}px`, height: `${c.c}px` });
    return n;
  };

  const tusk = image("/img/tusk.gif", dire(l, "Tusk, le Stand de Johnny Joestar", "Tusk, Johnny Joestar's Stand"), 220, 220);
  tusk.loading = "eager";
  const titre = el("h2", "or-titre", dire(l, "Rotation d'or", "Golden Rotation"));
  titre.id = "or-titre";
  d.setAttribute("aria-labelledby", titre.id);
  const fermer = bouton(dire(l, "Reprendre la pièce", "Take the coin back"), "btn btn-plein", () => d.close());
  const texte = bloc("div", "or-texte", titre,
    el("p", undefined, dire(l,
      "Cinq lancers d'affilée. La pièce a maintenant un troisième côté.",
      "Five flips in a row. The coin now has a third side.")),
    fermer);

  // La piece suit la spirale, en tournant, jusqu'au point ou tout converge.
  const { n: disque } = disquePiece(visage, "/img/tusk.gif");
  const pieceOr = bloc("span", "or-piece", disque);
  pieceOr.setAttribute("aria-hidden", "true");
  pieceOr.style.left = `${centre.x}px`;
  pieceOr.style.top = `${centre.y}px`;

  scene.append(poser(bloc("div", "or-tusk", tusk), carres[0]),
    dessin(largeur, hauteur, carres, spirale), poser(texte, carres[1]), pieceOr);
  d.append(scene);
  document.body.append(d);
  d.showModal();
  fermer.focus({ preventScroll: true });

  if (!calme()) {
    d.classList.add("anime");
    pieceOr.style.left = "0";
    pieceOr.style.top = "0";
    pieceOr.style.offsetPath = `path("${spirale}")`;
    // La taille change sur le disque : sur la piece, elle decalerait la trajectoire.
    const trajet = { duration: 2600, easing: "cubic-bezier(.3, .1, .3, 1)", fill: "both" } as const;
    pieceOr.animate([{ offsetDistance: "0%" }, { offsetDistance: "100%" }], trajet);
    disque.animate([{ scale: "1.7" }, { scale: ".5" }], trajet);
    disque.animate(
      [{ transform: "rotateY(0) rotateX(12deg)" }, { transform: "rotateY(360deg) rotateX(12deg)" }],
      { duration: 620, iterations: Infinity });
  }

  // Un clic a cote du rectangle ferme aussi.
  d.addEventListener("click", (ev) => { if (ev.target === d) d.close(); });
  d.addEventListener("close", () => {
    d.remove();
    if (depuis.isConnected) depuis.focus({ preventScroll: true });
  });
  surSortie(() => { if (d.open) d.close(); });
}
