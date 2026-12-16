// Briques communes aux pages : fabrique d'elements, navigation, pied,
// apparition au defilement, et le menage quand on quitte une page.

import { LIENS, type Bi, type Langue } from "./contenu/donnees";
import { logoDe } from "./contenu/logos";

/* ------------------------------------------------------- elements */

export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K, classe?: string, texte?: string,
): HTMLElementTagNameMap[K] {
  const n = document.createElement(tag);
  if (classe) n.className = classe;
  if (texte !== undefined) n.textContent = texte;
  return n;
}

/** Un element avec ses enfants, pour lire la structure d'un coup d'oeil. */
export function bloc<K extends keyof HTMLElementTagNameMap>(
  tag: K, classe: string, ...enfants: (Node | string | null | undefined)[]
): HTMLElementTagNameMap[K] {
  const n = el(tag, classe);
  n.append(...enfants.filter((x): x is Node | string => x != null));
  return n;
}

export function lien(href: string, texte: string, classe?: string): HTMLAnchorElement {
  const a = el("a", classe, texte);
  a.href = href;
  if (/^https?:/.test(href)) {
    a.target = "_blank";
    a.rel = "noopener";
  }
  return a;
}

export function bouton(texte: string, classe: string, au: () => void): HTMLButtonElement {
  const b = el("button", classe, texte);
  b.type = "button";
  b.addEventListener("click", au);
  return b;
}

export function image(
  src: string, alt: string, l: number, h: number, classe?: string,
): HTMLImageElement {
  const i = el("img", classe);
  // Les dimensions avant la source : la place est reservee, rien ne saute.
  i.width = l;
  i.height = h;
  i.alt = alt;
  i.loading = "lazy";
  i.decoding = "async";
  i.src = src;
  return i;
}

/** Le logo d'une techno sur une petite vignette claire : il se lit dans
 * tous les univers. Decoratif, le nom est toujours ecrit a cote. */
export function logo(techno: string): HTMLElement | null {
  const f = logoDe(techno);
  return f ? bloc("span", "logo", image(`/img/logos/${f}`, "", 24, 24)) : null;
}

export function puces(items: readonly string[], classe = ""): HTMLUListElement {
  const ul = el("ul", `puces ${classe}`.trim());
  for (const x of items) ul.append(bloc("li", "", logo(x), x));
  return ul;
}

export function dire(l: Langue, fr: string, en: string): string {
  return l === "fr" ? fr : en;
}

/** Les nombres sont ecrits a la francaise dans le contenu. */
export function nombre(v: string, l: Langue): string {
  if (l === "fr") return v;
  return v.replace(/(\d) (\d{3})/g, "$1,$2").replace(/ %/, "%").replace("½", "½");
}

export const calme = (): boolean =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------ le temps */

let arrete = false;
/** Pendant l'arret du temps (secrets.ts), plus rien n'avance tout seul. */
export function figer(v: boolean): void {
  arrete = v;
}
export const tempsArrete = (): boolean => arrete;

/* ------------------------------------------------- l'arrivee */

let reprise = false;
/** Vrai quand la meme page revient dans l'autre langue. */
export function reprendre(v: boolean): void {
  reprise = v;
}
export const enReprise = (): boolean => reprise;
/** Les entrees en scene se jouent quand on arrive, pas quand on traduit. */
export const arrivee = (): boolean => !reprise && !calme();

/* --------------------------------------------- quitter une page */

const aNettoyer: (() => void)[] = [];

/** A appeler par tout ce qui tourne (minuterie, dessin, ecouteur global). */
export function surSortie(f: () => void): void {
  aNettoyer.push(f);
}

export function nettoyer(): void {
  for (const f of aNettoyer.splice(0)) f();
}

/** Une boucle de dessin qui s'arrete hors de l'ecran et quand on sort. */
export function boucle(cible: Element, pas: (dt: number) => void): void {
  let id = 0;
  let avant = 0;
  let visible = false;
  const tour = (t: number) => {
    const dt = avant ? Math.min((t - avant) / 1000, 0.1) : 0;
    avant = t;
    if (!arrete) pas(dt);
    id = visible ? requestAnimationFrame(tour) : 0;
  };
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !id) {
      avant = 0;
      id = requestAnimationFrame(tour);
    }
  });
  io.observe(cible);
  surSortie(() => {
    visible = false;
    cancelAnimationFrame(id);
    io.disconnect();
  });
}

/** Repete `f` tant qu'on est sur la page et que l'onglet est visible. */
export function chaque(ms: number, f: () => void): void {
  const id = window.setInterval(() => {
    if (!document.hidden && !arrete) f();
  }, ms);
  surSortie(() => window.clearInterval(id));
}

