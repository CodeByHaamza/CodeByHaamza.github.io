// La page d'un projet. La trame est la meme pour tous ; l'univers change
// les couleurs, les lettres, la mise en page, et apporte sa signature.

import type { Contexte, Bi, Langue, Projet, Vue } from "../contenu/donnees";
import { PROJETS, trouver } from "../contenu/projets";
import * as blockbeast from "../univers/blockbeast";
import * as case39 from "../univers/case39";
import * as elibrary from "../univers/elibrary";
import * as eniv from "../univers/eniv";
import * as fabron from "../univers/fabron";
import * as flowstation from "../univers/flowstation";
import * as grimoire from "../univers/grimoire";
import * as jojo from "../univers/jojo";
import * as kagami from "../univers/kagami";
import * as maison from "../univers/maison";
import * as muscu from "../univers/muscu";
import * as myconfig from "../univers/myconfig";
import * as personadle from "../univers/personadle";
import * as scubanion from "../univers/scubanion";
import * as socialflow from "../univers/socialflow";
import * as velvet from "../univers/velvet";
import * as vie from "../univers/vie";
import * as viscocrowd from "../univers/viscocrowd";
import * as zipguard from "../univers/zipguard";
import { grub, tecoutes } from "../univers/divers";
import { bloc, dire, el, image, lien, nombre, puces, reveler, video } from "../ui";

interface Univers {
  signature(l: Langue): HTMLElement;
  galerie?(l: Langue): HTMLElement;
  /** Un dessin en plus, dans l'en-tete. */
  decor?(l: Langue): HTMLElement;
  /** Le titre, quand le nom ecrit ne suffit pas. */
  titre?(l: Langue): Node;
}

const UNIVERS: Record<string, Univers> = {
  personadle,
  "case-39": case39,
  "my-config": myconfig,
  grimoire,
  maison,
  scubanion,
  viscocrowd,
  kagami,
  "jojo-arena": jojo,
  "tecoutes-ca": tecoutes,
  "five-nights-at-fabron": fabron,
  "persona-grub-themes": grub,
  blockbeast,
  eniv,
  "flowstation-erp": flowstation,
  socialflow,
  "e-library": elibrary,
  "jeu-de-la-vie": vie,
  zipguard,
  "suivi-muscu": muscu,
  "bot-personadle": velvet,
};

export const CONTEXTES: Record<Contexte, Bi> = {
  perso: { fr: "projet personnel", en: "personal project" },
  equipe: { fr: "projet d'équipe", en: "team project" },
  universite: { fr: "projet universitaire", en: "university project" },
};

