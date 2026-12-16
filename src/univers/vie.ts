// Le jeu de la vie. La meme regle que le projet en C (B3/S23), ses cinq
// motifs (patterns/*.cells), et ses deux sortes de bords. En haut de page,
// le titre est ecrit en cellules, puis il se met a vivre.

import type { Langue } from "../contenu/donnees";
import { bloc, boucle, bouton, calme, dire, el } from "../ui";

class Grille {
  readonly c: number;
  readonly r: number;
  g: Uint8Array;
  generation = 0;
  /** Les bords se rejoignent : ce qui sort a droite revient a gauche. */
  anneau = true;

  constructor(c: number, r: number) {
    this.c = c;
    this.r = r;
    this.g = new Uint8Array(c * r);
  }

  vider(): void {
    this.g.fill(0);
    this.generation = 0;
  }

  poser(motif: readonly string[], x0: number, y0: number): void {
    motif.forEach((ligne, y) => [...ligne].forEach((k, x) => {
      const X = x0 + x;
      const Y = y0 + y;
      if (k === "O" && X >= 0 && Y >= 0 && X < this.c && Y < this.r) this.g[Y * this.c + X] = 1;
    }));
  }

  /** Au milieu de la grille. */
  centrer(motif: readonly string[]): void {
    const l = Math.max(...motif.map((m) => m.length));
    this.poser(motif, Math.floor((this.c - l) / 2), Math.floor((this.r - motif.length) / 2));
  }

  avancer(): void {
    const { c, r, g, anneau } = this;
    const s = new Uint8Array(c * r);
    for (let y = 0; y < r; y += 1) {
      for (let x = 0; x < c; x += 1) {
        let v = 0;
        for (let dy = -1; dy <= 1; dy += 1) {
          for (let dx = -1; dx <= 1; dx += 1) {
            if (!dx && !dy) continue;
            const X = x + dx;
            const Y = y + dy;
            if (anneau) v += g[((Y + r) % r) * c + ((X + c) % c)];
            else if (X >= 0 && Y >= 0 && X < c && Y < r) v += g[Y * c + X];
          }
        }
        s[y * c + x] = v === 3 || (v === 2 && g[y * c + x]) ? 1 : 0;
      }
    }
    this.g = s;
    this.generation += 1;
  }

  vivantes(): number {
    return this.g.reduce((a, b) => a + b, 0);
  }

  /** `trace` garde la lueur des cellules mortes, comme un vieil ecran. */
  dessiner(ctx: CanvasRenderingContext2D, pas: number, trace: Float32Array): void {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    const bord = Math.max(1, pas * 0.12);
    for (let i = 0; i < this.g.length; i += 1) {
      trace[i] = this.g[i] ? 1 : trace[i] * 0.86;
      if (trace[i] < 0.04) continue;
      ctx.fillStyle = this.g[i] ? "#7cfc9a" : `rgba(38, 190, 92, ${trace[i] * 0.5})`;
      ctx.fillRect((i % this.c) * pas + bord, Math.floor(i / this.c) * pas + bord, pas - bord * 2, pas - bord * 2);
    }
  }
}

/* ------------------------------------------------------ le titre */

const LETTRES: Record<string, string[]> = {
  L: ["O....", "O....", "O....", "O....", "O....", "O....", "OOOOO"],
  E: ["OOOOO", "O....", "O....", "OOOO.", "O....", "O....", "OOOOO"],
  J: ["..OOO", "...O.", "...O.", "...O.", "...O.", "O..O.", ".OO.."],
  U: ["O...O", "O...O", "O...O", "O...O", "O...O", "O...O", ".OOO."],
  D: ["OOOO.", "O...O", "O...O", "O...O", "O...O", "O...O", "OOOO."],
  A: [".OOO.", "O...O", "O...O", "OOOOO", "O...O", "O...O", "O...O"],
  V: ["O...O", "O...O", "O...O", "O...O", "O...O", ".O.O.", "..O.."],
  I: ["OOO", ".O.", ".O.", ".O.", ".O.", ".O.", "OOO"],
};
const ecrire = (mot: string): string[] => Array.from({ length: 7 }, (_, y) =>
  [...mot].map((k) => (LETTRES[k] ?? Array(7).fill("..."))[y]).join("."));

