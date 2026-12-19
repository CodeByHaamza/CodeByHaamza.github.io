// Case 39 : la ruelle sous la pluie, une petite enquete a resoudre, et un
// tourne-disque. L'affaire d'ici est inventee pour cette page : rien ne
// devoile celles du jeu.

import type { Langue } from "../contenu/donnees";
import { arrivee, bloc, bouton, calme, dire, el, image, lien, surSortie, video } from "../ui";

type Texte = [fr: string, en: string];

/* ------------------------------------------------- le titre */

/** Des lettres decoupees dans un journal. */
export function titre(): Node {
  const mot = el("span", "n39-titre");
  mot.setAttribute("aria-hidden", "true");
  for (const c of "CASE 39") mot.append(c === " " ? el("span", "n39-vide") : el("span", "n39-lettre", c));
  const f = document.createDocumentFragment();
  f.append(el("span", "cache", "Case 39"), mot);
  return f;
}

/* ------------------------------------------------- la ruelle */

/** Il entre par la gauche, et s'arrete sous la lampe. */
export function decor(): HTMLElement {
  const rue = image("/img/case-39/ruelle.webp", "", 384, 202, "n39-rue");
  rue.loading = "eager";
  const d = bloc("div", `n39-scene${arrivee() ? " arrive" : ""}`,
    bloc("div", "n39-plan", rue, el("span", "n39-neon"),
      bloc("span", "n39-lui", el("i", "n39-marche"), el("i", "n39-debout"), el("b", "n39-braise")),
      el("span", "n39-pluie loin"), el("span", "n39-pluie")));
  d.setAttribute("aria-hidden", "true");
  return d;
}

/* ------------------------------------------------- l'affaire */

interface Carte {
  id: string;
  temoin?: boolean;
  nom: Texte;
  dit: Texte;
  dessin: string;
}

