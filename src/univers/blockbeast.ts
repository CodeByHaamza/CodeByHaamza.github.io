// BlockBeast : un booster a ouvrir, un combat, et la chaine de blocs qui
// garde tout. Les regles et le calcul des empreintes sont ceux du jeu.

import type { Langue } from "../contenu/donnees";
import { arrivee, bloc, bouton, calme, dire, el, image, lien, surSortie, tempsArrete, video } from "../ui";
import { booster, combattre, miner, parId, verifier, type Bloc, type Carte, type Coup } from "./blockbeast-regles";
import { bruitages, type Son } from "./blockbeast-son";

type Texte = [fr: string, en: string];

/* ------------------------------------------------- les cartes */

const RARETES: { nom: Texte; couleur: string }[] = [
  { nom: ["Commun", "Common"], couleur: "#9aa3b5" },
  { nom: ["Peu commun", "Uncommon"], couleur: "#4fc07a" },
  { nom: ["Rare", "Rare"], couleur: "#3d9df2" },
  { nom: ["Épique", "Epic"], couleur: "#a865f0" },
  { nom: ["Légendaire", "Legendary"], couleur: "#ffa62b" },
  { nom: ["Mythique", "Mythic"], couleur: "#ff4f7b" },
];
const FAMILLES: { nom: Texte; couleur: string; trace: string }[] = [
  { nom: ["Crocs", "Fangs"], couleur: "#f0663f", trace: "M4 3h16l-3 8-5 11-5-11z" },
  { nom: ["Cornes", "Horns"], couleur: "#58b368", trace: "M3 2c1 5 2 8 6 10 4 1 6 0 6-3 0-2-1-3-3-4 6-1 10 3 9 9-1 5-6 8-11 6C4 18 1 10 3 2z" },
  { nom: ["Écailles", "Scales"], couleur: "#35a7c9", trace: "M12 1C18 5 21 9 21 14a9 9 0 0 1-18 0c0-5 3-9 9-13z" },
  { nom: ["Ailes", "Wings"], couleur: "#8f7bea", trace: "M22 3C10 2 4 7 4 15l-2 7 6-5h4l1-2h3l1-3h3z" },
];
const PAQUET = "M5 2h14v3l-1 1v14l1 1v1H5v-1l1-1V6L5 5zM12 8l-4 5 4 5 4-5z";
const EPEE = "M21 3v4L11.5 16.5l2 2-1.5 1.5-2.7-2.7L6 20.6 3.4 18l3.3-3.3L4 12l1.5-1.5 2 2L17 3z";
const CUBE = "M12 1.5 21 6.5v11L12 22.5 3 17.5v-11zM12 4 6.5 7 12 10 17.5 7zM5 9v7.3l6 3.3v-7.3zM19 9l-6 3.3v7.3l6-3.3z";
const VALEURS: { cle: "atk" | "def" | "pv" | "vitesse"; nom: Texte; couleur: string; trace: string }[] = [
  { cle: "atk", nom: ["attaque", "attack"], couleur: "#ff8a5c", trace: EPEE },
  { cle: "def", nom: ["défense", "defence"], couleur: "#6cb8ff", trace: "M12 2 20 5v6c0 5-3 9-8 11-5-2-8-6-8-11V5z" },
  { cle: "pv", nom: ["points de vie", "health"], couleur: "#ff6b81", trace: "M12 21C5 15 2 12 2 8a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 7-10 13z" },
  { cle: "vitesse", nom: ["vitesse", "speed"], couleur: "#ffd34d", trace: "M13 2 4 14h6l-1 8 9-12h-6z" },
];

const NS = "http://www.w3.org/2000/svg";
function icone(trace: string, couleur = "currentColor"): SVGSVGElement {
  const s = document.createElementNS(NS, "svg");
  s.setAttribute("viewBox", "0 0 24 24");
  s.setAttribute("aria-hidden", "true");
  const p = document.createElementNS(NS, "path");
  p.setAttribute("d", trace);
  p.setAttribute("fill", couleur);
  p.setAttribute("fill-rule", "evenodd");
  s.append(p);
  return s;
}

const rang = (l: Langue): 0 | 1 => (l === "fr" ? 0 : 1);