function tete(p: Projet, l: Langue): HTMLElement {
  const actions = el("div", "actions");
  if (p.demo) {
    actions.append(lien((l === "en" && p.demoEn) || p.demo, p.demo.startsWith("https://codebyhaamza")
      ? dire(l, "Essayer en ligne", "Try it online")
      : p.demo.replace(/^https:\/\//, ""), "btn btn-plein"));
  }
  if (p.code) actions.append(lien(p.code, dire(l, "Le code", "The code"), p.demo ? "btn" : "btn btn-plein"));
  for (const x of p.liens ?? []) actions.append(lien(x.url, x.nom[l], "btn"));
  if (!p.code && !p.demo) {
    actions.append(el("span", "prive", dire(l, "Dépôt privé", "Private repository")));
  }

  const titre = el("h1", "u-titre");
  if (p.id === "personadle") {
    const logo = image("/img/personadle/logo.webp", "PersonaDLE", 1100, 419, "u-logo");
    logo.loading = "eager";
    titre.append(logo);
  } else if (p.id === "five-nights-at-fabron") {
    const logo = image("/img/fabron/logo.webp", "Five Nights at Fabron", 900, 440, "u-logo");
    logo.loading = "eager";
    titre.append(logo);
  } else if (p.id === "kagami") {
    const k = el("span", "kanji u-kanji", "鏡");
    k.lang = "ja";
    k.setAttribute("aria-hidden", "true");
    titre.append(k, p.nom);
  } else {
    titre.append(UNIVERS[p.id].titre?.(l) ?? p.nom);
  }

  return bloc("header", "u-tete",
    bloc("div", "u-tete-inner",
      titre,
      el("p", "u-accroche", p.accroche[l]),
      el("p", "u-resume", p.resume[l]),
      el("p", "u-meta", `${CONTEXTES[p.contexte][l]}, ${p.annee}`),
      actions),
    UNIVERS[p.id].decor?.(l));
}

function vue(v: Vue, l: Langue): HTMLElement {
  const legende = v.legende[l];
  const media = v.src.endsWith(".mp4")
    ? video(v.src, legende, v.l, v.h, v.src.replace(/mp4$/, "webp"))
    : image(v.src, legende, v.l, v.h);
  return bloc("figure", "", media, el("figcaption", undefined, legende));
}

function faits(p: Projet, l: Langue): HTMLElement | null {
  if (!p.faits?.length) return null;
  const dl = el("dl", "u-faits");
  p.faits.forEach((f, i) => dl.append(reveler(
    bloc("div", "", el("dt", undefined, f.n[l]), el("dd", undefined, nombre(f.v, l))), i)));
  return dl;
}

function etude(p: Projet, l: Langue): HTMLElement {
  const s = el("section", "u-etude");
  const parties: [string, string][] = [
    [dire(l, "Le problème", "The problem"), p.etude.probleme[l]],
    [dire(l, "Ce que j'ai fait", "What I did"), p.etude.approche[l]],
    [dire(l, "Le plus dur", "The hard part"), p.etude.difficile[l]],
    [dire(l, "Aujourd'hui", "Today"), p.etude.preuve[l]],
  ];
  if (p.contexte !== "perso") parties[1][0] = dire(l, "Ce qu'on a fait", "What we did");
  parties.forEach(([h, t], i) => s.append(reveler(
    bloc("div", "u-partie", el("h2", undefined, h), el("p", undefined, t)), i % 2)));
  return s;
}

function equipe(p: Projet, l: Langue): HTMLElement {
  const s = el("section", "u-role");
  if (p.role) {
    s.append(bloc("div", "",
      el("h2", undefined, dire(l, "Ma part", "My part")), el("p", undefined, p.role[l])));
  }
  if (p.equipe?.length) {
    const ul = el("ul", "u-gens");
    for (const g of p.equipe) {
      // Un pseudo GitHub devient un lien ; un prenom reste un prenom.
      const li = el("li");
      if (/^[\w-]+$/.test(g)) li.append(lien(`https://github.com/${g}`, g));
      else li.textContent = g;
      ul.append(li);
    }
    s.append(bloc("div", "", el("h2", undefined, dire(l, "Avec", "With")), ul));
  }
  s.append(bloc("div", "", el("h2", undefined, dire(l, "Construit avec", "Built with")), puces(p.pile)));
  return s;
}

function suivant(p: Projet, l: Langue): HTMLElement {
  const n = PROJETS[(PROJETS.indexOf(p) + 1) % PROJETS.length];
  const a = lien(`/projets/${n.id}`, "", "u-suivant");
  a.dataset.univers = n.id;
  a.append(
    el("span", "u-suivant-mot", dire(l, "Projet suivant", "Next project")),
    el("span", "u-suivant-nom", n.nom),
    el("span", "u-suivant-accroche", n.accroche[l]));
  return a;
}

export function pageProjet(id: string, l: Langue): HTMLElement | null {
  const p = trouver(id);
  if (!p) return null;
  const u = UNIVERS[id];
  const art = el("article", "univers");

  art.append(tete(p, l));
  const corps = el("div", "u-corps");
  corps.append(u.signature(l));
  if (p.images) {
    const g = el("div", "fiche-images");
    for (const v of p.images) g.append(vue(v, l));
    corps.append(g);
  }
  const f = faits(p, l);
  if (f) corps.append(f);
  corps.append(etude(p, l));
  if (p.vrai) {
    corps.append(bloc("section", "galerie",
      el("h2", undefined, p.vrai.titre[l]),
      bloc("div", "vrai-vues", ...p.vrai.vues.map((v) => vue(v, l)))));
  }
  if (u.galerie) corps.append(u.galerie(l));
  corps.append(equipe(p, l));
  art.append(corps, suivant(p, l));
  return art;
}
