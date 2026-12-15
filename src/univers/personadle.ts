// PersonaDLE : une vraie partie du mode classique, en reduit.
//
// Les lignes viennent de la base du jeu, et `comparer` suit la meme regle
// que le site : vert si tout est juste, jaune si une partie l'est, rouge
// sinon. L'age donne en plus une fleche.

import type { Langue } from "../contenu/donnees";
import { bloc, bouton, dire, el, image, reveler } from "../ui";

type Perso = {
  nom: string; genre: string[]; age: string; arcane: string[]; opus: string[];
};

const p = (nom: string, genre: string, age: string, arcane: string, opus: string): Perso =>
  ({ nom, genre: genre.split(" "), age, arcane: arcane.split(" "), opus: opus.split(" ") });

const PERSOS: Perso[] = [
  p("Naoya Todou", "Human Male", "15-20", "Emperor", "P1"),
  p("Maki Sonomura", "Human Female", "15-20", "Priestess", "P1 P2IS"),
  p("Kei Nanjo", "Human Male", "15-20", "Hierophant", "P1 P2EP"),
  p("Tatsuya Suou", "Human Male", "15-20", "Sun", "P2IS P2EP"),
  p("Maya Amano", "Human Female", "21-40", "Moon", "P2IS P2EP"),
  p("Makoto Yuki", "Human Male", "15-20", "Fool Death Judgement Universe", "P3 P3FES P3P PQ PQ2 P3R"),
  p("Yukari Takeba", "Human Female", "15-20", "Lovers", "P3 P3FES P3P PQ PQ2 P3R P4AU"),
  p("Mitsuru Kirijo", "Human Female", "15-20", "Empress", "P3 P3FES P3P PQ PQ2 P3R P4AU"),
  p("Aigis", "Artificial Female", "< 15", "Aeon", "P3 P3FES P3P PQ PQ2 P3R P4AU"),
  p("Yu Narukami", "Human Male", "15-20", "Fool Judgement World", "P4 P4G P4AU PQ PQ2"),
  p("Chie Satonaka", "Human Female", "15-20", "Chariot", "P4 P4G P4AU PQ PQ2"),
  p("Yukiko Amagi", "Human Female", "15-20", "Priestess", "P4 P4G P4AU PQ PQ2"),
  p("Teddie", "Shadow Animal Male", "Unknown", "Star", "P4 P4G P4AU PQ PQ2"),
  p("Tohru Adachi", "Human Male", "21-40", "Hunger Jester", "P4 P4G P4AU"),
  p("Ren Amamiya", "Human Male", "15-20", "Fool World", "P5 P5R P5S P5T PQ2"),
  p("Morgana", "Animal Shadow", "Unknown", "Magician", "P5 P5R P5S P5T PQ2"),
  p("Ann Takamaki", "Human Female", "15-20", "Lovers", "P5 P5R P5S P5T PQ2"),
  p("Makoto Niijima", "Human Female", "15-20", "Priestess", "P5 P5R P5S P5T PQ2"),
  p("Futaba Sakura", "Human Female", "15-20", "Hermit", "P5 P5R P5S P5T PQ2"),
  p("Goro Akechi", "Human Male", "15-20", "Justice", "P5 P5R P5T PQ2"),
];

/** Les valeurs sont comparees en anglais, comme dans la base, et affichees en francais. */
const FR: Record<string, string> = {
  Human: "humain", Artificial: "artificiel", Shadow: "Ombre", Animal: "animal",
  Male: "masculin", Female: "féminin", Unknown: "inconnu",
  Fool: "Mat", Death: "Mort", Judgement: "Jugement", Universe: "Univers", World: "Monde",
  Emperor: "Empereur", Empress: "Impératrice", Priestess: "Prêtresse", Hierophant: "Pape",
  Sun: "Soleil", Moon: "Lune", Star: "Étoile", Lovers: "Amoureux", Aeon: "Éon",
  Chariot: "Chariot", Hunger: "Faim", Jester: "Bouffon", Magician: "Magicien",
  Hermit: "Ermite", Justice: "Justice",
};
const mots = (xs: string[], l: Langue): string =>
  xs.map((x) => (l === "fr" ? FR[x] ?? x : x)).join(", ");

const AGES: Record<string, number> = { "< 15": 10, "15-20": 17.5, "21-40": 30 };
type Verdict = { etat: "juste" | "proche" | "faux"; fleche?: "↑" | "↓" };

function comparer(cle: "genre" | "age" | "arcane" | "opus", a: Perso, b: Perso): Verdict {
  if (cle === "age") {
    if (a.age === b.age) return { etat: "juste" };
    const [x, y] = [AGES[a.age], AGES[b.age]];
    return x && y ? { etat: "proche", fleche: x < y ? "↑" : "↓" } : { etat: "faux" };
  }
  const commun = a[cle].filter((v) => b[cle].includes(v)).length;
  if (commun === b[cle].length && commun === a[cle].length) return { etat: "juste" };
  return { etat: commun ? "proche" : "faux" };
}

