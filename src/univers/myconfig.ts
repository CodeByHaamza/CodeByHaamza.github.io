// My Config : une piece du vrai PC, qu'on ouvre en tirant dessus.
//
// Trente images par piece, rendues dans Blender avec les modeles du projet
// (tools/blender/sequence.py). Elles ne se chargent que quand on en a besoin.

import type { Bi, Langue } from "../contenu/donnees";
import { bloc, boucle, bouton, calme, dire, el, image, lien, tempsArrete } from "../ui";

/** Une page du site, dans la langue du portfolio. */
const page = (l: Langue, adresse: string) =>
  `https://codebyhaamza.github.io/My-Config/${l === "en" ? "en/" : ""}${adresse}/`;
const IMAGES = 30;
const L = 1000;
const H = 660;

interface Piece { id: string; nom: string; genre: Bi; couleur: string; page: string }

const p = (id: string, nom: string, fr: string, en: string, couleur: string, page: string): Piece =>
  ({ id, nom, genre: { fr, en }, couleur, page });

const PIECES: Piece[] = [
  p("gpu", "RTX 5080", "Carte graphique", "Graphics card", "#a6ff3d", "composants/gpu"),
  p("cpu", "Ryzen 9 9950X3D", "Processeur", "Processor", "#ff8a57", "composants/cpu"),
  p("psu", "ROG Strix 1000P", "Alimentation", "Power supply", "#ffe53d", "composants/alimentation"),
  p("kb", "ROG Azoth 96 HE", "Clavier", "Keyboard", "#ff6fd2", "peripheriques/clavier"),
  p("mouse", "G502 X Plus", "Souris", "Mouse", "#4db8ff", "peripheriques/souris"),
  p("pad", "Xbox Wireless", "Manette", "Controller", "#4be36b", "peripheriques/manette"),
];

const fichier = (id: string, i: number) => `/img/my-config/${id}/${String(i).padStart(2, "0")}.webp`;

/** Les images d'une piece, chargees une seule fois. */
const deja = new Map<string, HTMLImageElement[]>();
function pellicule(id: string): HTMLImageElement[] {
  let liste = deja.get(id);
  if (!liste) {
    liste = Array.from({ length: IMAGES }, (_, i) => {
      const x = new Image();
      x.src = fichier(id, i);
      return x;
    });
    deja.set(id, liste);
  }
  return liste;
}

/** Une piece dessinee, dont l'ouverture suit `vise` (0 fermee, 1 ouverte). */
class Vue {
  readonly toile = el("canvas", "mc-toile");
  vise = 0;
  private ici = 0;
  private montre = "";
  private images: HTMLImageElement[] = [];
  private id = "";

  constructor(id: string) {
    this.toile.width = L;
    this.toile.height = H;
    this.poser(id);
  }

  poser(id: string): void {
    this.id = id;
    this.images = [];
    this.montre = "";
  }

  avancer(dt: number): void {
    if (!this.images.length) this.images = pellicule(this.id);
    this.ici += (this.vise - this.ici) * (calme() ? 1 : 1 - Math.exp(-dt * 9));
    let i = Math.round(this.ici * (IMAGES - 1));
    // Pas encore arrivee : la plus proche deja la.
    while (i > 0 && !this.images[i].naturalWidth) i--;
    const x = this.images[i];
    const cle = `${this.id}${i}`;
    if (!x.naturalWidth || cle === this.montre) return;
    this.montre = cle;
    const c = this.toile.getContext("2d") as CanvasRenderingContext2D;
    c.clearRect(0, 0, L, H);
    c.drawImage(x, 0, 0, L, H);
  }
}

/** Ouverte, fermee, ouverte : une respiration lente. */
const souffle = (t: number) => {
  const x = (t % 7) / 7;
  const y = x < 0.5 ? x * 2 : 2 - x * 2;
  return Math.min(1, Math.max(0, y * 1.5 - 0.25));
};

