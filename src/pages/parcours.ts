// Le parcours : la frise, puis une page par entreprise, a ses couleurs.

import type { Langue } from "../contenu/donnees";
import { ENTREPRISES, FORMATION, type Entreprise } from "../contenu/parcours";
import { bloc, boucle, bouton, calme, dire, el, image, lien, nombre, puces, reveler } from "../ui";

/* --------------------------------------------------------- la frise */

const DEBUT = 2023.5;
const FIN = 2027;

function frise(l: Langue): HTMLElement {
  const g = el("div", "frise");
  const annees = el("div", "frise-annees");
  for (let a = 2024; a <= 2026; a += 1) {
    const s = el("span", undefined, String(a));
    s.style.left = `${((a - DEBUT) / (FIN - DEBUT)) * 100}%`;
    annees.append(s);
  }
  g.append(annees);
  const ligne = (nom: string, debut: number, fin: number, univers: string, href?: string) => {
    const b = href ? lien(href, nom, "frise-barre") : el("span", "frise-barre", nom);
    b.dataset.univers = univers;
    b.style.left = `${((debut - DEBUT) / (FIN - DEBUT)) * 100}%`;
    b.style.width = `${((Math.min(fin, FIN) - debut) / (FIN - DEBUT)) * 100}%`;
    if (fin >= FIN) b.classList.add("continue");
    g.append(bloc("div", "frise-ligne", b));
  };
  for (const e of [...ENTREPRISES].reverse()) ligne(e.nom, e.debut, e.fin, e.id, `/parcours/${e.id}`);
  ligne(dire(l, "Lycée", "High school"), DEBUT, 2024.5, "base");
  ligne("BUT Informatique", 2024.67, 2027, "base");
  return g;
}

export function pageParcours(l: Langue): HTMLElement {
  const f = el("div", "parcours");
  const liste = el("div", "parcours-entreprises");
  ENTREPRISES.forEach((e, i) => {
    const a = lien(`/parcours/${e.id}`, "", "parcours-entreprise");
    a.dataset.univers = e.id;
    a.append(
      bloc("span", "pro-enseigne", e.logo
        ? image(e.logo.src, e.nom, e.logo.l, e.logo.h) : el("span", "pro-nom", e.nom)),
      bloc("span", "parcours-detail",
        el("span", "pro-accroche", e.accroche[l]),
        el("span", "pro-poste", e.poste[l]),
        el("span", "pro-periode", e.periode[l])));
    liste.append(reveler(a, i));
  });

  const etudes = el("ol", "etudes");
  for (const x of FORMATION) {
    etudes.append(bloc("li", "",
      el("span", "etudes-periode", x.periode),
      bloc("div", "", el("h3", undefined, x.nom[l]), el("p", "etudes-lieu", x.lieu[l]),
        el("p", "doux", x.detail[l]))));
  }

  f.append(
    bloc("section", "section page-simple",
      el("h1", "titre-page", dire(l, "Parcours", "Experience")),
      el("p", "intro", dire(l,
        "Trois employeurs, un diplôme en cours, et presque toujours deux choses à la fois.",
        "Three employers, a degree in progress, and almost always two things at once.")),
      frise(l)),
    bloc("section", "section", el("h2", undefined, dire(l, "Les entreprises", "The companies")), liste),
    bloc("section", "section", el("h2", undefined, dire(l, "Les études", "Studies")), etudes));
  return f;
}

/* ------------------------------------------------- les signatures */

/** Trois mesures de Ciffreo BFA Studio, en secondes. */
const MESURES = [
  { nom: { fr: "Tout afficher", en: "Show everything" }, avant: 46.7, apres: 0.024, fois: "1 900" },
  { nom: { fr: "Chercher", en: "Search" }, avant: 26.6, apres: 0.096, fois: "275" },
  { nom: { fr: "Exporter vers Excel", en: "Export to Excel" }, avant: 35, apres: 5.8, fois: "6" },
];

