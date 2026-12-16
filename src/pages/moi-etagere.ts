// L'etagere : environ 300 tomes, donc 300 dos. Ils se rangent un par un en
// arrivant, et se soulevent sous la souris ou le doigt.

import type { Langue } from "../contenu/donnees";
import { arrivee, bloc, boucle, calme, dire, el, surSortie } from "../ui";

const TOTAL = 300;
/** Le fond du dos, et l'encre posee dessus. */
const ENCRES = [
  ["#f3efe6", "#c2272d"], ["#e2b33c", "#1a1410"], ["#c2272d", "#f3efe6"], ["#24365f", "#e2b33c"],
  ["#262c3a", "#f3efe6"], ["#2f6f8f", "#f3efe6"], ["#6d2d63", "#f0c9dd"], ["#2f6b4d", "#f3efe6"],
  ["#d8662a", "#1a1410"], ["#94a3b5", "#12151d"], ["#efd9b4", "#6d0712"],
];
/** Les trois mangas cites juste en dessous ont leur nom sur le dos. */
const TITRES = [
  { i: 34, t: "STEEL BALL RUN", c: ["#c65a8a", "#fff5d8"] },
  { i: 141, t: "PUNPUN", c: ["#f7f5ef", "#12151d"] },
  { i: 232, t: "UZUMAKI", c: ["#0a0908", "#e8523f"] },
];

interface Dos {
  /** Largeur relative, hauteur relative, couleurs, motif. */
  l: number; h: number; c: string[]; motif: number; titre?: string;
  x: number; y: number; w: number; leve: number;
}