function decrire(c: Carte, l: Langue): string {
  const n = rang(l);
  const chiffres = VALEURS.map((v) => `${v.nom[n]} ${c[v.cle]}`).join(", ");
  return `${c.nom[n]}, ${RARETES[c.rarete].nom[n]}, ${FAMILLES[c.famille].nom[n]}. ${chiffres}`;
}

/** Une carte a deux faces. Sans la classe « cachee », on voit la creature. */
function carte(c: Carte, l: Langue, classe = ""): HTMLElement {
  const n = rang(l);
  const badge = bloc("span", "bb-badge");
  badge.style.background = FAMILLES[c.famille].couleur;
  badge.append(icone(FAMILLES[c.famille].trace));
  const dessin = image(`/img/blockbeast/${c.id}.svg`, "", 400, 300);
  dessin.loading = "eager";
  const valeurs = bloc("span", "bb-valeurs",
    ...VALEURS.map((v) => bloc("span", "", icone(v.trace, v.couleur), String(c[v.cle]))));
  const x = bloc("span", `bb-carte ${classe}`.trim(),
    bloc("span", "bb-tourne",
      bloc("span", "bb-face",
        bloc("span", "bb-nom", el("b", c.nom[n].length > 14 ? "long" : undefined, c.nom[n]), badge),
        dessin, el("span", "bb-rarete", RARETES[c.rarete].nom[n]), valeurs),
      bloc("span", "bb-dos", icone(PAQUET))));
  x.style.setProperty("--r", RARETES[c.rarete].couleur);
  x.dataset.rarete = String(c.rarete);
  x.setAttribute("role", "img");
  x.setAttribute("aria-label", decrire(c, l));
  return x;
}

/* ------------------------------------------------- l'en-tete */

/** Cinq cartes en eventail, distribuees a l'arrivee. */
export function decor(l: Langue): HTMLElement {
  const main = bloc("div", `bb-main${arrivee() ? " arrive" : ""}`,
    ...["C037", "C045", "C050", "C052", "C048"].map((id, i) => {
      const x = carte(parId(id), l);
      x.style.setProperty("--i", String(i - 2));
      return x;
    }));
  main.setAttribute("aria-hidden", "true");
  return main;
}

/* ------------------------------------------------- la partie */

interface Bruiteur { jouer(s: Son): void }

/** Ce que la table demande a la chaine d'ecrire. */
type Ecrire = (auteur: number, contenu: object) => Promise<Bloc>;

const TOI = 1;
const BOT = 2;