/** Ciffreo : ma premiere version contre celle d'aujourd'hui, a la vraie vitesse. */
function ciffreo(l: Langue): HTMLElement {
  const langue = l === "fr" ? "fr-FR" : "en-GB";
  const duree = (s: number) => s < 1
    ? `${Math.round(s * 1000)} ms`
    : `${s.toLocaleString(langue, { minimumFractionDigits: 1, maximumFractionDigits: 1 })} s`;
  const course = (nom: string, classe: string) => {
    const part = el("span", "course-part");
    const temps = el("strong", "course-temps");
    return { part, temps, ligne: bloc("div", `course ${classe}`, el("span", "course-nom", nom), bloc("span", "course-piste", part), temps) };
  };
  const avant = course(dire(l, "avant", "before"), "lente");
  const apres = course(dire(l, "maintenant", "now"), "vive");
  const fois = el("strong", "course-fois");
  const mot = el("span", "course-mot");
  const verdict = bloc("p", "course-verdict", fois, mot);
  verdict.setAttribute("role", "status");

  let choix = 0;
  let t = 0;
  let etape = 0;
  const dessiner = () => {
    const m = MESURES[choix];
    for (const [c, fin] of [[avant, m.avant], [apres, m.apres]] as const) {
      c.part.style.transform = `scaleX(${Math.min(t / fin, 1)})`;
      c.temps.textContent = duree(Math.min(t, fin));
    }
    const ici = t >= m.avant ? 2 : t >= m.apres ? 1 : 0;
    if (ici === etape && mot.textContent) return;
    etape = ici;
    fois.textContent = ici ? `× ${nombre(m.fois, l)}` : "";
    mot.textContent = ici === 0 ? dire(l, "C'est parti.", "And they're off.")
      : ici === 1 ? dire(l, "Le vert a fini. Le rouge y travaille encore.", "Green is done. Red is still working on it.")
      : dire(l, "Voilà. C'était ça, à chaque fois.", "There. It was like that, every time.");
  };
  const partir = (n: number) => {
    choix = n;
    t = calme() ? MESURES[n].avant : 0;
    etape = -1;
    boutons.forEach((b, i) => b.setAttribute("aria-pressed", String(i === n)));
    dessiner();
  };
  const boutons = MESURES.map((m, i) => bouton(m.nom[l], "course-choix", () => partir(i)));
  const pistes = bloc("div", "courses", avant.ligne, apres.ligne);
  partir(0);
  boucle(pistes, (dt) => {
    if (t >= MESURES[choix].avant) return;
    t += dt;
    dessiner();
  });
  const groupe = bloc("div", "course-menu", ...boutons);
  groupe.setAttribute("role", "group");
  groupe.setAttribute("aria-label", dire(l, "Choisir la mesure", "Pick the measurement"));
  return bloc("section", "signature pro-signature",
    el("h2", undefined, dire(l, "Deux versions, à la vraie vitesse", "Two versions, at real speed")),
    el("p", "course-intro", dire(l,
      "La première version de Ciffréo BFA Studio marchait, mais il fallait l'attendre. Voici la même action avant et après mon travail dessus, au temps mesuré.",
      "The first version of Ciffréo BFA Studio worked, but you had to wait for it. Here is the same action before and after I worked on it, at the measured time.")),
    groupe, pistes, verdict);
}

/** Auptimum : huit sources, une seule base. */
function auptimum(l: Langue): HTMLElement {
  const toile = el("canvas", "flux-toile");
  toile.setAttribute("role", "img");
  toile.setAttribute("aria-label", dire(l, "Huit catalogues qui se déversent dans une seule base", "Eight catalogues flowing into a single database"));
  const ctx = toile.getContext("2d")!;
  const grains = Array.from({ length: 260 }, (_, i) => ({
    s: i % 8, p: Math.random(), v: 0.1 + Math.random() * 0.14, d: (Math.random() - 0.5) * 0.06,
  }));
  boucle(toile, (dt) => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = toile.clientWidth * dpr;
    const h = toile.clientHeight * dpr;
    if (toile.width !== Math.round(w)) { toile.width = Math.round(w); toile.height = Math.round(h); }
    ctx.clearRect(0, 0, w, h);
    const bx = w * 0.86;
    const by = h / 2;
    ctx.fillStyle = "#515250";
    for (let s = 0; s < 8; s += 1) ctx.fillRect(0, h * (0.08 + s * 0.12) - 9 * dpr, 26 * dpr, 18 * dpr);
    for (const g of grains) {
      if (!calme()) g.p = (g.p + g.v * dt) % 1;
      const y0 = h * (0.08 + g.s * 0.12 + g.d * 0.4);
      const u = g.p * g.p * (3 - 2 * g.p);
      const x = 26 * dpr + (bx - 40 * dpr) * g.p;
      const y = y0 + (by + g.d * h - y0) * u;
      ctx.fillStyle = u > 0.6 ? "#173784" : "#8d939c";
      ctx.fillRect(x, y, 5 * dpr, 5 * dpr);
    }
    ctx.fillStyle = "#173784";
    const r = Math.min(w * 0.07, 70 * dpr);
    for (let i = 2; i >= 0; i -= 1) {
      ctx.beginPath();
      ctx.ellipse(bx + r * 0.6, by + (i - 1) * r * 0.62, r, r * 0.36, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#f4f2f0";
      ctx.lineWidth = 2 * dpr;
      ctx.stroke();
    }
  });
  return bloc("section", "signature pro-signature",
    el("h2", undefined, dire(l, "29 300 produits, une seule adresse", "29,300 products, one address")), toile);
}