export function atelier(l: Langue, court = false): HTMLElement {
  let quelle = PIECES[0];
  let touche = false;
  let t = 0;
  const vue = new Vue(quelle.id);
  vue.toile.setAttribute("role", "img");

  const nom = el("strong", "mc-nom");
  const genre = el("span", "mc-genre");
  const voir = lien(page(l, quelle.page), "", "btn mc-voir");
  const curseur = el("input", "mc-curseur");
  curseur.type = "range";
  curseur.min = "0";
  curseur.max = "100";
  curseur.value = "0";
  curseur.setAttribute("aria-label", dire(l, "Démonter la pièce", "Take the part apart"));

  const regler = (v: number) => {
    vue.vise = Math.min(1, Math.max(0, v));
    curseur.value = String(Math.round(vue.vise * 100));
    curseur.style.setProperty("--p", `${vue.vise * 100}%`);
  };
  curseur.addEventListener("input", () => {
    touche = true;
    regler(Number(curseur.value) / 100);
  });

  const scene = bloc("div", "mc-scene", vue.toile);
  // On tire la piece vers la droite pour l'ouvrir, vers la gauche pour la fermer.
  let prise: { x: number; v: number } | null = null;
  scene.addEventListener("pointerdown", (e) => {
    prise = { x: e.clientX, v: vue.vise };
    touche = true;
    scene.setPointerCapture(e.pointerId);
  });
  scene.addEventListener("pointermove", (e) => {
    if (prise) regler(prise.v + (e.clientX - prise.x) / (scene.clientWidth * 0.55));
  });
  for (const fin of ["pointerup", "pointercancel"]) scene.addEventListener(fin, () => { prise = null; });

  const choix = el("div", "mc-choix");
  choix.setAttribute("role", "group");
  choix.setAttribute("aria-label", dire(l, "Choisir une pièce", "Choose a part"));
  const etabli = el("div", `mc-etabli${court ? " court" : ""}`);

  const prendre = (x: Piece) => {
    quelle = x;
    vue.poser(x.id);
    nom.textContent = x.nom;
    genre.textContent = x.genre[l];
    vue.toile.setAttribute("aria-label", dire(l, `${x.nom}, qui se démonte`, `${x.nom}, coming apart`));
    voir.href = page(l, x.page);
    voir.textContent = dire(l, "Voir sa page, en 3D", "See its page, in 3D");
    etabli.style.setProperty("--c", x.couleur);
    [...choix.children].forEach((b, i) => b.setAttribute("aria-pressed", String(PIECES[i] === x)));
  };
  for (const x of PIECES) {
    const b = bouton("", "mc-piece", () => {
      touche = false;
      t = 0.9;
      regler(0);
      prendre(x);
    });
    b.style.setProperty("--c", x.couleur);
    b.append(image(fichier(x.id, 0), "", L, H), el("span", undefined, x.genre[l]));
    choix.append(b);
  }
  prendre(quelle);

  boucle(scene, (dt) => {
    if (!touche && !calme() && !tempsArrete()) {
      t += dt;
      regler(souffle(t));
    }
    vue.avancer(dt);
  });

  etabli.append(
    scene,
    bloc("div", "mc-bas", bloc("p", "mc-titre", genre, nom), curseur, court ? null : voir),
    choix);
  return etabli;
}

export function signature(l: Langue): HTMLElement {
  return bloc("section", "signature",
    el("h2", undefined, dire(l, "Tire dessus, elle s'ouvre", "Pull it, it opens")),
    el("p", "sous-titre", dire(l,
      "Six des quinze modèles que j'ai construits. Chacun est fait de vrais morceaux, alors il se démonte vraiment.",
      "Six of the fifteen models I built. Each one is made of real pieces, so it really comes apart.")),
    atelier(l));
}

/** Dans l'en-tete, la carte graphique respire toute seule. */
export function decor(): HTMLElement {
  const vue = new Vue("gpu");
  const d = bloc("div", "mc-decor", vue.toile);
  d.setAttribute("aria-hidden", "true");
  let t = 0.6;
  if (calme()) vue.vise = 0.6;
  boucle(d, (dt) => {
    if (!calme()) {
      t += dt;
      vue.vise = souffle(t);
    }
    vue.avancer(dt);
  });
  return d;
}

/* ------------------------------------------------ toutes les pages */

interface Page { nom: Bi; adresse: string; vue: string }
const g = (adresse: string, vue: string, fr: string, en = fr): Page => ({ adresse, vue, nom: { fr, en } });