function table(l: Langue, son: Bruiteur, ecrire: Ecrire): HTMLElement {
  const n = rang(l);
  const plateau = el("div", "bb-plateau");
  const mot = el("p", "bb-mot");
  mot.setAttribute("role", "status");
  const actions = el("div", "actions bb-actions");

  let minuterie = 0;
  let reprendre: (() => void) | null = null;
  let presse = calme();
  let exemplaires = 100;
  surSortie(() => window.clearTimeout(minuterie));

  /** Attend, sauf si on a demande d'aller au resultat. */
  const attendre = async (ms: number): Promise<void> => {
    do {
      if (presse) return;
      await new Promise<void>((ok) => {
        reprendre = ok;
        minuterie = window.setTimeout(ok, ms);
      });
    } while (tempsArrete());
  };
  const animer = (x: Element, pas: Keyframe[], duree: number, options: KeyframeAnimationOptions = {}): void => {
    if (!presse) x.animate(pas, { duration: duree, easing: "ease-out", ...options });
  };

  const eclater = (x: HTMLElement, rarete: number): void => {
    if (presse) return;
    const eclats = el("span", "bb-eclats");
    eclats.style.setProperty("--r", RARETES[rarete].couleur);
    for (let i = 0; i < 6 + rarete * 5; i++) {
      const e = el("i");
      const angle = Math.random() * Math.PI * 2;
      const loin = 90 + Math.random() * (60 + rarete * 26);
      e.style.setProperty("--x", `${Math.cos(angle) * loin}px`);
      e.style.setProperty("--y", `${Math.sin(angle) * loin}px`);
      eclats.append(e);
    }
    x.append(eclats);
    window.setTimeout(() => eclats.remove(), 1300);
  };

  /* Le paquet : il tremble a la couleur de sa meilleure carte, puis s'ouvre. */
  function proposer(): void {
    presse = calme();
    plateau.dataset.scene = "paquet";
    const sachet = bouton("", "bb-sachet", () => void ouvrir(sachet));
    sachet.setAttribute("aria-label", dire(l, "Ouvrir le booster", "Open the booster"));
    sachet.append(
      bloc("span", "bb-corps", icone(PAQUET), el("b", undefined, "BlockBeast"), el("small", undefined, dire(l, "3 créatures à collectionner", "3 creatures to collect"))),
      el("span", "bb-bande"));
    plateau.replaceChildren(sachet);
    mot.textContent = dire(l, "Clique sur le booster.", "Click the booster.");
    actions.replaceChildren();
  }

  async function ouvrir(sachet: HTMLButtonElement): Promise<void> {
    sachet.disabled = true;
    mot.textContent = "";
    const cartes = booster();
    const mieux = Math.max(...cartes.map((c) => c.rarete));
    const ecrit = ecrire(TOI, {
      action: "booster", joueur: TOI,
      cartes: cartes.map((c) => ({ id: ++exemplaires, nom: c.nom[0] })),
    });
    sachet.style.setProperty("--r", RARETES[mieux].couleur);
    sachet.classList.add("secoue");
    son.jouer("secousse");
    await attendre(620);
    son.jouer("secousse");
    await attendre(620);
    sachet.classList.replace("secoue", "ouvert");
    son.jouer("dechire");
    await attendre(640);
    etaler(cartes, await ecrit);
  }

  function etaler(cartes: Carte[], b: Bloc): void {
    plateau.dataset.scene = "cartes";
    let restantes = cartes.length;
    const places = cartes.map((c, i) => {
      const x = carte(c, l, "cachee");
      const place = bouton("", "bb-place", () => {
        place.disabled = true;
        x.classList.remove("cachee");
        place.setAttribute("aria-label", decrire(c, l));
        son.jouer(c.rarete >= 3 ? "epique" : c.rarete === 2 ? "rare" : "carte");
        eclater(place, c.rarete);
        if (--restantes) places.find((p) => !p.disabled)?.focus({ preventScroll: true });
        else finir();
      });
      place.setAttribute("aria-label", dire(l, `Retourner la carte ${i + 1}`, `Turn over card ${i + 1}`));
      place.append(x);
      animer(place, [{ opacity: 0, transform: `translate(${(1 - i) * 105}%, 30%) rotate(${(i - 1) * 24}deg) scale(.6)` }, { opacity: 1, transform: "none" }],
        460, { delay: i * 90, fill: "backwards", easing: "cubic-bezier(.2, 1.3, .4, 1)" });
      return place;
    });
    plateau.replaceChildren(...places);
    mot.textContent = dire(l, "Retourne les cartes.", "Turn the cards over.");
    actions.replaceChildren(bouton(dire(l, "Tout retourner", "Turn them all"), "btn", () => {
      for (const p of places) if (!p.disabled) p.click();
    }));
    places[0].focus({ preventScroll: true });

    const finir = (): void => {
      mot.textContent = dire(l,
        `Tirage écrit dans le bloc\u00a0${b.id}, scellé après ${b.nonce.toLocaleString("fr-FR")} essais.`,
        `Draw written in block ${b.id}, sealed after ${b.nonce.toLocaleString("en-US")} attempts.`);
      const combat = bouton(dire(l, "Les envoyer au combat", "Send them to battle"), "btn btn-plein", () => void lutter(cartes));
      actions.replaceChildren(combat, bouton(dire(l, "Un autre booster", "Another booster"), "btn", proposer));
      combat.focus({ preventScroll: true });
    };
  }

  /* Le combat : on calcule tout d'abord, puis on rejoue coup par coup. */
  async function lutter(miennes: Carte[]): Promise<void> {
    presse = calme();
    const equipes: [Carte[], Carte[]] = [miennes, booster()];
    const issue = combattre(equipes);
    const ecrit = ecrire(TOI, {
      action: "combat", attaquant: TOI, defenseur: BOT,
      cartesAttaquant: equipes[0].map((c) => c.nom[0]), cartesDefenseur: equipes[1].map((c) => c.nom[0]),
      gagnant: issue.gagnant ? BOT : TOI, manches: issue.manches,
    });
    plateau.dataset.scene = "combat";
    mot.setAttribute("aria-live", "off");
    const camps = equipes.map((e, i) => new Camp(e, i ? "BotDebutant" : dire(l, "Toi", "You"), i === 0, l));
    plateau.replaceChildren(camps[0].racine, el("span", "bb-vs", "VS"), camps[1].racine);
    mot.textContent = dire(l, "La plus rapide frappe d'abord.", "The fastest strikes first.");
    const passer = bouton(dire(l, "Aller au résultat", "Skip to the result"), "btn", () => {
      presse = true;
      window.clearTimeout(minuterie);
      reprendre?.();
    });
    actions.replaceChildren(passer);
    passer.focus({ preventScroll: true });
    await attendre(1000);
    for (const coup of issue.coups) {
      jouerCoup(coup, camps);
      await attendre(coup.critique ? 1050 : 800);
      if (coup.reste === 0 && camps[1 - coup.camp].remplacer()) await attendre(420);
    }
    conclure(issue.gagnant === 0, issue.manches, await ecrit);
  }

  function jouerCoup(c: Coup, camps: Camp[]): void {
    const sens = c.camp ? -1 : 1;
    const cible = camps[1 - c.camp];
    animer(camps[c.camp].active, [{ transform: "none" }, { transform: `translateX(${-sens * 9}%) rotate(${-sens * 3}deg)`, offset: 0.25 }, { transform: `translateX(${sens * 34}%) rotate(${sens * 5}deg)`, offset: 0.5 }, { transform: "none" }], 520);
    animer(cible.active, [{ transform: "none" }, { transform: `translateX(${sens * 9}%) rotate(${sens * 4}deg)`, filter: "brightness(1.9)" }, { transform: `translateX(${-sens * 4}%)` }, { transform: "none" }], 380, { delay: 250 });
    if (!presse) son.jouer(c.critique ? "critique" : "coup");
    cible.blesser(c, presse);
    const [a, b] = [c.attaquant.nom[n], c.cible.nom[n]];
    mot.textContent = [
      dire(l, `${a} frappe ${b}\u00a0: ${c.degats}.`, `${a} hits ${b}: ${c.degats}.`),
      c.critique ? dire(l, "Coup critique !", "Critical hit!") : "",
      c.avantage > 0 ? dire(l, "Famille dominante.", "Family advantage.") : c.avantage < 0 ? dire(l, "Famille dominée.", "Family disadvantage.") : "",
      c.reste ? "" : "K.-O.",
    ].filter(Boolean).join(" ");
  }

  function conclure(gagne: boolean, manches: number, b: Bloc): void {
    son.jouer(gagne ? "victoire" : "defaite");
    mot.setAttribute("aria-live", "polite");
    const verdict = el("p", `bb-verdict ${gagne ? "gagne" : "perdu"}`, gagne ? dire(l, "Victoire !", "Victory!") : dire(l, "Défaite", "Defeat"));
    plateau.append(verdict);
    presse = calme();
    animer(verdict, [{ transform: "translateY(-50%) scaleY(0)" }, { transform: "translateY(-50%) scaleY(1)" }], 260);
    mot.textContent = dire(l,
      `${gagne ? "Tu gagnes" : "Le bot gagne"} en ${manches} manche${manches > 1 ? "s" : ""}. C'est écrit dans le bloc\u00a0${b.id}.`,
      `${gagne ? "You win" : "The bot wins"} in ${manches} round${manches > 1 ? "s" : ""}. It is written in block ${b.id}.`);
    const encore = bouton(dire(l, "Un autre booster", "Another booster"), "btn btn-plein", proposer);
    actions.replaceChildren(encore);
    encore.focus({ preventScroll: true });
  }

  proposer();
  return bloc("div", "bb-table", plateau, mot, actions);
}