const TETE = '<path class="o" d="M0 0h160v100H0z"/><path class="r" d="M62 0h98v100H24z"/>';
const CARTES: Carte[] = [
  { id: "journal",
    nom: ["Le journal du serveur", "The server log"],
    dit: ["18 h 04 : un push sur main, depuis le poste de la salle 2. Pas un seul test lancé.", "6:04 p.m.: a push to main, from the machine in room 2. Not a single test was run."],
    dessin: '<path class="n" d="M18 12h124v66H18zM62 78h36v10H62zM48 88h64v5H48z"/><path class="t" d="M28 26h46M28 37h70M28 48h34"/><path class="tr" d="M28 60h84"/><path class="r" d="M118 55h8v10h-8z"/>' },
  { id: "lead", temoin: true,
    nom: ["La lead", "The lead"],
    dit: ["« À 18 h 04, j'avais un client au téléphone. Il ne s'arrêtait plus. »", "“At 6:04 I had a client on the phone. He would not stop.”"],
    dessin: `${TETE}<path class="n" d="M34 100c2-20 18-26 34-28l-1-8C54 58 52 40 58 28c-4-14 12-22 22-18 14-6 28 6 24 22 6 14 2 28-10 33l-1 8c16 2 32 8 34 27z"/><path class="n" d="M72 12c-2-14 18-14 16 0z"/><path class="p" d="M68 40h10v3H68zM86 40h9v3h-9zM76 56h12v2H76z"/><path class="p" d="M104 26c8 0 12 6 12 18s-4 20-12 20v-9c3 0 4-4 4-10s-1-10-4-10z"/>` },
  { id: "tasse",
    nom: ["Une tasse, salle 2", "A mug, room 2"],
    dit: ["Encore tiède à 18 h 20. Dessus, au feutre : STAGIAIRE.", "Still lukewarm at 6:20. On the side, in marker: INTERN."],
    dessin: '<path class="n" d="M48 38h56v42c0 8-6 12-14 12H62c-8 0-14-4-14-12z"/><path class="tn" d="M104 48c20-4 20 28 0 26"/><path class="p" d="M56 56h40v12H56z"/><path class="tr" d="M62 62h28"/><path class="tf" d="M62 30c-6-8 6-10 0-20M78 30c-6-8 6-10 0-20M94 30c-6-8 6-10 0-20"/>' },
  { id: "admin", temoin: true,
    nom: ["L'admin", "The sysadmin"],
    dit: ["« La salle 2 ? Je n'y ai pas mis les pieds de la semaine. Elle sent le chou. »", "“Room 2? I have not set foot in there all week. It smells of cabbage.”"],
    dessin: `${TETE}<path class="n" d="M30 100c2-20 20-25 36-27l-1-8c-8-6-11-18-9-29H42c8-6 16-8 18-10l4-16c10-6 24-6 34 0l4 16c2 2 10 4 18 10h-14c2 11-1 23-9 29l-1 8c16 2 34 7 36 27z"/><path class="p" d="M66 43h11v3H66zM85 43h10v3H85z"/><path class="g" d="M62 52c8 6 30 6 38 0-1 12-8 20-19 20S63 64 62 52z"/><path class="r" d="M62 22h38v5H62z"/>` },
  { id: "telephone",
    nom: ["Le relevé du téléphone", "The phone record"],
    dit: ["Poste de la lead. Un seul appel, de 17 h 31 à 18 h 12.", "The lead's desk. One call, from 5:31 to 6:12 p.m."],
    dessin: '<path class="n" d="M40 88c0-24 8-38 22-42h36c14 4 22 18 22 42z"/><path class="n" d="M30 30c0-18 100-18 100 0v12h-26V32H56v10H30z"/><circle class="p" cx="80" cy="66" r="17"/><circle class="n" cx="80" cy="66" r="6"/><path class="pt" d="M80 53v.1M89 57v.1M93 66v.1M89 75v.1M80 79v.1M71 75v.1M67 66v.1M71 57v.1"/>' },
  { id: "stagiaire", temoin: true,
    nom: ["Le stagiaire", "The intern"],
    dit: ["« Je suis parti à 18 h pile. J'ai même laissé mon café. »", "“I left at six on the dot. I even left my coffee behind.”"],
    dessin: `${TETE}<path class="n" d="M38 100c2-18 16-23 32-25l-1-8c-9-5-12-17-10-28-4-16 8-28 22-28 16 0 26 12 22 28 2 11-1 23-10 28l-1 8c16 2 30 7 32 25z"/><path class="n" d="M58 30c4-22 42-24 46-2l20 3v4H58z"/><path class="p" d="M69 43h9v3h-9zM86 43h9v3h-9zM78 57h9v2h-9z"/><path class="r" d="M52 77l8-2 4 25h-9zM106 75l8 2-3 23h-9z"/>` },
  { id: "badge",
    nom: ["Le lecteur de badges", "The badge reader"],
    dit: ["Salle 2, vendredi. 14 h 10 : stagiaire. 17 h 58 : admin. Personne d'autre.", "Room 2, Friday. 2:10 p.m.: intern. 5:58 p.m.: sysadmin. Nobody else."],
    dessin: '<path class="n" d="M34 10h48v80H34z"/><path class="p" d="M42 18h32v16H42z"/><circle class="r" cx="58" cy="48" r="6"/><path class="pt" d="M47 64v.1M58 64v.1M69 64v.1M47 75v.1M58 75v.1M69 75v.1"/><g transform="rotate(14 112 52)"><path class="o" d="M90 24h44v58H90z"/><path class="tn" d="M90 24h44v58H90z"/><path class="r" d="M90 24h44v12H90z"/><path class="n" d="M100 62c0-8 24-8 24 0zM106 48a6 6 0 1 1 12 0 6 6 0 1 1-12 0z"/></g>' },
];

const RAISONS: { id: string; mot: Texte }[] = [
  { id: "heure", mot: ["L'heure", "The time"] },
  { id: "lieu", mot: ["Le lieu", "The place"] },
  { id: "objet", mot: ["L'objet", "The object"] },
];