const FAMILLES: { nom: Bi; pages: Page[] }[] = [
  {
    nom: { fr: "Sous la vitre", en: "Behind the glass" },
    pages: [
      g("composants/gpu", "gpu", "Carte graphique", "Graphics card"),
      g("composants/cpu", "cpu", "Processeur", "Processor"),
      g("composants/ram", "ram", "Mémoire", "Memory"),
      g("composants/watercooling", "watercooling", "Watercooling", "Liquid cooling"),
      g("composants/stockage", "stockage", "Stockage", "Storage"),
      g("composants/carte-mere", "carte-mere", "Carte mère", "Motherboard"),
      g("composants/alimentation", "alimentation", "Alimentation", "Power supply"),
      g("composants/boitier", "boitier", "Boîtier", "Case"),
    ],
  },
  {
    nom: { fr: "Sous les mains", en: "Under my hands" },
    pages: [
      g("peripheriques/ecrans", "ecrans", "Écrans", "Monitors"),
      g("peripheriques/clavier", "clavier", "Clavier", "Keyboard"),
      g("peripheriques/souris", "souris", "Souris", "Mouse"),
      g("peripheriques/manette", "manette", "Manette", "Controller"),
    ],
  },
  {
    nom: { fr: "À l'écran", en: "On screen" },
    pages: [
      g("jeux/cyberpunk-2077", "jeux", "Cyberpunk 2077"),
      g("jeux/persona-3-reload", "jeux", "Persona 3 Reload"),
      g("jeux/persona-5-royal", "jeux", "Persona 5 Royal"),
      g("jeux/resident-evil-4", "jeux", "Resident Evil 4"),
      g("jeux/portal-2", "jeux", "Portal 2"),
      g("jeux/black-myth-wukong", "jeux", "Black Myth: Wukong"),
      g("jeux/bleach-rebirth-of-souls", "jeux", "Bleach Rebirth of Souls"),
      g("jeux/lethal-company", "jeux", "Lethal Company"),
      g("jeux/megabonk", "jeux", "Megabonk"),
      g("jeux/red-dead-redemption-2", "jeux", "Red Dead Redemption 2"),
      g("jeux/hollow-knight", "jeux", "Hollow Knight"),
      g("jeux/undertale", "jeux", "Undertale"),
    ],
  },
  {
    nom: { fr: "En arrière-plan", en: "In the background" },
    pages: [
      g("logiciels/vscode", "vscode", "VS Code"),
      g("logiciels/docker", "docker", "Docker"),
      g("logiciels/github", "github", "Git et GitHub", "Git and GitHub"),
      g("logiciels/terminal", "terminal", "Terminal"),
      g("logiciels/blender", "blender", "Blender"),
      g("logiciels/obsidian", "obsidian", "Obsidian"),
      g("logiciels/vlc", "vlc", "VLC"),
      g("logiciels/steam", "steam", "Steam"),
      g("logiciels/opera-gx", "opera-gx", "Opera GX"),
      g("logiciels/discord", "discord", "Discord"),
      g("logiciels/langages", "langages", "Langages", "Languages"),
    ],
  },
];

export function galerie(l: Langue): HTMLElement {
  const ecran = image("/img/my-config/pages/gpu.webp", "", 800, 420, "mc-ecran");
  const montrer = (x: Page) => {
    ecran.src = `/img/my-config/pages/${x.vue}.webp`;
  };
  const liste = el("div", "mc-familles");
  for (const f of FAMILLES) {
    const ul = el("ul", "mc-pages");
    for (const x of f.pages) {
      const a = lien(page(l, x.adresse), x.nom[l]);
      a.addEventListener("pointerenter", () => montrer(x));
      a.addEventListener("focus", () => montrer(x));
      ul.append(bloc("li", "", a));
    }
    liste.append(bloc("div", "mc-famille", el("h3", undefined, f.nom[l]), ul));
  }
  return bloc("section", "galerie",
    el("h2", undefined, dire(l, "Une page pour chaque chose", "A page for each thing")),
    bloc("div", "mc-plan", liste, bloc("div", "mc-cadre", ecran)),
    el("p", "note", dire(l,
      "Les marques et les images de jeux appartiennent à leurs éditeurs.",
      "Brands and game artwork belong to their publishers.")));
}
