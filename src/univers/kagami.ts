// Kagami : l'entrainement aux signes, a la souris. La vraie reconnaissance
// par camera est dans la demo ; ici on apprend la suite.

import type { Bi, Langue } from "../contenu/donnees";
import { bloc, bouton, calme, dire, el, image, lien, surSortie } from "../ui";

const SIGNES: [string, string, Bi][] = [
  ["rat", "子", { fr: "Rat", en: "Rat" }],
  ["boeuf", "丑", { fr: "Bœuf", en: "Ox" }],
  ["tigre", "寅", { fr: "Tigre", en: "Tiger" }],
  ["lievre", "卯", { fr: "Lièvre", en: "Hare" }],
  ["dragon", "辰", { fr: "Dragon", en: "Dragon" }],
  ["serpent", "巳", { fr: "Serpent", en: "Snake" }],
  ["cheval", "午", { fr: "Cheval", en: "Horse" }],
  ["belier", "未", { fr: "Bélier", en: "Ram" }],
  ["singe", "申", { fr: "Singe", en: "Monkey" }],
  ["oiseau", "酉", { fr: "Oiseau", en: "Bird" }],
  ["chien", "戌", { fr: "Chien", en: "Dog" }],
  ["sanglier", "亥", { fr: "Sanglier", en: "Boar" }],
];

/** La suite de la boule de feu, comme dans le jeu. */
const SUITE = ["serpent", "belier", "singe", "sanglier", "cheval", "tigre"];

const nomDe = (id: string, l: Langue) => SIGNES.find((s) => s[0] === id)![2][l];

/** La boule de feu : des braises qui montent, sur un canvas. */
function embraser(toile: HTMLCanvasElement): void {
  const ctx = toile.getContext("2d")!;
  toile.width = toile.clientWidth;
  toile.height = toile.clientHeight;
  const { width: w, height: h } = toile;
  const braises = Array.from({ length: 220 }, () => {
    const a = Math.random() * Math.PI * 2;
    const f = 60 + Math.random() * 460;
    return { x: w / 2, y: h * 0.55, vx: Math.cos(a) * f, vy: Math.sin(a) * f * 0.6 - 60, r: 6 + Math.random() * 34, vie: 0.5 + Math.random() * 0.9 };
  });
  let avant = performance.now();
  let id = 0;
  const pas = (t: number) => {
    const dt = Math.min((t - avant) / 1000, 0.05);
    avant = t;
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";
    let reste = false;
    for (const b of braises) {
      b.vie -= dt;
      if (b.vie <= 0) continue;
      reste = true;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.vy -= 260 * dt;
      const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
      const o = Math.min(b.vie, 1);
      g.addColorStop(0, `rgba(255, 226, 150, ${o})`);
      g.addColorStop(0.4, `rgba(255, 122, 24, ${o * 0.7})`);
      g.addColorStop(1, "rgba(180, 20, 0, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(b.x - b.r, b.y - b.r, b.r * 2, b.r * 2);
    }
    if (reste) id = requestAnimationFrame(pas);
    else ctx.clearRect(0, 0, w, h);
  };
  id = requestAnimationFrame(pas);
  surSortie(() => cancelAnimationFrame(id));
}

export function signature(l: Langue): HTMLElement {
  const suite = el("ol", "kagami-suite");
  const etat = el("p", "kagami-etat");
  etat.setAttribute("role", "status");
  const grille = el("div", "kagami-grille");
  const feu = el("canvas", "kagami-feu");
  feu.setAttribute("aria-hidden", "true");
  let rang = 0;
  let debut = 0;

  const majSuite = () => {
    [...suite.children].forEach((li, i) => {
      li.className = i < rang ? "fait" : i === rang ? "attendu" : "";
    });
  };
  const inviter = () => {
    etat.textContent = dire(l,
      `Signe ${rang + 1} sur ${SUITE.length} : ${nomDe(SUITE[rang], l)}.`,
      `Sign ${rang + 1} of ${SUITE.length}: ${nomDe(SUITE[rang], l)}.`);
  };

  function signer(id: string, b: HTMLButtonElement): void {
    if (rang >= SUITE.length) recommencer();
    if (id !== SUITE[rang]) {
      b.classList.remove("rate");
      void b.offsetWidth;
      b.classList.add("rate");
      rang = 0;
      majSuite();
      etat.textContent = dire(l,
        `Raté, c'était ${nomDe(SUITE[0], l)} d'abord. On reprend.`,
        `Missed. It starts with ${nomDe(SUITE[0], l)}. Again.`);
      return;
    }
    if (rang === 0) debut = performance.now();
    rang += 1;
    majSuite();
    if (rang < SUITE.length) {
      inviter();
      return;
    }
    const s = ((performance.now() - debut) / 1000).toLocaleString(l === "fr" ? "fr-FR" : "en-US", { maximumFractionDigits: 1 });
    etat.textContent = dire(l, `Boule de feu suprême, en ${s} s.`, `Great Fireball, in ${s} s.`);
    if (!calme()) embraser(feu);
  }
  function recommencer(): void {
    rang = 0;
    majSuite();
    inviter();
  }

  for (const id of SUITE) {
    const [, kanji] = SIGNES.find((s) => s[0] === id)!;
    const k = el("span", "kanji", kanji);
    k.lang = "ja";
    suite.append(bloc("li", "", k, el("span", undefined, nomDe(id, l))));
  }
  for (const [id, kanji, n] of SIGNES) {
    const b = bouton("", "kagami-signe", () => signer(id, b));
    const k = el("span", "kanji", kanji);
    k.lang = "ja";
    k.setAttribute("aria-hidden", "true");
    b.append(image(`/img/kagami/${id}.webp`, "", 256, 256), k, el("span", "kagami-nom", n[l]));
    grille.append(b);
  }
  recommencer();

  return bloc("section", "signature kagami-signature",
    el("h2", undefined, dire(l, "Lance la boule de feu", "Cast the fireball")),
    el("p", "sous-titre", dire(l,
      "Six signes, dans l'ordre. Ici tu cliques ; dans l'application, c'est ta caméra qui regarde tes mains.",
      "Six signs, in order. Here you click; in the app, your camera watches your hands.")),
    suite, etat, grille, feu,
    lien("https://codebyhaamza.github.io/kagami/", dire(l, "Le faire pour de vrai, avec la caméra", "Do it for real, with the camera"), "btn btn-plein"));
}

export function galerie(l: Langue): HTMLElement {
  return bloc("section", "galerie",
    bloc("figure", "",
      image("/img/kagami/accueil.webp", dire(l, "L'écran d'accueil de Kagami", "Kagami's home screen"), 840, 490),
      el("figcaption", undefined, dire(l, "L'application s'installe et marche sans connexion.", "The app installs and works offline."))));
}