/** Le bandeau : le titre en cellules, qui se defait en vivant puis revient. */
export function decor(): HTMLElement {
  const toile = el("canvas", "vie-titre");
  toile.setAttribute("aria-hidden", "true");
  const boite = bloc("div", "vie-bandeau", toile);
  const ctx = toile.getContext("2d")!;
  let grille = new Grille(1, 1);
  let trace = new Float32Array(1);
  let pas = 1;
  let age = 0;
  let cumul = 0;
  let taille = "";

  function composer(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const l = boite.clientWidth;
    const h = boite.clientHeight;
    // Une ligne s'il y a la place, trois sinon.
    const uneLigne = l > 640;
    const lignes = uneLigne ? ["LE JEU DE LA VIE"] : ["LE JEU", "DE LA", "VIE"];
    const motifs = lignes.map(ecrire);
    const large = Math.max(...motifs.map((m) => m[0].length)) + 8;
    pas = Math.max(3, Math.floor(l / large));
    const c = Math.ceil(l / pas);
    const r = Math.ceil(h / pas);
    toile.width = Math.round(c * pas * dpr);
    toile.height = Math.round(r * pas * dpr);
    toile.style.width = `${c * pas}px`;
    toile.style.height = `${r * pas}px`;
    grille = new Grille(c, r);
    trace = new Float32Array(c * r);
    let y = Math.max(2, Math.floor((r - motifs.length * 10 + 3) / 2));
    for (const m of motifs) {
      grille.poser(m, uneLigne ? Math.floor((c - m[0].length) / 2) : 3, y);
      y += 10;
    }
    pas *= dpr;
    age = 0;
  }

  boucle(boite, (dt) => {
    const t = `${boite.clientWidth}x${boite.clientHeight}`;
    if (t !== taille) { taille = t; composer(); }
    age += dt;
    cumul += dt;
    if (!calme() && age > 2.6 && cumul > 0.1) { cumul = 0; grille.avancer(); }
    if (age > 13) composer();
    grille.dessiner(ctx, pas, trace);
  });
  return boite;
}

/* --------------------------------------------------- la grille */

const MOTIFS: { nom: [string, string]; m: string[] }[] = [
  { nom: ["Planeur", "Glider"], m: [".O.", "..O", "OOO"] },
  { nom: ["Pulsar", "Pulsar"], m: ["..OOO...OOO..", ".............", "O....O.O....O", "O....O.O....O", "O....O.O....O", "..OOO...OOO..", ".............", "..OOO...OOO..", "O....O.O....O", "O....O.O....O", "O....O.O....O", ".............", "..OOO...OOO.."] },
  { nom: ["Pentadécathlon", "Pentadecathlon"], m: ["..O....O..", "OO.OOOO.OO", "..O....O.."] },
  { nom: ["R-pentomino", "R-pentomino"], m: [".OO", "OO.", ".O."] },
  { nom: ["Canon de Gosper", "Gosper gun"], m: ["........................O...........", "......................O.O...........", "............OO......OO............OO", "...........O...O....OO............OO", "OO........O.....O...OO..............", "OO........O...O.OO....O.O...........", "..........O.....O.......O...........", "...........O...O....................", "............OO......................"] },
];