/** Une video muette en boucle, qui ne joue que visible. */
export function video(src: string, alt: string, l: number, h: number, affiche?: string): HTMLVideoElement {
  const v = el("video");
  v.muted = true;
  v.loop = true;
  v.playsInline = true;
  v.preload = "none";
  v.width = l;
  v.height = h;
  v.src = src;
  v.setAttribute("aria-label", alt);
  if (affiche) v.poster = affiche;
  if (calme()) {
    v.controls = true;
    return v;
  }
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) void v.play().catch(() => { v.controls = true; });
    else v.pause();
  }, { threshold: 0.2 });
  io.observe(v);
  surSortie(() => io.disconnect());
  return v;
}

/* ------------------------------------------ apparition et compte */

/** Marque un bloc pour qu'il apparaisse quand il entre dans l'ecran. */
export function reveler<T extends HTMLElement>(n: T, rang = 0): T {
  n.classList.add("rev");
  n.style.setProperty("--rang", String(rang));
  return n;
}

export function brancherRevelations(racine: ParentNode): void {
  const blocs = [...racine.querySelectorAll<HTMLElement>(".rev")];
  if (!arrivee()) {
    for (const b of blocs) b.classList.add("vu");
    return;
  }
  const obs = new IntersectionObserver((entrees) => {
    for (const e of entrees) {
      if (e.isIntersecting) {
        e.target.classList.add("vu");
        obs.unobserve(e.target);
      }
    }
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.05 });
  for (const b of blocs) obs.observe(b);
  surSortie(() => obs.disconnect());
}

/** Fait monter un nombre de 0 a sa valeur, une seule fois. */
export function compteur(cible: HTMLElement, valeur: number, l: Langue): void {
  const fmt = (n: number) => n.toLocaleString(l === "fr" ? "fr-FR" : "en-US");
  cible.textContent = fmt(valeur);
  if (!arrivee()) return;
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    let debut: number | null = null;
    const pas = (t: number) => {
      debut ??= t;
      const p = Math.min((t - debut) / 1100, 1);
      cible.textContent = fmt(Math.round(valeur * (1 - (1 - p) ** 3)));
      if (p < 1) requestAnimationFrame(pas);
    };
    requestAnimationFrame(pas);
  }, { threshold: 0.4 });
  io.observe(cible);
  surSortie(() => io.disconnect());
}

/* ----------------------------------------------- en-tete et pied */

const NAV: { href: string; nom: Bi }[] = [
  { href: "/projets", nom: { fr: "Projets", en: "Projects" } },
  { href: "/parcours", nom: { fr: "Parcours", en: "Experience" } },
  { href: "/equipes", nom: { fr: "Équipes", en: "Teams" } },
  { href: "/moi", nom: { fr: "Moi", en: "Me" } },
  { href: "/contact", nom: { fr: "Contact", en: "Contact" } },
];

export function barreNav(
  chemin: string, l: Langue, onLangue: (n: Langue) => void,
  onTerminal: () => void,
): HTMLElement {
  const marque = lien("/", "Hamza Karrouchi", "marque");
  if (chemin === "/") marque.setAttribute("aria-current", "page");

  const nav = el("nav", "nav");
  nav.setAttribute("aria-label", dire(l, "Pages", "Pages"));
  for (const item of NAV) {
    const a = lien(item.href, item.nom[l]);
    // Des segments entiers : sinon /projets-x allumerait /projets.
    if (chemin === item.href || chemin.startsWith(item.href + "/")) {
      a.setAttribute("aria-current", "page");
    }
    nav.append(a);
  }

  const bl = bouton(l === "fr" ? "EN" : "FR", "lien-outil bascule",
    () => onLangue(l === "fr" ? "en" : "fr"));
  bl.title = l === "fr" ? "Read in English" : "Lire en français";
  bl.setAttribute("aria-label", bl.title);
  bl.lang = l === "fr" ? "en" : "fr";
  const bt = bouton(">_", "lien-outil", onTerminal);
  bt.title = dire(l, "Vue terminal (touche ~)", "Terminal view (~ key)");
  bt.setAttribute("aria-label", bt.title);

  return bloc("header", "entete",
    bloc("div", "entete-inner", marque, nav, bloc("div", "outils", bl, bt)));
}

export function pied(l: Langue): HTMLElement {
  const liens = el("nav", "pied-liens");
  liens.setAttribute("aria-label", dire(l, "Me retrouver ailleurs", "Find me elsewhere"));
  for (const x of LIENS) liens.append(lien(x.url, x.nom));
  liens.append(lien("/recruteur", dire(l, "En 30 secondes", "In 30 seconds")));

  return bloc("footer", "pied",
    bloc("div", "pied-inner",
      bloc("div", "",
        el("p", "pied-nom", "Hamza Karrouchi"),
        el("p", "pied-note", dire(l,
          "Développeur full-stack en alternance, Alpes-Maritimes.",
          "Work-study full-stack developer, French Riviera."))),
      liens),
    el("p", "pied-bas", dire(l,
      "Persona, JoJo, Naruto et les autres appartiennent à leurs auteurs. Les projets de cette page sont des créations de fan ou d'étudiant, sans but commercial.",
      "Persona, JoJo, Naruto and the rest belong to their authors. The projects here are fan or student work, non-commercial.")));
}