/** Un cote de l'arene : son banc, sa carte en jeu et sa barre de vie. */
class Camp {
  readonly racine: HTMLElement;
  readonly active = el("span", "bb-active");
  private readonly banc: HTMLElement[];
  private readonly jauge = el("i");
  private readonly pv = el("span", "bb-pv");
  private readonly equipe: Carte[];
  private readonly l: Langue;
  private rang = 0;

  constructor(equipe: Carte[], nom: string, moi: boolean, l: Langue) {
    this.equipe = equipe;
    this.l = l;
    this.banc = equipe.map((c) => bloc("li", "", image(`/img/blockbeast/${c.id}.svg`, c.nom[rang(l)], 400, 300)));
    this.racine = bloc("div", "bb-camp",
      el("p", `bb-qui${moi ? " moi" : ""}`, nom), bloc("ul", "bb-banc", ...this.banc), this.active,
      bloc("span", "bb-jauge", this.jauge), this.pv);
    this.entrer();
  }

  private entrer(): void {
    const c = this.equipe[this.rang];
    this.active.replaceChildren(carte(c, this.l));
    this.active.classList.remove("ko");
    this.banc.forEach((x, i) => { x.className = i < this.rang ? "sorti" : i === this.rang ? "joue" : ""; });
    this.vie(c.pv);
  }