export function signature(l: Langue): HTMLElement {
  const n = l === "fr" ? 0 : 1;
  // Moins de cases sur un telephone, pour pouvoir les viser du doigt.
  const petit = window.innerWidth < 640;
  const C = petit ? 48 : 96;
  const R = petit ? 40 : 46;
  const PAS = petit ? 20 : 12;
  const grille = new Grille(C, R);
  const trace = new Float32Array(C * R);
  const toile = el("canvas", "vie-toile");
  toile.width = C * PAS;
  toile.height = R * PAS;
  toile.setAttribute("role", "img");
  toile.setAttribute("aria-label", dire(l, "Le jeu de la vie, clique pour dessiner des cellules", "Game of Life, click to draw cells"));
  const ctx = toile.getContext("2d")!;
  const gen = el("p", "vie-gen");
  let joue = !calme();
  let cumul = 0;

  boucle(toile, (dt) => {
    cumul += dt;
    if (joue && cumul > 0.08) { cumul = 0; grille.avancer(); }
    grille.dessiner(ctx, PAS, trace);
    const v = grille.vivantes();
    gen.textContent = dire(l, `génération ${grille.generation}, ${v} cellules`, `generation ${grille.generation}, ${v} cells`);
  });

  const peindre = (ev: PointerEvent) => {
    const r = toile.getBoundingClientRect();
    const x = Math.floor(((ev.clientX - r.left) / r.width) * C);
    const y = Math.floor(((ev.clientY - r.top) / r.height) * R);
    if (x >= 0 && y >= 0 && x < C && y < R) grille.g[y * C + x] = 1;
  };
  toile.addEventListener("pointerdown", peindre);
  toile.addEventListener("pointermove", (ev) => { if (ev.buttons) peindre(ev); });

  const nomMarche = () => (joue ? "Pause" : dire(l, "Lecture", "Play"));
  const marche = bouton(nomMarche(), "vie-touche", () => { joue = !joue; marche.textContent = nomMarche(); });
  const semer = () => {
    grille.vider();
    grille.g = Uint8Array.from({ length: C * R }, () => (Math.random() < 0.22 ? 1 : 0));
  };
  const bords = bouton("", "vie-touche", () => { grille.anneau = !grille.anneau; nommerBords(); });
  const nommerBords = () => {
    bords.textContent = grille.anneau ? dire(l, "Bords rejoints", "Edges joined") : dire(l, "Bords fermés", "Edges closed");
  };
  nommerBords();

  const motifs = el("div", "vie-motifs");
  for (const m of MOTIFS) {
    const b = bouton("", "vie-motif", () => { grille.vider(); grille.centrer(m.m); });
    const large = Math.max(...m.m.map((x) => x.length));
    const mini = el("canvas");
    mini.width = (large + 2) * 4;
    mini.height = (m.m.length + 2) * 4;
    const c2 = mini.getContext("2d")!;
    c2.fillStyle = "#7cfc9a";
    m.m.forEach((ligne, y) => [...ligne].forEach((k, x) => { if (k === "O") c2.fillRect((x + 1) * 4, (y + 1) * 4, 3, 3); }));
    mini.setAttribute("aria-hidden", "true");
    b.append(mini, el("span", undefined, m.nom[n]));
    motifs.append(b);
  }
  grille.centrer(MOTIFS[4].m);

  return bloc("section", "signature vie",
    el("h2", undefined, dire(l, "Dessine, puis laisse faire", "Draw, then let go")),
    el("p", "sous-titre", dire(l,
      "Une cellule naît avec trois voisines, survit avec deux ou trois. C'est tout. Les cinq motifs sont ceux du projet en C.",
      "A cell is born with three neighbours and survives with two or three. That is all. The five patterns are the ones from the C project.")),
    motifs,
    bloc("div", "vie-ecran", toile),
    bloc("div", "vie-barre", marche,
      bouton(dire(l, "Une étape", "One step"), "vie-touche", () => grille.avancer()), bords,
      bouton(dire(l, "Semer au hasard", "Random seed"), "vie-touche", semer),
      bouton(dire(l, "Tout effacer", "Clear"), "vie-touche", () => grille.vider()), gen));
}
