// Le routeur et le montage.
//
// Vraies URL (/projets/kagami) et non des fragments : c'est ce qu'on attend
// d'un site, c'est partageable et indexable. Le build ecrit un fichier par
// adresse (outils/routes.mjs), et 404.html pour tout le reste.

import "@fontsource-variable/bricolage-grotesque/standard.css";
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/martian-mono/standard.css";
import "@fontsource-variable/baloo-2";
import "@fontsource-variable/pixelify-sans";
import "@fontsource/anton/latin.css";
import "@fontsource/bungee/latin.css";
import "@fontsource/lilita-one/latin.css";
import "@fontsource/vt323/latin.css";
import "@fontsource/shippori-mincho/latin-500.css";
import "@fontsource/shippori-mincho/latin-800.css";
import "@fontsource/playwrite-fr-moderne/latin-400.css";
import "@fontsource/barlow-condensed/latin-600.css";
import "@fontsource/barlow-condensed/latin-800.css";
import "@fontsource-variable/rubik";
import "@fontsource/young-serif/latin.css";
import "@fontsource/special-elite/latin.css";
import "@fontsource-variable/doto";
import "@fontsource/saira-stencil-one/latin.css";
import "@fontsource/dela-gothic-one/latin.css";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/bodoni-moda/standard.css";
import "@fontsource-variable/bodoni-moda/standard-italic.css";
import "./styles/base.css";
import "./styles/pages.css";
import "./styles/moi.css";
import "./styles/contact.css";
import "./styles/univers.css";
import "./styles/signatures.css";
import "./styles/fiches.css";
import "./styles/case39.css";
import "./styles/blockbeast.css";
import "./styles/myconfig.css";
import "./styles/entreprises.css";
import "./styles/recruteur.css";
import "./styles/secrets.css";
import "./styles/terminal.css";

import { pageAccueil } from "./pages/accueil";
import { pageMoi } from "./pages/moi";
import { pageContact } from "./pages/contact";
import { pageEquipes, pageProjets } from "./pages/simples";
import { pageEntreprise, pageParcours } from "./pages/parcours";
import { pageProjet } from "./pages/projet";
import { pageRecruteur } from "./pages/recruteur";
import { arrivee, barreNav, brancherRevelations, calme, el, lien, nettoyer, pied, reprendre } from "./ui";
import { teindreIcone } from "./icone";
import { traduire } from "./traduction";
import { monterTerminal } from "./vue-terminal";
import { ecouterLeCode } from "./secrets";
import { REDIRECTIONS, routePour } from "./contenu/routes";
import type { Langue } from "./contenu/donnees";

const app = document.getElementById("app") as HTMLDivElement;
const CLE_LANGUE = "langue";

function langueInitiale(): Langue {
  const s = localStorage.getItem(CLE_LANGUE);
  if (s === "fr" || s === "en") return s;
  return navigator.language.startsWith("fr") ? "fr" : "en";
}

let langue: Langue = langueInitiale();
let demonterTerminal: (() => void) | null = null;

/** Retire la barre oblique finale, sauf pour la racine.
 *
 * GitHub Pages redirige /projets vers /projets/ : les adresses de type
 * dossier prennent une barre finale. Sans cette normalisation, le routeur
 * ne reconnaitrait plus la page. */
function normaliserChemin(c: string): string {
  const n = c.replace(/\/+$/, "");
  return n === "" ? "/" : n;
}

function introuvable(l: Langue): HTMLElement {
  const s = el("section", "section page-simple");
  s.append(
    el("h1", "titre-page", l === "fr" ? "Cette page n'existe pas" : "This page does not exist"),
    el("p", "intro", l === "fr"
      ? "Le lien est peut-être ancien. Les projets, eux, sont toujours là."
      : "The link may be an old one. The projects are still here."),
    lien("/projets", l === "fr" ? "Voir les projets" : "See the projects", "btn btn-plein"));
  return s;
}

function contenuPour(chemin: string, l: Langue): HTMLElement {
  const [, rubrique = "", id = ""] = chemin.split("/");
  if (chemin === "/") return pageAccueil(l);
  if (chemin === "/projets") return pageProjets(l);
  if (chemin === "/parcours") return pageParcours(l);
  if (chemin === "/equipes") return pageEquipes(l);
  if (chemin === "/moi") return pageMoi(l);
  if (chemin === "/contact") return pageContact(l);
  if (chemin === "/recruteur") return pageRecruteur(l);
  if (rubrique === "projets") return pageProjet(id, l) ?? introuvable(l);
  if (rubrique === "parcours") return pageEntreprise(id, l) ?? introuvable(l);
  return introuvable(l);
}