  private vie(reste: number): void {
    const total = this.equipe[this.rang].pv;
    this.jauge.style.width = `${(reste / total) * 100}%`;
    this.pv.textContent = `${reste} / ${total} ${dire(this.l, "PV", "HP")}`;
  }

  blesser(c: Coup, presse: boolean): void {
    this.vie(c.reste);
    if (!presse) {
      const d = el("span", `bb-degats${c.critique ? " critique" : ""}`, `-${c.degats}`);
      this.active.append(d);
      window.setTimeout(() => d.remove(), 900);
    }
    if (c.reste === 0) this.active.classList.add("ko");
  }

  /** Fait entrer la suivante. Faux s'il n'y a plus personne. */
  remplacer(): boolean {
    if (this.rang + 1 === this.equipe.length) {
      this.banc[this.rang].className = "sorti";
      return false;
    }
    this.rang++;
    this.entrer();
    return true;
  }
}

/* ------------------------------------------------- la chaine */

const GENESE = 1767225600; // 1er janvier 2026

interface Contenu { action: string; cartes?: { nom: string }[]; gagnant?: number; pseudo?: string }

/** Une phrase pour le contenu d'un bloc, meme trafique a la main. */
function resumer(contenu: string, l: Langue): string {
  let c: Contenu;
  try {
    c = JSON.parse(contenu) as Contenu;
  } catch {
    return dire(l, "Contenu illisible", "Unreadable content");
  }
  switch (c?.action) {
    case "genese": return dire(l, "Le premier bloc", "The first block");
    case "booster": return Array.isArray(c.cartes) ? c.cartes.map((x) => x?.nom).join(", ") : "Booster";
    case "combat": return c.gagnant === TOI ? dire(l, "Combat gagné", "Battle won") : dire(l, "Combat perdu", "Battle lost");
    default: return dire(l, "Une action", "An action");
  }
}

/** Le mensonge qui arrange le joueur. */
function truquer(contenu: string): string {
  if (contenu.includes('"action":"combat"')) {
    return contenu.replace(/"gagnant":(\d)/, (_, g: string) => `"gagnant":${g === "1" ? BOT : TOI}`);
  }
  const voulu = contenu.includes('"nom":"Dragon"') ? "Griffon" : "Dragon";
  return contenu.replace(/"nom":"[^"]*"/, `"nom":"${voulu}"`);
}

