// ViscoCrowd : la relecture d'un vrai calcul du projet.
//
// public/img/visco/piscine.bin, petit boutiste :
//   u16 nombre d'instants, u16 nombre de personnes
//   i16 x, y de depart par personne        (unite : 2 cm)
//   u16 x 3 par personne : l'instant ou elle saisit le bord, marche sur la
//       plage, passe la porte
//   i8 dx, dy par instant et par personne  (unite : 2 cm)
// Un instant toutes les 0,2 s.

import type { Langue } from "../contenu/donnees";
import { bloc, boucle, bouton, calme, dire, el } from "../ui";

const PAS = 0.2;
const UNITE = 0.02;
const RAYON = 0.2;

interface Calcul {
  instants: number;
  gens: number;
  /** x, y en metres, a plat : [instant][personne][xy]. */
  xy: Float32Array;
  etapes: Uint16Array;
}

let enCache: Promise<Calcul> | null = null;

function charger(): Promise<Calcul> {
  enCache ??= fetch("/img/visco/piscine.bin").then(async (r) => {
    if (!r.ok) throw new Error(`piscine.bin : ${r.status}`);
    const tampon = await r.arrayBuffer();
    const [instants, gens] = new Uint16Array(tampon, 0, 2);
    const depart = new Int16Array(tampon, 4, gens * 2);
    const etapes = new Uint16Array(tampon, 4 + gens * 4, gens * 3);
    const ecarts = new Int8Array(tampon, 4 + gens * 10);
    const n = gens * 2;
    const cumul = Int32Array.from(depart);
    const xy = new Float32Array(instants * n);
    for (let i = 0; i < instants; i += 1) {
      for (let k = 0; k < n; k += 1) {
        if (i) cumul[k] += ecarts[(i - 1) * n + k];
        xy[i * n + k] = cumul[k] * UNITE;
      }
    }
    return { instants, gens, xy, etapes };
  }).catch((e) => {
    enCache = null;
    throw e;
  });
  return enCache;
}

/* Le plan, en metres : celui de experiments/piscine.yaml. */
const L_TOTAL = 49;
const H_TOTAL = 20.5;
const BASSIN = { x: 3, y: 4, l: 25, h: 12.5 };
const MUR = 48;
const PORTE = { y: 9.65, h: 1.2 };
const TEINTES = ["#5fd3e0", "#ffd166", "#ff8a5c"];