/** Ce que l'inspecteur marmonne pour une paire qui ne se contredit pas. */
const PAIRES: Record<string, Texte> = {
  "lead telephone": ["Ces deux-là sont d'accord. Elle était bien au bout du fil.", "Those two agree. She really was on the line."],
  "badge journal": ["Quelqu'un entre à 17 h 58, et ça casse à 18 h 04. Ça se suit, ça ne se contredit pas. Cherche qui ment.", "Somebody walks in at 5:58, and it breaks at 6:04. One follows the other. Now find who is lying."],
  "stagiaire tasse": ["Il dit avoir laissé son café, et le café est là. Dommage, il avait une tête de coupable.", "He says he left his coffee, and there it is. Shame, he had the face for it."],
  "badge stagiaire": ["Il est passé à 14 h 10. Il n'a jamais dit le contraire.", "He went in at 2:10. He never said he did not."],
  "badge tasse": ["Sa tasse, son badge. Ça colle, et ça ne casse pas une prod.", "His mug, his badge. It fits, and it never broke a server."],
  "admin journal": ["Le journal dit d'où c'est parti. Pas qui était assis là. Il te faut un nom sur cette porte.", "The log says where it came from. Not who was sitting there. You need a name on that door."],
  "journal stagiaire": ["À 18 h 04 il était dans l'escalier, à l'entendre. Rien ici ne dit l'inverse.", "At 6:04 he was on the stairs, he says. Nothing here proves otherwise."],
  "journal lead": ["Elle téléphonait, et quelqu'un a poussé. Les deux peuvent être vraies.", "She was on the phone, and somebody pushed. Both can be true."],
};
const RATE: Texte = ["Non. Les deux peuvent être vraies en même temps.", "No. Both can be true at the same time."];

const NS = "http://www.w3.org/2000/svg";

function dessin(c: Carte): SVGSVGElement {
  const s = document.createElementNS(NS, "svg");
  s.setAttribute("viewBox", "0 0 160 100");
  s.setAttribute("aria-hidden", "true");
  s.innerHTML = c.dessin; // Du texte ecrit plus haut, jamais par un visiteur.
  return s;
}