/** Un hasard qui donne toujours la meme etagere. */
function hasard(graine: number): () => number {
  let s = graine;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** Une etagere de manga, ce sont des series : le meme dos, plusieurs fois. */
function remplir(): Dos[] {
  const r = hasard(34);
  const dos: Dos[] = [];
  let reste = 0, k = -1, h = 1, l = 1, motif = 0;
  for (let i = 0; i < TOTAL; i++) {
    if (!reste) {
      reste = 2 + Math.floor(r() ** 2 * 22);
      k = (k + 1 + Math.floor(r() * (ENCRES.length - 1))) % ENCRES.length;
      h = 0.8 + r() * 0.2;
      l = 0.8 + r() * 0.5;
      motif = Math.floor(r() * 4);
    }
    reste--;
    const t = TITRES.find((x) => x.i === i);
    dos.push({
      l: t ? 2.6 : l, h: t ? 0.97 : h, c: t?.c ?? ENCRES[k], motif, titre: t?.t,
      x: 0, y: 0, w: 0, leve: 0,
    });
  }
  return dos;
}

export function etagere(l: Langue): HTMLElement {
  const dos = remplir();
  const toile = el("canvas", "tomes-toile");
  toile.setAttribute("role", "img");
  toile.setAttribute("aria-label", dire(l, "Une étagère dessinée de 300 tomes", "A drawn shelf of 300 volumes"));
  const compte = el("strong", "tomes-compte", String(TOTAL));
  const g = toile.getContext("2d");
  let L = 0, rangees = 3, hr = 0, sx = -1, sy = -1;
  let t = arrivee() ? 0 : 99;

  function placer(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    L = toile.clientWidth;
    rangees = L < 560 ? 6 : L < 960 ? 4 : 3;
    hr = L < 560 ? 92 : L < 960 ? 122 : 158;
    toile.style.height = `${rangees * hr}px`;
    toile.width = Math.round(L * dpr);
    toile.height = Math.round(rangees * hr * dpr);
    g?.setTransform(dpr, 0, 0, dpr, 0, 0);
    const par = TOTAL / rangees;
    for (let k = 0; k < rangees; k++) {
      const ligne = dos.slice(k * par, (k + 1) * par);
      const somme = ligne.reduce((s, d) => s + d.l, 0);
      let x = 0;
      for (const d of ligne) {
        d.w = (d.l / somme) * L;
        d.x = x;
        d.y = (k + 1) * hr - 8;
        x += d.w;
      }
    }
    dessiner();
  }

  function dessiner(): void {
    if (!g) return;
    g.clearRect(0, 0, L, rangees * hr);
    g.fillStyle = "#3a2b1c";
    for (let k = 1; k <= rangees; k++) g.fillRect(0, k * hr - 8, L, 6);
    let poses = 0;
    dos.forEach((d, i) => {
      const p = Math.min(Math.max((t - i * 0.0062) / 0.34, 0), 1);
      if (!p) return;
      poses++;
      const h = (hr - 34) * d.h, w = Math.max(d.w - 0.8, 1);
      const x = d.x, y = d.y - h - d.leve - (1 - p) ** 3 * hr * 0.55;
      const bande = (dx: number, dy: number, bw: number, bh: number) => g.fillRect(x + w * dx, y + h * dy, w * bw, h * bh);
      g.globalAlpha = p;
      g.fillStyle = d.c[0];
      g.fillRect(x, y, w, h);
      g.fillStyle = "rgba(0, 0, 0, .28)";
      bande(0.82, 0, 0.18, 1);
      g.fillStyle = d.c[1];
      if (d.titre) {
        g.save();
        g.translate(x + w / 2, y + h / 2);
        g.rotate(Math.PI / 2);
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.font = `800 ${Math.min(w * 0.7, (h * 1.9) / d.titre.length).toFixed(1)}px "Barlow Condensed", sans-serif`;
        g.fillText(d.titre, 0, 1);
        g.restore();
      } else if (d.motif === 0) { bande(0, 0.1, 1, 0.05); bande(0.35, 0.24, 0.28, 0.42); }
      else if (d.motif === 1) { bande(0, 0.78, 1, 0.13); bande(0.35, 0.12, 0.28, 0.5); }
      else if (d.motif === 2) {
        g.beginPath();
        g.arc(x + w / 2, y + h * 0.17, w * 0.28, 0, 7);
        g.fill();
        bande(0.38, 0.32, 0.22, 0.36);
      } else { bande(0, 0, 1, 0.2); bande(0.35, 0.3, 0.28, 0.45); }
    });
    g.globalAlpha = 1;
    if (compte.textContent !== String(poses)) compte.textContent = String(poses);
  }

  const viser = (e: PointerEvent) => {
    const r = toile.getBoundingClientRect();
    sx = e.clientX - r.left;
    sy = e.clientY - r.top;
  };
  for (const a of ["pointermove", "pointerdown"] as const) toile.addEventListener(a, viser);
  for (const a of ["pointerleave", "pointercancel"] as const) toile.addEventListener(a, () => { sx = sy = -1; });

  if (!calme()) {
    let onde = 0;
    boucle(toile, (dt) => {
      t += dt;
      onde += dt;
      // Sans personne, une vague passe sur une rangee, puis sur la suivante.
      const rang = Math.floor(onde / 3) % rangees, ox = ((onde % 3) / 2.3) * (L + 160) - 80;
      const k = 1 - Math.exp(-dt * 13);
      for (const d of dos) {
        const r = Math.round((d.y + 8) / hr) - 1, cx = d.x + d.w / 2;
        const but = sx < 0
          ? (r === rang ? Math.exp(-(((cx - ox) / 46) ** 2)) * 13 : 0)
          : (r === Math.floor(sy / hr) ? Math.exp(-(((cx - sx) / 40) ** 2)) * 24 : 0);
        d.leve += (but - d.leve) * k;
      }
      dessiner();
    });
  }
  const ro = new ResizeObserver(() => { if (toile.clientWidth !== L) placer(); });
  ro.observe(toile);
  surSortie(() => ro.disconnect());
  // La police des trois titres arrive parfois apres le premier dessin.
  void document.fonts.load('800 20px "Barlow Condensed"').then(() => { if (L) dessiner(); });

  return bloc("div", "tomes", toile,
    bloc("p", "tomes-mot", compte, el("span", undefined, dire(l,
      "tomes, à peu près. Trois ont leur nom sur le dos : ce sont mes préférés.",
      "volumes, more or less. Three have their name on the spine: those are my favourites."))));
}
