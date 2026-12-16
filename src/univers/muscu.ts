// Suivi muscu : l'echelle de Mob a Toji, et sa porte. Le rang vaut le palier
// le plus bas, jamais la moyenne (src/lib/ranks.js). L'appli regarde cinq
// axes, la page garde les trois mouvements. Les valeurs de depart sont
// inventees : les miennes restent chez moi.

import type { Bi, Langue } from "../contenu/donnees";
import { bloc, calme, dire, el, image, surSortie } from "../ui";

interface Rang {
  id: string;
  nom: string;
  serie: string;
  c: string;
  mot: Bi;
  /** Couche, squat, souleve, en multiples du poids de corps. */
  seuils: [number, number, number];
  taille: [number, number];
  /** Ou est le visage, pour la vignette : largeur gardee et hauteur. */
  cadre: string;
}

const RANGS: Rang[] = [
  { id: "mob", nom: "Mob", serie: "Mob Psycho 100", c: "#5f5f69", seuils: [0, 0, 0], taille: [480, 640], cadre: "50% 12%", mot: { fr: "Le potentiel brut, pas encore réveillé.", en: "Raw potential, not awake yet." } },
  { id: "deku", nom: "Izuku Midoriya", serie: "My Hero Academia", c: "#2f7a40", seuils: [0.5, 0.75, 1], taille: [332, 564], cadre: "50% 0", mot: { fr: "Athlétique, sec. Le corps commence à répondre.", en: "Athletic, lean. The body starts to answer." } },
  { id: "eren", nom: "Eren Yeager", serie: "L'Attaque des Titans", c: "#74603a", seuils: [0.7, 1.1, 1.4], taille: [655, 900], cadre: "50% 0", mot: { fr: "Dense et fonctionnel. Le dos et les bras se dessinent.", en: "Dense and functional. Back and arms take shape." } },
  { id: "kenshiro", nom: "Kenshiro", serie: "Hokuto no Ken", c: "#2d6390", seuils: [0.9, 1.4, 1.75], taille: [435, 705], cadre: "50% 0", mot: { fr: "Chaque muscle visible. Sec, découpé.", en: "Every muscle visible. Lean, carved." } },
  { id: "guts", nom: "Guts", serie: "Berserk", c: "#8f6a12", seuils: [1.15, 1.75, 2.15], taille: [637, 900], cadre: "50% 0", mot: { fr: "Épais, large, brut. Le vrai début du gabarit.", en: "Thick, wide, raw. Where real size begins." } },
  { id: "toji", nom: "Toji Fushiguro", serie: "Jujutsu Kaisen", c: "#c81e28", seuils: [1.4, 2, 2.5], taille: [674, 900], cadre: "60% 30%", mot: { fr: "Massif et dessiné. Zéro énergie maudite, que du corps.", en: "Massive and defined. Zero cursed energy, all body." } },
  { id: "baki", nom: "Baki Hanma", serie: "Baki", c: "#8e3aa0", seuils: [1.7, 2.4, 3], taille: [720, 900], cadre: "50% 0", mot: { fr: "Au-delà de l'objectif. Densité absurde.", en: "Beyond the goal. Absurd density." } },
];

const AXES: { nom: Bi; max: number; depart: number }[] = [
  { nom: { fr: "Développé couché", en: "Bench press" }, max: 2, depart: 1.2 },
  { nom: { fr: "Squat", en: "Squat" }, max: 2.8, depart: 0.9 },
  { nom: { fr: "Soulevé de terre", en: "Deadlift" }, max: 3.4, depart: 1.8 },
];

const palier = (axe: number, v: number): number =>
  RANGS.reduce((haut, r, i) => (v >= r.seuils[axe] ? i : haut), 0);