export function signature(l: Langue): HTMLElement {
  const n = l === "fr" ? 0 : 1;
  let choisies: HTMLButtonElement[] = [];
  let close = false;

  const liege = el("div", "n39-liege");
  const toile = document.createElementNS(NS, "svg");
  toile.setAttribute("class", "n39-fils");
  toile.setAttribute("aria-hidden", "true");
  const mot = el("p", "n39-mot");
  mot.setAttribute("role", "status");
  const choix = el("div", "n39-choix");

  /** Le milieu de la punaise, dans le repere du tableau. */
  const punaise = (b: HTMLElement): [number, number] => {
    const p = (b.querySelector(".n39-punaise") as HTMLElement).getBoundingClientRect();
    const t = liege.getBoundingClientRect();
    return [p.x + p.width / 2 - t.x, p.y + p.height / 2 - t.y];
  };
  const trace = ([x, y]: [number, number], [u, v]: [number, number]): string => {
    const creux = Math.min(60, Math.hypot(u - x, v - y) * 0.16);
    return `M${x} ${y}Q${(x + u) / 2} ${(y + v) / 2 + creux} ${u} ${v}`;
  };
  const fil = (d: string, classe = ""): SVGPathElement => {
    const p = document.createElementNS(NS, "path");
    p.setAttribute("d", d);
    p.setAttribute("class", `n39-fil ${classe}`);
    toile.append(p);
    return p;
  };
  const tendre = (classe = "") => {
    toile.replaceChildren();
    if (choisies.length === 2) fil(trace(punaise(choisies[0]), punaise(choisies[1])), classe);
  };

  const parle = (t: string) => { mot.textContent = t; };
  function lacher(): void {
    for (const b of choisies) b.setAttribute("aria-pressed", "false");
    choisies = [];
    choix.replaceChildren();
  }
  function casser(texte: Texte): void {
    const b = choisies[1];
    tendre("casse");
    lacher();
    parle(texte[n]);
    b.focus({ preventScroll: true });
    if (calme()) toile.replaceChildren();
  }
  function juger(raison: string): void {
    const paire = choisies.map((b) => b.dataset.id as string).sort().join(" ");
    if (paire !== "admin badge") { casser(PAIRES[paire] ?? RATE); return; }
    if (raison !== "lieu") {
      parle(dire(l,
        "Tu tiens quelque chose. Elles se contredisent, mais pas là-dessus.",
        "You are onto something. They clash, but not over that."));
      return;
    }
    classer();
  }
  function classer(): void {
    close = true;
    tendre("tenu");
    liege.classList.add("classe");
    for (const b of liege.querySelectorAll("button")) b.disabled = true;
    parle(dire(l,
      "« Bon, d'accord. C'était une virgule. Une seule. » L'admin l'a corrigée à 18 h 40, avant de rentrer. Le stagiaire a eu droit à un café chaud.",
      "“All right, fine. It was one comma. One.” The sysadmin fixed it at 6:40, before going home. The intern got a fresh coffee."));
    const encore = bouton(dire(l, "Remettre les cartes", "Put the cards back"), "btn", ouvrir);
    choix.replaceChildren(
      lien("https://github.com/CodeByHaamza/case-39", dire(l, "Ouvrir un vrai dossier", "Open a real case"), "btn btn-plein"), encore);
    encore.focus({ preventScroll: true });
  }
  function prendre(b: HTMLButtonElement): void {
    if (close) return;
    toile.replaceChildren();
    if (choisies.includes(b)) { lacher(); accueillir(); return; }
    if (choisies.length === 2) lacher();
    choisies.push(b);
    b.setAttribute("aria-pressed", "true");
    if (choisies.length === 1) {
      parle(dire(l, "Et quelle carte dit le contraire ?", "And which card says otherwise?"));
      return;
    }
    tendre(calme() ? "" : "neuf");
    parle(dire(l, "Qu'est-ce qui ne colle pas ?", "What does not fit?"));
    choix.replaceChildren(...RAISONS.map((r) => bouton(r.mot[n], "n39-raison", () => juger(r.id))));
    (choix.firstElementChild as HTMLElement).focus({ preventScroll: true });
  }
  const accueillir = () => parle(dire(l,
    "Deux cartes ne peuvent pas être vraies ensemble. Clique sur l'une, puis sur l'autre.",
    "Two cards cannot both be true. Click one, then the other."));
  function ouvrir(): void {
    const rejoue = close;
    close = false;
    liege.classList.remove("classe");
    for (const b of liege.querySelectorAll("button")) b.disabled = false;
    lacher();
    toile.replaceChildren();
    accueillir();
    if (rejoue) liege.querySelector("button")?.focus({ preventScroll: true });
  }

  liege.append(bloc("div", "n39-dossier",
    el("span", "n39-cote", dire(l, "Dossier 39 bis", "Case 39½")),
    el("strong", undefined, dire(l, "Vendredi, 18 h 20. La prod est par terre.", "Friday, 6:20 p.m. Production is down.")),
    el("span", undefined, dire(l,
      "Trois personnes étaient encore au bureau. Aucune n'a rien fait, bien sûr.",
      "Three people were still at the office. None of them did anything, of course."))));
  for (const c of CARTES) {
    const b = bouton("", `n39-carte${c.temoin ? " temoin" : ""}`, () => prendre(b));
    b.dataset.id = c.id;
    b.setAttribute("aria-pressed", "false");
    b.append(el("i", "n39-punaise"), dessin(c), el("strong", undefined, c.nom[n]), el("span", undefined, c.dit[n]));
    liege.append(b);
  }
  liege.append(toile, bloc("p", "n39-tampon", dire(l, "Classé", "Closed")));

  // Le fil suit la souris tant qu'il n'est accroche que d'un cote.
  liege.addEventListener("pointermove", (ev) => {
    if (ev.pointerType !== "mouse" || choisies.length !== 1 || close) return;
    const t = liege.getBoundingClientRect();
    toile.replaceChildren();
    fil(trace(punaise(choisies[0]), [ev.clientX - t.x, ev.clientY - t.y]), "libre");
  });
  liege.addEventListener("pointerleave", () => { if (choisies.length === 1) toile.replaceChildren(); });
  const taille = new ResizeObserver(() => { if (choisies.length === 2) tendre(close ? "tenu" : ""); });
  taille.observe(liege);
  surSortie(() => taille.disconnect());

  ouvrir();
  const s = bloc("section", "signature n39",
    el("h2", undefined, dire(l, "Une petite affaire, pour te faire la main", "A small case, to get your hand in")),
    el("p", "sous-titre", dire(l,
      "C'est le geste du jeu : relier deux cartes qui se contredisent, et dire pourquoi. Ici un seul fil suffit. Dans le vrai, il en faut trois à la fois, et on ne te dit pas lequel est faux.",
      "This is the move the game is built on: tie two cards that contradict each other, and say why. One thread is enough here. The real game wants three at once, and will not say which one is wrong.")),
    bloc("div", "n39-table", liege, bloc("div", "n39-carnet", mot, choix)));
  s.addEventListener("keydown", (ev) => {
    if (ev.key !== "Escape" || close || !choisies.length) return;
    const b = choisies[choisies.length - 1];
    toile.replaceChildren();
    lacher();
    accueillir();
    b.focus({ preventScroll: true });
  });
  return s;
}

