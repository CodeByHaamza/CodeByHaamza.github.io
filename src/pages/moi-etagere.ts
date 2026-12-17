// Mes mangas, avec leurs vraies couvertures. Chaque serie est un eventail : le
// doigt ou la souris ecarte les tomes, et celui qu'on vise se montre en entier.

import type { Langue } from "../contenu/donnees";
import { ETAGERE, PRESTIGE, SERIES, type Serie } from "../contenu/gouts";
import { arrivee, bloc, boucle, calme, dire, el, image, surSortie } from "../ui";

interface Eventail {
  n: HTMLElement; tomes: HTMLImageElement[]; x: number[];
  /** Le tome vise, ou -1. `t` : l'age de l'eventail, pour l'entree. */
  vise: number; face: number; tenu: boolean; L: number; w: number; t: number;
}

const fichier = (s: Serie, i: number): string =>
  `/img/gouts/tomes/${s.cle}-${String(i + (s.debut ?? 1)).padStart(2, "0")}.webp`;

/** Ou va chaque tome. Serres au repos ; sinon le vise se decouvre. */
function places(e: Eventail): number[] {
  const n = e.tomes.length, libre = e.L - e.w;
  if (n < 2) return [0];
  const egal = Math.min(libre / (n - 1), e.w + 8);
  const x = [0];
  const vu = e.vise < 0 ? e.face : e.vise;
  if (vu < 0 || egal > e.w * 0.9) {
    for (let i = 1; i < n; i++) x.push(i * egal);
    return x;
  }
  const grand = Math.min(e.w * 0.94, libre * 0.6);
  const reste = vu === n - 1 ? egal : (libre - grand) / Math.max(n - 2, 1);
  for (let i = 1; i < n; i++) x.push(x[i - 1] + (i - 1 === vu ? grand : reste));
  return x;
}

function eventail(s: Serie, l: Langue): { n: HTMLElement; e: Eventail } {
  const tas = el("div", "tas");
  const tomes = Array.from({ length: s.n }, (_, i) => {
    const im = image(fichier(s, i), "", 220, 338);
    im.draggable = false;
    tas.append(im);
    return im;
  });
  const combien = s.n > 1 ? dire(l, `${s.n} tomes`, `${s.n} volumes`) : dire(l, "1 tome", "1 volume");
  tas.setAttribute("role", "img");
  tas.setAttribute("aria-label", `${s.nom[l]}, ${combien}`);
  const n = bloc("figure", "eventail", tas,
    bloc("figcaption", "", el("strong", undefined, s.nom[l]), el("span", undefined, combien)));
  n.style.setProperty("--n", String(s.n - 1));
  const e: Eventail = { n: tas, tomes, x: tomes.map(() => 0), vise: -1, face: s.face ?? -1, tenu: false, L: 0, w: 0, t: arrivee() ? 0 : 9 };
  const viser = (ev: PointerEvent) => {
    const r = tas.getBoundingClientRect();
    e.tenu = true;
    e.vise = Math.max(0, Math.min(s.n - 1, Math.floor(((ev.clientX - r.left) / r.width) * s.n)));
  };
  for (const a of ["pointermove", "pointerdown"] as const) tas.addEventListener(a, viser);
  for (const a of ["pointerleave", "pointercancel"] as const) tas.addEventListener(a, () => { e.tenu = false; e.vise = -1; });
  return { n, e };
}

export function etagere(l: Langue): HTMLElement {
  const tout = SERIES.map((s) => eventail(s, l));
  const mur = bloc("div", "eventails", ...tout.map((x) => x.n));
  const prestige = bloc("figure", "eventail prestige",
    bloc("div", "", ...PRESTIGE.map((p) => image(`/img/gouts/tomes/${p.f}.webp`, "", p.l, p.h))),
    bloc("figcaption", "", el("strong", undefined, "Jujutsu Kaisen"), el("span", undefined, dire(l, "les coffrets de l'édition prestige", "the prestige edition boxes"))));
  mur.children[0].after(prestige);

  const poser = (e: Eventail, k: number) => {
    const but = places(e);
    e.tomes.forEach((im, i) => {
      e.x[i] += (but[i] - e.x[i]) * k;
      const haut = i === e.vise ? -10 : 0;
      im.style.transform = `translate3d(${e.x[i].toFixed(1)}px, ${haut}px, 0)`;
      im.classList.toggle("vise", i === e.vise);
    });
  };
  const mesurer = () => {
    for (const { e } of tout) {
      e.L = e.n.clientWidth;
      e.w = e.tomes[0].offsetWidth;
      if (calme() || e.t > 1) poser(e, 1);
    }
  };

  if (calme()) {
    for (const { e } of tout) for (const a of ["pointermove", "pointerdown", "pointerleave"] as const) e.n.addEventListener(a, () => poser(e, 1));
  } else {
    // Une boucle par eventail : elle dort quand il est hors de l'ecran.
    let tour = 0, depuis = 0;
    tout.forEach(({ e }, rang) => {
      boucle(e.n, (dt) => {
        e.t += dt;
        // A l'arrivee, les tomes sont en pile, puis ils s'etalent.
        if (e.t < 0.15 + (rang % 3) * 0.12) return;
        // Sans personne, quelqu'un feuillette tout seul, une serie apres l'autre.
        if (!e.tenu) {
          if (tour % tout.length === rang && e.tomes.length > 4 && e.t > 2.4) {
            depuis += dt;
            const i = Math.floor(depuis / 0.16);
            e.vise = i < e.tomes.length ? i : -1;
            if (i > e.tomes.length + 3) { depuis = 0; tour++; }
          } else e.vise = -1;
        }
        poser(e, 1 - Math.exp(-dt * 11));
      });
    });
    // Le tour passe aussi quand la serie suivante est courte ou hors de l'ecran.
    const id = window.setInterval(() => {
      const { e } = tout[tour % tout.length];
      const r = e.n.getBoundingClientRect();
      if (e.tenu || e.tomes.length <= 4 || r.bottom < 0 || r.top > window.innerHeight) { tour++; depuis = 0; }
    }, 400);
    surSortie(() => window.clearInterval(id));
  }
  const ro = new ResizeObserver(mesurer);
  ro.observe(mur);
  surSortie(() => ro.disconnect());

  const montres = SERIES.reduce((s, x) => s + x.n, 0);
  return bloc("div", "tomes",
    bloc("div", "gouts-tete",
      el("h3", undefined, dire(l, "Mon étagère", "My shelf")),
      bloc("p", "", el("strong", undefined, String(ETAGERE.tomes)), dire(l,
        ` tomes chez moi, ${ETAGERE.editions} éditions. En voilà ${montres}.`,
        ` volumes at home, ${ETAGERE.editions} editions. Here are ${montres}.`))),
    mur);
}