export function simulation(l: Langue, reduit = false): HTMLElement {
  const toile = el("canvas", "visco-toile");
  toile.setAttribute("role", "img");
  toile.setAttribute("aria-label", dire(l,
    "Vue de dessus : cent personnes quittent un bassin et passent une seule porte, à droite",
    "Top view: a hundred people leave a pool and go through a single door, on the right"));
  const ctx = toile.getContext("2d")!;
  const chrono = el("strong", "visco-chrono", "0,0 s");
  const comptes = [el("b"), el("b"), el("b"), el("b")];
  const piste = el("input", "visco-piste");
  piste.type = "range";
  piste.min = "0";
  piste.step = "0.2";
  piste.value = "0";
  piste.setAttribute("aria-label", dire(l, "Temps de la simulation", "Simulation time"));

  let calcul: Calcul | null = null;
  let t = 0;
  let joue = !calme();
  let vitesse = 2;
  let attente = 0;

  const lire = bouton("", "visco-bouton", () => {
    if (calcul && t >= fin()) t = 0;
    joue = !joue;
    etiquette();
  });
  const rythme = bouton("×2", "visco-bouton", () => {
    vitesse = vitesse === 1 ? 2 : vitesse === 2 ? 4 : 1;
    rythme.textContent = `×${vitesse}`;
  });
  rythme.title = dire(l, "Vitesse", "Speed");
  const etiquette = () => {
    lire.textContent = joue ? dire(l, "Pause", "Pause") : dire(l, "Lecture", "Play");
  };
  etiquette();

  const fin = () => (calcul ? (calcul.instants - 1) * PAS : 0);

  function taille(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(toile.clientWidth * dpr);
    const h = Math.round(w * (H_TOTAL / L_TOTAL));
    if (w && (toile.width !== w || toile.height !== h)) {
      toile.width = w;
      toile.height = h;
    }
  }

  function dessiner(): void {
    taille();
    const e = toile.width / L_TOTAL;
    // L'axe y du projet monte, celui de l'ecran descend.
    const Y = (y: number) => (H_TOTAL - y) * e;
    ctx.clearRect(0, 0, toile.width, toile.height);

    ctx.fillStyle = "rgba(95, 211, 224, .07)";
    ctx.fillRect((BASSIN.x - 3) * e, Y(BASSIN.y + BASSIN.h + 3), (BASSIN.l + 6) * e, (BASSIN.h + 6) * e);
    ctx.fillStyle = "#0e4457";
    ctx.fillRect(BASSIN.x * e, Y(BASSIN.y + BASSIN.h), BASSIN.l * e, BASSIN.h * e);
    ctx.strokeStyle = "rgba(95, 211, 224, .75)";
    ctx.lineWidth = Math.max(1, e * 0.08);
    ctx.strokeRect(BASSIN.x * e, Y(BASSIN.y + BASSIN.h), BASSIN.l * e, BASSIN.h * e);
    // Les echelles, a 90 % de la longueur, en haut et en bas.
    ctx.fillStyle = "#d7f6fa";
    for (const y of [BASSIN.y, BASSIN.y + BASSIN.h]) {
      ctx.fillRect((BASSIN.x + BASSIN.l * 0.9 - 0.25) * e, Y(y) - 0.12 * e, 0.5 * e, 0.24 * e);
    }
    ctx.strokeStyle = "rgba(230, 240, 244, .5)";
    ctx.beginPath();
    ctx.moveTo(MUR * e, Y(PORTE.y + PORTE.h));
    ctx.lineTo(MUR * e, 1);
    ctx.lineTo(1, 1);
    ctx.lineTo(1, toile.height - 1);
    ctx.lineTo(MUR * e, toile.height - 1);
    ctx.lineTo(MUR * e, Y(PORTE.y));
    ctx.stroke();

    if (!calcul) return;
    const { xy, gens, etapes } = calcul;
    const f = Math.min(t / PAS, calcul.instants - 1);
    const i = Math.floor(f);
    const j = Math.min(i + 1, calcul.instants - 1);
    const a = f - i;
    const n = [0, 0, 0, 0];
    for (let k = 0; k < gens; k += 1) {
      const [bord, plage, dehors] = [etapes[k * 3], etapes[k * 3 + 1], etapes[k * 3 + 2]];
      const etat = f >= dehors ? 3 : f >= plage ? 2 : f >= bord ? 1 : 0;
      n[etat] += 1;
      if (etat === 3) continue;
      const p = (i * gens + k) * 2;
      const q = (j * gens + k) * 2;
      const x = xy[p] + (xy[q] - xy[p]) * a;
      const y = xy[p + 1] + (xy[q + 1] - xy[p + 1]) * a;
      ctx.fillStyle = TEINTES[etat];
      ctx.beginPath();
      // Un peu plus gros que nature, sinon on ne voit rien sur telephone.
      ctx.arc(x * e, Y(y), RAYON * 1.35 * e, 0, Math.PI * 2);
      ctx.fill();
    }
    comptes.forEach((c, m) => { c.textContent = String(n[m]); });
    chrono.textContent = `${t.toLocaleString(l === "fr" ? "fr-FR" : "en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} s`;
    piste.value = String(t);
  }

  piste.addEventListener("input", () => {
    t = Number(piste.value);
    joue = false;
    etiquette();
    dessiner();
  });

  boucle(toile, (dt) => {
    if (joue && calcul) {
      if (t >= fin()) {
        // On laisse la salle vide un instant avant de recommencer.
        attente += dt;
        if (attente > 2) { t = 0; attente = 0; }
      } else {
        t = Math.min(t + dt * vitesse, fin());
      }
    }
    dessiner();
  });

  charger().then((c) => {
    calcul = c;
    piste.max = String((c.instants - 1) * PAS);
  }).catch(() => {
    chrono.textContent = dire(l, "Le calcul n'a pas pu être chargé.", "The run could not be loaded.");
  });

  const noms = [
    dire(l, "dans l'eau", "in the water"), dire(l, "au bord", "at the edge"),
    dire(l, "sur le carrelage", "on the tiles"), dire(l, "dehors", "outside"),
  ];
  const legende = el("ul", "visco-comptes");
  noms.forEach((x, i) => {
    const li = bloc("li", "", comptes[i], el("span", undefined, x));
    li.style.setProperty("--c", TEINTES[i] ?? "#e6f0f4");
    legende.append(li);
  });

  return bloc("div", "visco-bloc",
    toile,
    bloc("div", "visco-barre", chrono, lire, rythme, reduit ? null : piste),
    legende);
}

export function signature(l: Langue): HTMLElement {
  return bloc("section", "signature",
    el("h2", undefined, dire(l, "Regarde la foule sortir", "Watch the crowd get out")),
    el("p", "sous-titre", dire(l,
      "Un calcul du projet, rejoué tel quel. Tire sur la barre pour revenir en arrière.",
      "A run of the project, replayed as is. Drag the bar to go back in time.")),
    simulation(l));
}