/* ------------------------------------------------- le tourne-disque */

const DISQUES: Texte[] = [
  ["La Dernière Note", "The Last Note"],
  ["La Dernière Course", "The Last Fare"],
  ["Le Dernier Dimanche", "The Last Sunday"],
  ["Le générique", "The credits"],
];
const ENFACE: Texte[] = [
  ["Affaire 1, le club", "Case 1, the club"],
  ["Affaire 2, les taxis", "Case 2, the cabs"],
  ["Affaire 3, l'appartement", "Case 3, the apartment"],
  ["Quand tout est fini", "When it is all over"],
];
const minutes = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

function tourneDisque(l: Langue): HTMLElement {
  const n = l === "fr" ? 0 : 1;
  const son = new Audio();
  son.preload = "none";
  son.volume = 0.8;
  let quel = 0;

  const platine = bloc("div", "n39-platine",
    bloc("div", "n39-disque", el("span", "n39-rond", "39")), el("span", "n39-bras"));
  platine.setAttribute("aria-hidden", "true");
  const jouer = bouton("", "n39-lire", () => { if (son.paused) void lancer(); else son.pause(); });
  const nom = el("strong", "n39-morceau");
  const cherche = el("input", "n39-piste");
  cherche.type = "range";
  cherche.min = "0";
  cherche.max = "1000";
  cherche.value = "0";
  cherche.setAttribute("aria-label", dire(l, "Avancer dans le morceau", "Seek"));
  const heure = el("span", "n39-heure", "0:00");
  const pochettes = el("div", "n39-pochettes");

  async function lancer(): Promise<void> {
    if (!son.src) son.src = `/son/case-39/${quel + 1}.mp3`;
    try { await son.play(); } catch { montrer(); }
  }
  function montrer(): void {
    const joue = !son.paused;
    platine.classList.toggle("joue", joue);
    jouer.setAttribute("aria-label", joue ? "Pause" : dire(l, `Écouter ${DISQUES[quel][0]}`, `Play ${DISQUES[quel][1]}`));
    jouer.classList.toggle("joue", joue);
    nom.textContent = DISQUES[quel][n];
    [...pochettes.children].forEach((x, i) => x.setAttribute("aria-pressed", String(i === quel)));
  }
  DISQUES.forEach((d, i) => {
    const b = bouton("", "n39-pochette", () => {
      if (i === quel && !son.paused) { son.pause(); return; }
      if (i !== quel) { quel = i; son.src = `/son/case-39/${i + 1}.mp3`; }
      void lancer();
    });
    b.append(el("i", undefined, String(i + 1)), el("strong", undefined, d[n]), el("span", undefined, ENFACE[i][n]));
    pochettes.append(b);
  });
  for (const e of ["play", "pause", "ended"]) son.addEventListener(e, montrer);
  son.addEventListener("timeupdate", () => {
    const t = son.duration || 0;
    const part = t ? son.currentTime / t : 0;
    cherche.value = String(Math.round(part * 1000));
    cherche.style.setProperty("--part", `${part * 100}%`);
    cherche.setAttribute("aria-valuetext", minutes(son.currentTime));
    platine.style.setProperty("--part", String(part));
    heure.textContent = t ? `${minutes(son.currentTime)} / ${minutes(t)}` : "0:00";
  });
  cherche.addEventListener("input", () => {
    if (son.duration) son.currentTime = (Number(cherche.value) / 1000) * son.duration;
  });
  surSortie(() => { son.pause(); son.removeAttribute("src"); son.load(); });
  montrer();

  const s = bloc("div", "n39-musique",
    platine,
    bloc("div", "n39-droite",
      el("h2", undefined, dire(l, "Mets un disque", "Put a record on")),
      el("p", "sous-titre", dire(l,
        "Un morceau par affaire, et un pour la fin. Chaque note est écrite et jouée par un script Python, puis rayée comme un vieux disque.",
        "One tune per case, and one for the end. Every note is written and played by a Python script, then scratched like an old record.")),
      pochettes,
      bloc("div", "n39-barre", jouer, bloc("div", "n39-ligne", bloc("div", "n39-tete", nom, heure), cherche))));
  // Le disque du README mene ici. (Une ancre ouvrirait le terminal.)
  if (new URLSearchParams(location.search).has("disque")) {
    void document.fonts.ready.then(() => requestAnimationFrame(() => s.scrollIntoView({ block: "start", behavior: "instant" })));
  }
  return s;
}