export function signature(l: Langue): HTMLElement {
  const valeurs = AXES.map((a) => a.depart);
  let rang = -1;

  const portrait = el("div", "rang-portrait");
  const nom = el("strong", "rang-nom");
  const serie = el("span", "rang-serie");
  const mot = el("p", "rang-mot");
  const porte = el("p", "rang-porte");
  const annonce = bloc("div", "rang-annonce", nom, serie);
  annonce.setAttribute("role", "status");

  const echelle = el("ol", "rang-echelle");
  for (const r of RANGS) {
    const li = bloc("li", "", image(`/img/muscu/${r.id}.webp`, "", ...r.taille), el("span", undefined, r.nom.split(" ")[0]));
    li.style.setProperty("--c", r.c);
    li.style.setProperty("--cadre", r.cadre);
    echelle.append(li);
  }

  const reglages = AXES.map((a, i) => {
    const champ = el("input");
    champ.type = "range";
    champ.min = "0";
    champ.max = String(a.max);
    champ.step = "0.05";
    champ.value = String(a.depart);
    champ.id = `axe-${i}`;
    const v = el("output", "axe-valeur");
    v.htmlFor.add(champ.id);
    const niveau = el("span", "axe-rang");
    const nomAxe = el("label", undefined, a.nom[l]);
    nomAxe.htmlFor = champ.id;
    const n = bloc("div", "axe", nomAxe, v, champ, niveau);
    champ.addEventListener("input", () => { valeurs[i] = Number(champ.value); juger(); });
    return { n, v, niveau, champ };
  });

  function juger(): void {
    const paliers = valeurs.map((v, i) => palier(i, v));
    const bas = Math.min(...paliers);
    const r = RANGS[bas];
    reglages.forEach((x, i) => {
      const t = `${valeurs[i].toLocaleString(l === "fr" ? "fr-FR" : "en-US", { minimumFractionDigits: 2 })} ×`;
      x.v.textContent = t;
      x.champ.setAttribute("aria-valuetext", dire(l, `${t} le poids du corps`, `${t} bodyweight`));
      x.niveau.textContent = RANGS[paliers[i]].nom;
      x.n.style.setProperty("--c", RANGS[paliers[i]].c);
      x.n.classList.toggle("limite", paliers[i] === bas && bas < RANGS.length - 1);
    });
    const freins = AXES.filter((_, i) => paliers[i] === bas).map((a) => a.nom[l].toLowerCase());
    porte.textContent = bas === RANGS.length - 1
      ? dire(l, "Plus rien ne te retient. Va dormir.", "Nothing is holding you back. Go to sleep.")
      : freins.length === 3
        ? dire(l, "Tout avance ensemble. Continue.", "Everything moves together. Keep going.")
        : dire(l, `Ce qui te retient : ${freins.join(" et ")}.`, `What holds you back: ${freins.join(" and ")}.`);
    if (bas === rang) return;
    const monte = bas > rang;
    rang = bas;
    s.style.setProperty("--rang", r.c);
    nom.textContent = r.nom;
    serie.textContent = r.serie;
    mot.textContent = r.mot[l];
    const img = image(`/img/muscu/${r.id}.webp`, r.nom, ...r.taille);
    img.loading = "eager";
    portrait.replaceChildren(img);
    if (monte && !calme()) {
      const coup = el("span", "rang-coup", "ドン");
      coup.lang = "ja";
      coup.setAttribute("aria-hidden", "true");
      portrait.append(coup);
    }
    [...echelle.children].forEach((x, i) => {
      x.classList.toggle("atteint", i <= bas);
      x.classList.toggle("ici", i === bas);
    });
  }

  const s = bloc("section", "signature muscu",
    el("h2", undefined, dire(l, "Ton rang, c'est ton point faible", "Your rank is your weak spot")),
    el("p", "sous-titre", dire(l,
      "Trois curseurs, en multiples de ton poids. Le rang retenu est le plus bas des trois : un gros couché ne sauve pas un petit squat. Les valeurs de départ sont inventées.",
      "Three sliders, as multiples of your weight. The rank you get is the lowest of the three: a big bench does not save a small squat. The starting values are made up.")),
    bloc("div", "rang-planche",
      bloc("div", "rang-case", portrait, annonce),
      bloc("div", "rang-reglages", ...reglages.map((x) => x.n), porte, mot)),
    echelle);
  juger();
  return s;
}

/** Place (%), taille (px), duree (s), avance dans la boucle, hauteur (px). */
const ECLATS = [
  [4, 15, 3.4, 0.1, 260], [13, 8, 2.6, 0.55, 190], [24, 22, 4.2, 0.35, 330], [38, 10, 3, 0.8, 230],
  [55, 13, 3.7, 0.2, 300], [71, 9, 2.8, 0.65, 210], [82, 19, 4, 0.45, 280], [94, 11, 3.2, 0.9, 240],
];

export function decor(): HTMLElement {
  const gogo = el("span", "muscu-gogo");
  gogo.lang = "ja";
  [..."ゴゴゴ"].forEach((k, i) => {
    const lettre = el("i", undefined, k);
    lettre.style.setProperty("--i", String(i));
    gogo.append(lettre);
  });
  const eclats = el("span", "muscu-eclats");
  for (const [x, taille, duree, retard, haut] of ECLATS) {
    const e = el("i");
    e.style.cssText = `--x:${x}%;--t:${taille}px;--d:${duree}s;--r:${-retard};--h:${haut}px`;
    eclats.append(e);
  }
  const toji = image("/img/muscu/toji.webp", "", 674, 900, "muscu-toji");
  toji.loading = "eager";
  const d = bloc("div", "muscu-decor", el("span", "muscu-lignes"), eclats, toji, gogo);
  d.setAttribute("aria-hidden", "true");
  // Hors de l'ecran, la planche s'arrete.
  const io = new IntersectionObserver(([e]) => d.classList.toggle("dort", !e.isIntersecting));
  io.observe(d);
  surSortie(() => io.disconnect());
  return d;
}
