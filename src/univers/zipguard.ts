// ZipGuard : trois colis a ouvrir, avec ou sans le garde. Tout est simule,
// aucune archive n'est fabriquee ni proposee : c'est la regle du depot. Les
// seuils et la forme du rapport sont ceux de l'outil.

import type { Langue } from "../contenu/donnees";
import { bloc, boucle, bouton, calme, dire, el } from "../ui";

interface Colis {
  nom: string;
  /** Ce que le fichier pese, et ce qu'il contient vraiment, en octets. */
  pese: number;
  vrai: number;
  texte: [string, string];
  /** Pourquoi ZipGuard refuse. Vide : l'archive est sure. */
  refus?: [string, string];
  /** Ou le garde coupe, en octets sortis. */
  arret: number;
  ratio: number;
  imbrique: number;
}

const Mo = 1_000_000;
const Go = 1_000_000_000;
const PLAFOND = 100;

const COLIS: Colis[] = [
  { nom: "rapport.zip", pese: 4.8 * Mo, vrai: 12 * Mo, arret: 12 * Mo, ratio: 2.5, imbrique: 0, texte: ["Un rapport et ses photos", "A report and its photos"] },
  { nom: "facture.zip", pese: 3000, vrai: 10 * Go, arret: 300_000, ratio: 100, imbrique: 0, texte: ["Trois petits Ko, rien à voir", "Just 3 KB, nothing to see"], refus: ["Ratio de compression anormal : plus de 100x.", "Abnormal compression ratio: over 100x."] },
  { nom: "notes.zip", pese: 40_000, vrai: 6 * Go, arret: 2 * Mo, ratio: 1, imbrique: 1, texte: ["Deux fichiers texte, dit-elle", "Two text files, it says"], refus: ["Archive imbriquée dangereuse : notes.txt est une archive, ratio 1027x.", "Dangerous nested archive: notes.txt is an archive, ratio 1027x."] },
];

/** Les huit garde-fous du depot, dans l'ordre de sa documentation. */
const GARDES: [string, string][] = [
  ["Taille totale une fois ouverte", "Total size once open"],
  ["Taille de chaque fichier", "Size of each file"],
  ["Ratio de compression", "Compression ratio"],
  ["Nombre de fichiers", "Number of files"],
  ["Archives dans l'archive", "Archives inside the archive"],
  ["Temps passé à les ouvrir", "Effort spent opening those"],
  ["Octets vraiment écrits", "Bytes actually written"],
  ["Place libre sur le disque", "Free space on the disk"],
];

const C = 60;
const R = 22;