/* ------------------------------------------------- les pieces */

const PIECES: [string, Texte][] = [
  ["bureau", ["Ton bureau. Le menu, c'est ce qui traîne dessus.", "Your office. The menu is whatever is lying on the desk."]],
  ["club", ["Le Velours Noir, vidé de son public.", "The Black Velvet, without its crowd."]],
  ["interrogatoire", ["Chacun a sa voix, et un sujet qu'il évite.", "Everyone has a voice, and a subject they avoid."]],
  ["tableau", ["Le tableau. Ces fils-là sont faux, au passage.", "The board. Those threads are wrong, by the way."]],
  ["taxis", ["Deuxième affaire : un dépôt de taxis sous la neige.", "Case two: a cab depot in the snow."]],
  ["appartement", ["Troisième affaire : un appartement à Brooklyn.", "Case three: an apartment in Brooklyn."]],
];

export function galerie(l: Langue): HTMLElement {
  const n = l === "fr" ? 0 : 1;
  const murs = el("div", "n39-photos");
  for (const [f, t] of PIECES) {
    murs.append(bloc("figure", "", image(`/img/case-39/${f}.webp`, "", 760, 500), el("figcaption", undefined, t[n])));
  }
  const film = video("/img/case-39/film.mp4",
    dire(l, "Une demi-minute de jeu : le bureau, la ruelle, le club, le tableau, les taxis, l'appartement", "Half a minute of play: the office, the alley, the club, the board, the cabs, the apartment"),
    800, 496, "/img/case-39/film.webp");
  film.classList.add("n39-film");
  return bloc("section", "galerie n39-galerie",
    tourneDisque(l),
    el("h2", undefined, dire(l, "Pièces à conviction", "Exhibits")),
    film, murs);
}
