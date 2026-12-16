// D'une langue a l'autre. Le drapeau de la nouvelle langue traverse l'ecran
// en flottant : devant lui l'ancienne langue, derriere lui la nouvelle.

import type { Langue } from "./contenu/donnees";
import { calme, el } from "./ui";

function toileDe(l: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const t = el("canvas");
  t.width = Math.round(l);
  t.height = Math.round(h);
  return [t, t.getContext("2d")!];
}

/** Le drapeau a plat, recadre pour remplir l x h. */
function drapeau(langue: Langue, l: number, h: number): HTMLCanvasElement {
  const [t, c] = toileDe(l, h);
  if (langue === "fr") {
    ["#000091", "#fff", "#e1000f"].forEach((couleur, i) => {
      c.fillStyle = couleur;
      c.fillRect((i * t.width) / 3, 0, t.width / 3 + 1, t.height);
    });
    return t;
  }
  // L'Union Jack mesure 60 x 30. Sur un ecran en hauteur, il pend.
  c.translate(t.width / 2, t.height / 2);
  const debout = t.height > t.width;
  if (debout) c.rotate(Math.PI / 2);
  const [long, court] = debout ? [t.height, t.width] : [t.width, t.height];
  const k = Math.max(long / 60, court / 30);
  c.scale(k, k);
  c.translate(-30, -15);
  const trait = (chemin: string, couleur: string, epaisseur: number) => {
    c.strokeStyle = couleur;
    c.lineWidth = epaisseur;
    c.stroke(new Path2D(chemin));
  };
  const diagonales = "M0 0L60 30M60 0L0 30";
  const croix = "M30 0V30M0 15H60";
  c.fillStyle = "#012169";
  c.fillRect(0, 0, 60, 30);
  trait(diagonales, "#fff", 6);
  // Les diagonales rouges sont decalees d'un quart a l'autre.
  c.save();
  c.clip(new Path2D("M30 15H60V30ZV30H0ZH0V0ZV0H60Z"));
  trait(diagonales, "#c8102e", 4);
  c.restore();
  trait(croix, "#fff", 10);
  trait(croix, "#c8102e", 6);
  return t;
}

/** Une image du drapeau qui flotte, dessinee colonne par colonne. */
function flotter(c: CanvasRenderingContext2D, plat: HTMLCanvasElement, s: number): void {
  const { width: l, height: h } = c.canvas;
  const creux = h * 0.022;
  const pas = Math.max(2, Math.round(l / 240));
  const bord = l * 0.02;
  c.clearRect(0, 0, l, h);
  c.save();
  // Les deux bords ondulent aussi.
  c.beginPath();
  for (let i = 0; i <= 40; i += 1) c.lineTo(bord + Math.sin(i * 0.275 - s * 9) * bord, (i * h) / 40);
  for (let i = 40; i >= 0; i -= 1) c.lineTo(l - bord + Math.sin(i * 0.225 - s * 9) * bord, (i * h) / 40);
  c.clip();
  for (let x = 0; x < l; x += pas) {
    const phase = (x / l) * 9 - s * 8;
    c.drawImage(plat, x, 0, pas, h, x, Math.sin(phase) * creux - creux, pas, h + creux * 2);
    const pli = Math.cos(phase);
    c.fillStyle = pli > 0 ? `rgba(0, 0, 0, ${pli * 0.26})` : `rgba(255, 255, 255, ${-pli * 0.14})`;
    c.fillRect(x, 0, pas, h);
  }
  c.restore();
}

export function traduire(vers: Langue, poser: () => void): void {
  if (!document.startViewTransition || calme()) {
    poser();
    return;
  }
  const racine = document.documentElement;
  const [vw, vh] = [window.innerWidth, window.innerHeight];
  const largeur = Math.round(vh > vw ? Math.max(vw, vh / 2) : Math.min(vw * 0.72, vh * 1.25));
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const [toile, c] = toileDe(largeur * dpr, vh * dpr);
  toile.className = "rideau";
  toile.setAttribute("aria-hidden", "true");
  const plat = drapeau(vers, toile.width, toile.height);
  flotter(c, plat, 0);

  racine.style.setProperty("--rideau", `${largeur}px`);
  racine.dataset.traduit = vers;
  let image = 0;
  const depart = performance.now();
  const vague = (t: number) => {
    flotter(c, plat, (t - depart) / 1000);
    image = requestAnimationFrame(vague);
  };
  image = requestAnimationFrame(vague);
  const passage = document.startViewTransition(() => {
    poser();
    document.body.append(toile);
  });
  void passage.finished.finally(() => {
    cancelAnimationFrame(image);
    toile.remove();
    // Un second clic pendant le passage a deja pu lancer un autre drapeau.
    if (!document.querySelector(".rideau")) delete racine.dataset.traduit;
  });
}