/** McDonald's : un ticket de caisse. Sans logo, ce n'est pas le mien. */
function mcdo(l: Langue): HTMLElement {
  const lignes: [string, string][] = [
    [dire(l, "Équipier polyvalent", "All-round crew"), "nov. 2023"],
    [dire(l, "Formation des nouveaux", "Training newcomers"), dire(l, "inclus", "included")],
    [dire(l, "Samedi soir", "Saturday night"), dire(l, "supplément", "extra")],
    [dire(l, "Études en parallèle", "Studies on the side"), dire(l, "menu maxi", "large meal")],
  ];
  const t = el("div", "ticket");
  t.append(el("p", "ticket-titre", dire(l, "Merci de votre visite", "Thank you for your visit")));
  for (const [a, b] of lignes) t.append(bloc("p", "ticket-ligne", el("span", undefined, a), el("span", undefined, b)));
  t.append(bloc("p", "ticket-total", el("span", undefined, "TOTAL"), el("span", undefined, dire(l, "2 ans et 9 mois", "2 years 9 months"))));
  return bloc("section", "signature pro-signature ticket-bloc", t);
}

const SIGNATURES: Record<string, (l: Langue) => HTMLElement> = {
  "ciffreo-bona": ciffreo, "auptimum-tp": auptimum, mcdonalds: mcdo,
};

export function pageEntreprise(id: string, l: Langue): HTMLElement | null {
  const i = ENTREPRISES.findIndex((e) => e.id === id);
  if (i < 0) return null;
  const e: Entreprise = ENTREPRISES[i];
  const n = ENTREPRISES[(i + 1) % ENTREPRISES.length];

  const titre = el("h1", "pro-titre");
  if (e.logo) {
    const logo = image(e.logo.src, e.nom, e.logo.l, e.logo.h);
    logo.loading = "eager";
    titre.append(logo);
  } else titre.textContent = e.nom;

  const faits = el("dl", "pro-faits");
  for (const f of e.faits) faits.append(bloc("div", "", el("dt", undefined, f.n[l]), el("dd", undefined, nombre(f.v, l))));
  const points = el("div", "pro-points");
  e.points.forEach((x, j) => points.append(reveler(
    bloc("section", "", el("h2", undefined, x.titre[l]), el("p", undefined, x.texte[l])), j)));

  const a = lien(`/parcours/${n.id}`, "", "u-suivant");
  a.dataset.univers = n.id;
  a.append(el("span", "u-suivant-mot", dire(l, "Entreprise suivante", "Next company")),
    el("span", "u-suivant-nom", n.nom), el("span", "u-suivant-accroche", n.accroche[l]));

  return bloc("article", "entreprise",
    bloc("header", "pro-tete",
      bloc("div", "pro-tete-inner",
        titre,
        el("p", "pro-phrase", e.accroche[l]),
        bloc("p", "pro-ligne", el("strong", undefined, e.poste[l])),
        el("p", "pro-ligne", `${e.lieu[l]}, ${e.periode[l]}`),
        e.site ? bloc("p", "pro-ligne", lien(`https://${e.site}`, e.site)) : null)),
    bloc("div", "pro-corps",
      el("p", "pro-intro", e.intro[l]),
      faits,
      SIGNATURES[e.id](l),
      points,
      bloc("section", "pro-appris",
        el("h2", undefined, dire(l, "Ce que j'en retiens", "What I take from it")),
        el("p", undefined, e.appris[l])),
      e.pile.length ? puces(e.pile) : null),
    a);
}