function chaine(l: Langue, son: Bruiteur): { racine: HTMLElement; ecrire: Ecrire } {
  const liste = el("ol", "bb-blocs");
  liste.tabIndex = 0;
  liste.setAttribute("aria-label", dire(l, "Les blocs de la chaîne", "The blocks of the chain"));
  const bilan = el("p", "bb-bilan");
  bilan.setAttribute("role", "status");
  const reparer = bouton(dire(l, "Remettre comme avant", "Put it back"), "btn", () => faire(async () => {
    blocs.splice(0, blocs.length, ...propres.map((b) => ({ ...b })));
    await dessiner();
  }));
  const blocs: Bloc[] = [];
  let propres: Bloc[] = [];
  let casse = false;

  // Une action a la fois : deux minages en meme temps feraient une fourche.
  let file: Promise<unknown> = Promise.resolve();
  const faire = <T>(f: () => Promise<T>): Promise<T> => {
    const suite = file.then(f);
    file = suite.catch(() => undefined);
    return suite;
  };

  const court = (e: string): string => `${e.slice(0, 10)}…${e.slice(-4)}`;

  function montrer(b: Bloc, i: number): HTMLElement {
    const icones: [string, string][] = [["combat", EPEE], ["booster", PAQUET]];
    const trace = icones.find(([a]) => b.contenu.includes(`"action":"${a}"`))?.[1] ?? CUBE;
    const texte = el("textarea", "bb-contenu");
    texte.value = b.contenu;
    texte.rows = 4;
    texte.spellcheck = false;
    texte.setAttribute("aria-label", dire(l, `Contenu du bloc ${b.id}`, `Content of block ${b.id}`));
    texte.addEventListener("change", () => faire(async () => { blocs[i].contenu = texte.value; await dessiner(); }));
    const dl = el("dl");
    for (const [t, d] of [
      [dire(l, "Avant lui", "Before it"), court(b.precedent)],
      [dire(l, "Empreinte", "Hash"), court(b.empreinte)],
    ]) dl.append(bloc("div", "", el("dt", undefined, t), el("dd", undefined, d)));
    return bloc("li", "bb-bloc",
      bloc("p", "bb-bloc-nom", icone(trace), dire(l, `Bloc ${b.id}`, `Block ${b.id}`)),
      el("p", "bb-bloc-quoi", resumer(b.contenu, l)), texte, dl, el("p", "bb-bloc-etat"));
  }

  async function dessiner(): Promise<void> {
    const faute = await verifier(blocs);
    const place = liste.scrollLeft;
    liste.replaceChildren(...blocs.map(montrer));
    liste.scrollLeft = place;
    blocs.forEach((b, i) => {
      const li = liste.children[i] as HTMLElement;
      const etat = li.lastElementChild as HTMLElement;
      const mauvais = faute !== null && i >= faute.rang;
      li.classList.toggle("casse", mauvais);
      if (!mauvais) {
        etat.textContent = dire(l, "Intact", "Intact");
        if (i) li.append(bouton(dire(l, "Tricher", "Cheat"), "btn", () => faire(async () => { b.contenu = truquer(b.contenu); await dessiner(); })));
        return;
      }
      if (i > faute.rang) {
        etat.textContent = dire(l, "Repose sur un bloc faux", "Rests on a false block");
        return;
      }
      etat.textContent = faute.defaut === "empreinte"
        ? dire(l, "Contenu modifié après coup", "Content changed afterwards")
        : dire(l, "Lien rompu avec le précédent", "Broken link to the previous one");
      li.append(bouton(dire(l, "Le resceller", "Seal it again"), "btn", () => faire(async () => {
        blocs[i] = await miner(blocs[i - 1], b.auteur, b.contenu, b.ts);
        son.jouer("forge");
        await dessiner();
      })));
    });
    const change = blocs.some((b, i) => b.empreinte !== propres[i]?.empreinte || b.contenu !== propres[i]?.contenu);
    reparer.hidden = !change;
    if (faute) {
      const restants = blocs.length - faute.rang;
      bilan.textContent = dire(l,
        `Triche repérée au bloc ${faute.rang}. ${restants} bloc${restants > 1 ? "s ne valent" : " ne vaut"} plus rien.`,
        `Tampering found at block ${faute.rang}. ${restants} block${restants > 1 ? "s are" : " is"} now worthless.`);
      if (!casse) son.jouer("casse");
    } else {
      bilan.textContent = change
        ? dire(l, "Tout est rescellé, et le mensonge tient. Il faut avoir noté l'ancienne empreinte ailleurs pour s'en apercevoir.",
          "Everything is sealed again, and the lie holds. Only someone who wrote down the old hash would notice.")
        : dire(l, "Chaîne intacte.", "The chain is intact.");
    }
    bilan.classList.toggle("casse", faute !== null);
    casse = faute !== null;
  }

  const ajouter = async (auteur: number, contenu: object, ts?: number): Promise<Bloc> => {
    const b = await miner(blocs[blocs.length - 1], auteur, JSON.stringify(contenu), ts);
    blocs.push(b);
    propres = [...propres, { ...b }];
    await dessiner();
    liste.scrollTo({ left: liste.scrollWidth, behavior: calme() ? "auto" : "smooth" });
    return b;
  };
  /** On n'ajoute rien derriere un mensonge : la chaine redevient d'abord vraie. */
  const ecrire: Ecrire = (auteur, contenu) => faire(async () => {
    blocs.splice(0, blocs.length, ...propres.map((b) => ({ ...b })));
    return ajouter(auteur, contenu);
  });

  void faire(async () => {
    await ajouter(0, { action: "genese" }, GENESE);
    await ajouter(BOT, { action: "booster", joueur: BOT, cartes: [{ id: 41, nom: "Oie" }, { id: 42, nom: "Lapin" }, { id: 43, nom: "Chameau" }] }, GENESE + 3600);
    await ajouter(BOT, { action: "combat", attaquant: BOT, defenseur: TOI, cartesAttaquant: ["Oie", "Lapin", "Chameau"], cartesDefenseur: ["Canard", "Hamster", "Renard"], gagnant: BOT, manches: 7 }, GENESE + 7200);
    liste.scrollLeft = 0;
  });
  return { racine: bloc("div", "bb-chaine", liste, bloc("div", "bb-pied", bilan, reparer)), ecrire };
}