const ESSAIS = 6;

export function signature(l: Langue): HTMLElement {
  const s = el("section", "signature jeu-persona");
  const etat = el("p", "jeu-etat");
  etat.setAttribute("role", "status");
  const table = el("div", "jeu-table");
  const choix = el("div", "jeu-choix");
  let cible = PERSOS[0];
  let essais = 0;
  let fini = false;

  const ligneTitre = () => {
    const t = bloc("div", "jeu-ligne jeu-titres");
    for (const x of [
      dire(l, "Personnage", "Character"), dire(l, "Genre", "Gender"),
      dire(l, "Âge", "Age"), "Arcana", dire(l, "Jeux", "Games"),
    ]) t.append(el("span", undefined, x));
    return t;
  };

  function finir(gagne: boolean): void {
    fini = true;
    etat.textContent = gagne
      ? dire(l, `Trouvé en ${essais} : ${cible.nom}.`, `Got it in ${essais}: ${cible.nom}.`)
      : dire(l, `C'était ${cible.nom}.`, `It was ${cible.nom}.`);
    for (const b of choix.querySelectorAll("button")) b.disabled = true;
    const rejouer = bouton(dire(l, "Une autre partie", "Another round"), "btn btn-plein", nouvelle);
    etat.append(" ", rejouer);
  }

  function tenter(g: Perso, b: HTMLButtonElement): void {
    if (fini) return;
    essais += 1;
    b.disabled = true;
    const r = el("div", "jeu-ligne jeu-essai");
    const cases: [string, Verdict][] = [
      [g.nom, { etat: g === cible ? "juste" : "faux" }],
      [mots(g.genre, l), comparer("genre", g, cible)],
      [mots([g.age], l), comparer("age", g, cible)],
      [mots(g.arcane, l), comparer("arcane", g, cible)],
      [g.opus.join(", "), comparer("opus", g, cible)],
    ];
    cases.forEach(([texte, v], i) => {
      const c = el("span", `jeu-case ${v.etat}`, texte);
      c.style.setProperty("--i", String(i));
      if (v.fleche) c.append(" ", el("b", undefined, v.fleche));
      const mot = { juste: dire(l, "juste", "right"), proche: dire(l, "en partie", "partly"), faux: dire(l, "faux", "wrong") }[v.etat];
      c.append(el("span", "cache", ` (${mot})`));
      r.append(c);
    });
    table.append(r);
    if (g === cible) finir(true);
    else if (essais >= ESSAIS) finir(false);
    else {
      const reste = ESSAIS - essais;
      etat.textContent = dire(l,
        `Encore ${reste} essai${reste > 1 ? "s" : ""}.`,
        `${reste} ${reste > 1 ? "tries" : "try"} left.`);
    }
  }

  function nouvelle(): void {
    const avant = cible;
    while (cible === avant) cible = PERSOS[Math.floor(Math.random() * PERSOS.length)];
    essais = 0;
    fini = false;
    etat.textContent = dire(l,
      `Un personnage est caché. Tu as ${ESSAIS} essais.`,
      `A character is hidden. You have ${ESSAIS} tries.`);
    table.replaceChildren(ligneTitre());
    choix.replaceChildren(...PERSOS.map((x) => {
      const b = bouton(x.nom, "jeu-nom", () => tenter(x, b));
      return b;
    }));
  }
  nouvelle();

  s.append(
    el("h2", undefined, dire(l, "Joue une partie, ici", "Play a round, right here")),
    bloc("p", "jeu-legende",
      el("span", "juste", dire(l, "tout est juste", "all correct")),
      el("span", "proche", dire(l, "une partie est juste", "partly correct")),
      el("span", "faux", dire(l, "rien à voir", "not at all"))),
    etat, table, choix);
  return s;
}

const MODES: [string, string, string, string][] = [
  ["classic", "Classique", "Classic", "1280x720"],
  ["emoji", "Emoji", "Emoji", "1280x900"],
  ["silhouette", "Silhouette", "Silhouette", "1280x720"],
  ["all-out", "All-Out Attack", "All-Out Attack", "1280x720"],
  ["personae", "Personas", "Personas", "1280x720"],
  ["music", "Musique", "Music", "1280x720"],
];

export function galerie(l: Langue): HTMLElement {
  const s = el("section", "galerie persona-modes");
  s.append(el("h2", undefined, dire(l, "Les six modes", "The six modes")));
  const g = el("div", "persona-planche");
  MODES.forEach(([id, fr, en, t], i) => {
    const [w, h] = t.split("x").map(Number);
    g.append(reveler(bloc("figure", "",
      image(`/img/personadle/${id}.webp`, dire(l, `Le mode ${fr}`, `${en} mode`), w, h),
      el("figcaption", undefined, dire(l, fr, en))), i % 3));
  });
  s.append(g);
  return s;
}