/** L'univers habille le corps entier : en-tete et pied compris. */
function universPour(chemin: string): string {
  if (chemin === "/recruteur") return "recruteur";
  const [, rubrique, id] = chemin.split("/");
  return id && (rubrique === "projets" || rubrique === "parcours") ? id : "base";
}

function quitterTerminal(): void {
  demonterTerminal?.();
  demonterTerminal = null;
  rendre(location.pathname, false);
}

function entrerTerminal(): void {
  if (demonterTerminal) return;
  nettoyer();
  app.replaceChildren();
  document.body.dataset.vue = "terminal";
  document.body.dataset.univers = "base";
  demonterTerminal = monterTerminal(app, langue, quitterTerminal, (n) => {
    langue = n;
    localStorage.setItem(CLE_LANGUE, n);
  });
  window.scrollTo({ top: 0 });
}

function rendre(brut: string, defiler = true): void {
  let chemin = normaliserChemin(brut);
  const vers = REDIRECTIONS[chemin];
  if (vers) {
    history.replaceState(null, "", vers);
    chemin = vers;
  }
  demonterTerminal?.();
  demonterTerminal = null;
  nettoyer();

  document.body.dataset.vue = "site";
  document.body.dataset.univers = universPour(chemin);
  // Les entrees en scene des univers ne se jouent qu'a l'arrivee.
  document.body.classList.toggle("arrive", arrivee());
  teindreIcone(document.body.dataset.univers);
  const route = routePour(chemin);
  document.title = !route ? "Hamza Karrouchi"
    : chemin === "/" ? route.titre[langue]
      : `${route.titre[langue]} · Hamza Karrouchi`;
  document.documentElement.lang = langue;

  const principal = el("main", "principal");
  principal.id = "contenu";
  principal.tabIndex = -1;
  principal.append(contenuPour(chemin, langue));

  const page = el("div", "page");
  page.append(barreNav(chemin, langue, changerLangue, entrerTerminal), principal, pied(langue));
  app.replaceChildren(page);
  brancherRevelations(page);
  if (defiler) window.scrollTo({ top: 0, behavior: "instant" });
}

function changerLangue(n: Langue): void {
  langue = n;
  localStorage.setItem(CLE_LANGUE, n);
  traduire(n, () => {
    reprendre(true);
    rendre(location.pathname, false);
    reprendre(false);
    // Le bouton vient d'etre refait : le clavier ne doit pas le perdre.
    document.querySelector<HTMLElement>(".bascule")?.focus({ preventScroll: true });
  });
}

function naviguer(href: string): void {
  if (normaliserChemin(href) === normaliserChemin(location.pathname)) return;
  history.pushState(null, "", href);
  const aller = () => {
    rendre(href);
    // Le lecteur d'ecran et le clavier repartent du contenu.
    document.getElementById("contenu")?.focus({ preventScroll: true });
  };
  if (!document.startViewTransition || calme()) aller();
  else document.startViewTransition(aller);
}

// Interception des liens internes : un clic ne doit pas recharger la page.
document.addEventListener("click", (ev) => {
  const a = (ev.target as HTMLElement | null)?.closest("a");
  if (!a) return;
  const href = a.getAttribute("href") ?? "";
  if (!href.startsWith("/") || a.target === "_blank" || a.hasAttribute("download")) return;
  if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button !== 0) return;
  ev.preventDefault();
  naviguer(href);
});

window.addEventListener("popstate", () => rendre(location.pathname, false));

document.addEventListener("keydown", (ev) => {
  const c = ev.target as HTMLElement | null;
  if (c && (c.tagName === "INPUT" || c.tagName === "TEXTAREA")) return;
  if (ev.key === "~") {
    ev.preventDefault();
    if (demonterTerminal) quitterTerminal();
    else entrerTerminal();
  } else if (ev.key === "Escape" && demonterTerminal) {
    ev.preventDefault();
    quitterTerminal();
  }
});

ecouterLeCode(() => langue);

// Une adresse #terminal ou une commande en fragment ouvre directement le
// terminal : les liens profonds d'avant continuent de marcher.
if (location.hash.length > 1 && location.hash !== "#contenu") entrerTerminal();
else rendre(location.pathname, false);