export function signature(l: Langue): HTMLElement {
  const son = bruitages();
  surSortie(son.fermer);
  const { racine, ecrire } = chaine(l, son);
  const muet = bouton("", "bb-son", () => regler(son.basculer()));
  const regler = (ouvert: boolean): void => {
    muet.textContent = ouvert ? dire(l, "Couper le son", "Mute") : dire(l, "Mettre le son", "Sound on");
    muet.classList.toggle("ouvert", ouvert);
  };
  regler(false);
  const jeu = table(l, son, ecrire);
  jeu.append(muet);
  return bloc("section", "signature bb",
    el("h2", undefined, dire(l, "Ouvre un booster", "Open a booster")),
    el("p", "sous-titre", dire(l,
      "Les 52 créatures, les chances de tirage et les règles du combat sont celles du jeu.",
      "The 52 creatures, the draw odds and the battle rules are the game's own.")),
    jeu,
    el("h2", undefined, dire(l, "Puis essaie de tricher", "Then try to cheat")),
    el("p", "sous-titre", dire(l,
      "Ton tirage et ton combat sont scellés ici, chacun avec l'empreinte du précédent. Change un résultat et regarde la suite.",
      "Your draw and your battle are sealed here, each with the hash of the one before. Change a result and watch what follows.")),
    racine);
}

/* ------------------------------------------------- le vrai jeu */

export function galerie(l: Langue): HTMLElement {
  const film = (nom: string, h: number, titre: string, legende: string): HTMLElement =>
    bloc("figure", "", video(`/img/blockbeast/${nom}.mp4`, titre, 960, h, `/img/blockbeast/${nom}.webp`), el("figcaption", undefined, legende));
  return bloc("section", "galerie",
    el("h2", undefined, dire(l, "Le vrai jeu", "The real game")),
    bloc("div", "bb-films",
      film("bureau", 634, dire(l, "Ouverture d'un booster puis combat dans le client JavaFX", "Opening a booster, then a battle in the JavaFX client"),
        dire(l, "Le client de bureau, en JavaFX", "The desktop client, in JavaFX")),
      film("terminal", 652, dire(l, "Ouverture d'un booster puis combat dans le terminal", "Opening a booster, then a battle in the terminal"),
        dire(l, "Le même serveur, joué dans un terminal avec les flèches", "The same server, played in a terminal with the arrow keys"))),
    bloc("p", "bb-lire", lien("https://github.com/CodeByHaamza/blockbeast/blob/main/docs/ARCHITECTURE.md", dire(l, "Comment c'est construit", "How it is built"), "btn")));
}