export function signature(l: Langue): HTMLElement {
  const n = l === "fr" ? 0 : 1;
  const poids = (o: number): string => {
    const u = l === "fr" ? ["o", "Ko", "Mo", "Go"] : ["B", "KB", "MB", "GB"];
    let i = 0;
    while (o >= 1000 && i < 3) { o /= 1000; i += 1; }
    return `${o.toLocaleString(l === "fr" ? "fr-FR" : "en-US", { maximumFractionDigits: o < 10 && i ? 1 : 0 })} ${u[i]}`;
  };

  let garde = true;
  let cours: Colis | null = null;
  let sorti = 0;
  let temps = 0;

  const toile = el("canvas", "zip-disque");
  toile.width = C * 14;
  toile.height = R * 14;
  toile.setAttribute("role", "img");
  toile.setAttribute("aria-label", dire(l, "Le disque, qui se remplit", "The disk filling up"));
  const ctx = toile.getContext("2d")!;
  // L'ordre de remplissage : melange, mais toujours le meme.
  const ordre = Array.from({ length: C * R }, (_, i) => i).sort((a, b) => ((a * 7919) % 1327) - ((b * 7919) % 1327));

  const compteur = el("strong", "zip-compteur", poids(0));
  const rapport = el("div", "zip-rapport");
  rapport.setAttribute("role", "status");

  function peindre(part: number, rouge: boolean): void {
    ctx.fillStyle = "#14120a";
    ctx.fillRect(0, 0, toile.width, toile.height);
    const combien = Math.round(part * ordre.length);
    for (let k = 0; k < ordre.length; k += 1) {
      const i = ordre[k];
      ctx.fillStyle = k < combien ? (rouge && k % 5 === 0 ? "#ff5a36" : "#ffd21f") : "#26230f";
      ctx.fillRect((i % C) * 14 + 1, Math.floor(i / C) * 14 + 1, 12, 12);
    }
  }

  const ligne = (nom: string, v: string) => bloc("div", "", el("dt", undefined, nom), el("dd", undefined, v));
  function conclure(c: Colis): void {
    const refuse = garde && c.refus;
    const plein = !garde && c.vrai > Go;
    rapport.className = `zip-rapport ${refuse || plein ? "danger" : "sure"}`;
    const tampon = refuse ? dire(l, "Dangereuse", "Dangerous") : plein ? dire(l, "Disque plein", "Disk full") : dire(l, "Sûre", "Safe");
    const suite = refuse
      ? bloc("p", "", c.refus![n], " ", dire(l, `Arrêt après ${poids(sorti)}, sans rien écrire sur le disque.`, `Stopped after ${poids(sorti)}, nothing written to disk.`))
      : plein
        ? el("p", undefined, dire(l, `${poids(c.pese)} au départ, ${poids(c.vrai)} à l'arrivée. Sans garde, personne n'a regardé.`, `${poids(c.pese)} going in, ${poids(c.vrai)} coming out. With no guard, nobody checked.`))
        : el("p", undefined, dire(l, "Elle contient ce qu'elle annonce. On peut l'ouvrir.", "It holds what it claims. You can open it."));
    rapport.replaceChildren(
      el("strong", "zip-tampon", tampon),
      bloc("dl", "",
        ligne(dire(l, "archive", "archive"), c.nom),
        ligne(dire(l, "pèse", "weighs"), poids(c.pese)),
        ligne(dire(l, "ratio", "ratio"), garde ? `${c.ratio.toLocaleString(l === "fr" ? "fr-FR" : "en-US")}x / ${PLAFOND}x` : dire(l, "pas mesuré", "not measured")),
        ligne(dire(l, "imbriquées", "nested"), garde ? String(c.imbrique) : dire(l, "pas regardé", "not checked"))),
      suite);
    cours = null;
    s.classList.toggle("plein", plein);
  }

  /** Ce qui a le droit de sortir : tout, ou jusqu'au seuil. */
  const limite = (c: Colis) => (garde ? c.arret : c.vrai);
  const montrer = () => {
    compteur.textContent = poids(sorti);
    peindre(Math.min(1, sorti / (10 * Go)) ** 0.45, sorti > Go);
  };

  function ouvrirColis(c: Colis, i: number): void {
    [...tapis.children].forEach((x, j) => x.classList.toggle("ouvert", i === j));
    s.classList.remove("plein");
    cours = c;
    sorti = 0;
    temps = 0;
    rapport.className = "zip-rapport";
    rapport.replaceChildren(el("p", undefined, garde
      ? dire(l, "Je compte pendant que ça sort...", "Counting while it comes out...")
      : dire(l, "Ouverture, les yeux fermés...", "Opening it, eyes closed...")));
    if (calme()) { sorti = limite(c); montrer(); conclure(c); }
  }

  const tapis = el("div", "zip-tapis");
  COLIS.forEach((c, i) => {
    const b = bouton("", "zip-colis", () => ouvrirColis(c, i));
    b.append(el("strong", undefined, c.nom), el("span", "zip-poids", poids(c.pese)), el("span", undefined, c.texte[n]));
    tapis.append(b);
  });

  const inter = el("input");
  inter.type = "checkbox";
  inter.checked = true;
  inter.setAttribute("role", "switch");
  inter.addEventListener("change", () => {
    garde = inter.checked;
    nomGarde.textContent = garde ? dire(l, "ZipGuard est là", "ZipGuard is on") : dire(l, "Sans garde", "No guard");
  });
  const nomGarde = el("span", undefined, dire(l, "ZipGuard est là", "ZipGuard is on"));
  const bascule = bloc("label", "zip-garde", inter, nomGarde);

  const s = bloc("section", "signature zip",
    el("h2", undefined, dire(l, "Trois colis. Tu ouvres lequel ?", "Three parcels. Which one do you open?")),
    el("p", "sous-titre", dire(l,
      "Ouvre, regarde ce qui sort. Puis renvoie le garde chez lui, et recommence.",
      "Open one, watch what comes out. Then send the guard home, and do it again.")),
    bascule, tapis,
    bloc("div", "zip-quai",
      bloc("div", "zip-sortie", bloc("p", "", dire(l, "Sorti de l'archive : ", "Out of the archive: "), compteur), toile),
      rapport));
  rapport.append(
    el("h3", undefined, dire(l, "Ce que le garde regarde", "What the guard checks")),
    bloc("ol", "zip-gardes", ...GARDES.map((g) => el("li", undefined, g[n]))),
    el("p", undefined, dire(l, "Ici tout est simulé, aucune archive n'est créée.", "Everything here is simulated, no archive is created.")));
  peindre(0, false);

  boucle(toile, (dt) => {
    if (!cours) return;
    const c = cours;
    temps += dt;
    const fin = limite(c);
    // Une croissance qui s'emballe : c'est ce que fait une vraie.
    const p = Math.min(1, temps / (c.vrai > Go && !garde ? 3.4 : 1.5));
    sorti = c.pese + (fin - c.pese) * p ** 4;
    montrer();
    if (p >= 1) { sorti = fin; montrer(); conclure(c); }
  });
  return s;
}

/** Un colis minuscule, qui gonfle contre ses sangles. */
export function decor(l: Langue): HTMLElement {
  const d = bloc("div", "zip-caisse", el("span", "zip-sangle"), el("b", undefined, dire(l, "3 Ko", "3 KB")), el("i", undefined, dire(l, "10 Go", "10 GB")));
  d.setAttribute("aria-hidden", "true");
  return d;
}
