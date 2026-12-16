// Le bot de PersonaDLE : le test d'Arcane de la Velvet Room, tel que le bot
// le pose sur le Discord (bot/velvetroom.py) : memes questions, memes
// points. Les arcanes rares ne sont pas ici, expres : ils se gagnent la-bas.

import type { Langue } from "../contenu/donnees";
import { arrivee, bloc, bouton, calme, dire, el } from "../ui";

type Texte = [fr: string, en: string];
interface Question {
  q: Texte;
  r: [Texte, ...string[]][];
}

const QUESTIONS: Question[] = [
  { q: ["Une porte qu'on t'a interdit d'ouvrir. Tu…", "A door you were told never to open. You…"], r: [
    [["Demandes qui est de l'autre côté", "Ask who is on the other side"], "Lovers", "Hierophant", "Empress"],
    [["L'examines avant de toucher à quoi que ce soit", "Study it before touching anything"], "Priestess", "Temperance", "Hermit"],
    [["L'ouvres. C'est une porte.", "Open it. It is a door."], "Fool", "Chariot", "Fortune"],
    [["T'en vas. Les portes, c'est surfait.", "Leave. Doors are overrated."], "Moon", "Tower", "Devil"]] },
  { q: ["Ton groupe se délite. Tu…", "Your group is falling apart. You…"], r: [
    [["Tiens tout le monde ensemble", "Hold everyone together"], "Empress", "Lovers", "Judgement"],
    [["Cherches ce qui s'est vraiment cassé", "Find out what actually broke"], "Justice", "World", "Temperance"],
    [["Prends les choses en main, décides pour eux", "Take charge, decide for them"], "Emperor", "Magician", "Chariot"],
    [["Regardes brûler. Ça devait arriver.", "Watch it burn. It was coming."], "Death", "Hanged Man", "Moon"]] },
  { q: ["Tu as eu tort, devant tout le monde. Tu…", "You were wrong, publicly. You…"], r: [
    [["L'admets et répares ce qui peut l'être", "Admit it and repair what you can"], "Justice", "Judgement", "Star"],
    [["Ne dis rien, et changes en silence", "Say nothing, change quietly"], "Hanged Man", "Priestess", "Temperance"],
    [["Argumentes. Tu avais presque raison.", "Argue. You were mostly right."], "Emperor", "Devil", "Strength"],
    [["En fais une blague", "Make a joke of it"], "Fool", "Fortune", "Hermit"]] },
  { q: ["Quelque chose que tu aimes se termine. Tu…", "Something you love is ending. You…"], r: [
    [["Lui fais de vrais adieux", "Give it a proper goodbye"], "Hierophant", "Star", "World"],
    [["L'acceptes. Tout se termine.", "Accept it. Everything ends."], "Death", "Hanged Man", "Hermit"],
    [["Te bats pour le garder en vie", "Fight to keep it alive"], "Strength", "Chariot", "Empress"],
    [["Fais comme si ça n'avait jamais compté", "Pretend it never mattered"], "Devil", "Tower", "Moon"]] },
  { q: ["Un inconnu demande une aide que tu n'as pas à donner. Tu…", "A stranger asks you for help you cannot spare. You…"], r: [
    [["Aides quand même", "Help anyway"], "Empress", "Sun", "Hierophant"],
    [["L'orientes vers quelqu'un qui peut", "Point them to someone who can"], "Temperance", "Justice", "World"],
    [["Dis non. Tu passes d'abord.", "Say no. You come first."], "Devil", "Magician", "Fool"],
    [["Fais semblant de ne pas entendre", "Pretend not to hear"], "Hermit", "Tower", "Fortune"]] },
  { q: ["On t'offre une certitude. Tu choisis…", "You are given one certainty. You choose…"], r: [
    [["Que quelqu'un t'attend", "That someone is waiting for you"], "Lovers", "Star", "Sun"],
    [["Le jour où tout s'arrête", "The day it all ends"], "Death", "Judgement", "World"],
    [["Comment ne plus jamais perdre", "How to never lose again"], "Chariot", "Strength", "Magician"],
    [["Que rien de tout ça n'a de sens", "That none of it means anything"], "Moon", "Devil", "Tower"]] },
  { q: ["Tout ce que tu as bâti s'effondre. C'est fini. Tu…", "Everything you built collapses. It is over. You…"], r: [
    [["Recommences, en plus petit", "Start again, smaller"], "Fool", "Star", "Magician"],
    [["T'assieds avec ça d'abord", "Sit with it first"], "Hanged Man", "Hermit", "Priestess"],
    [["Cherches qui est responsable", "Find who is responsible"], "Justice", "Emperor", "Tower"],
    [["Rien. Tu as donné.", "Nothing. You are done."], "Death", "Devil", "Moon"]] },
  { q: ["La dernière. Quand ça compte vraiment, tu…", "Last one. When it truly counts, you…"], r: [
    [["Réponds présent pour les autres", "Show up for others"], "Judgement", "Sun", "Strength"],
    [["Tiens parole, quoi qu'il en coûte", "Keep your word, whatever it costs"], "Justice", "Hierophant", "World"],
    [["Fais ce qu'il y a à faire", "Do what must be done"], "Emperor", "Death", "Chariot"],
    [["Te demandes pourquoi les gens s'acharnent", "Wonder why anyone bothers"], "Fortune", "Hermit", "Hanged Man"]] },
];

/** Dans l'ordre des cartes : le numero est la position. */
const ARCANES: [nom: string, couleur: string, mot: Texte, phrase: Texte][] = [
  ["Fool", "#9e9e9e", ["Commencement", "Beginning"], ["Tu te lances sans plan et tu apprends en tombant.", "You leap without a plan and learn on the way down."]],
  ["Magician", "#e67e22", ["Initiative", "Initiative"], ["Tu agis pendant que les autres réfléchissent encore.", "You act while the others are still thinking."]],
  ["Priestess", "#3498db", ["Intuition", "Insight"], ["Tu comprends avant qu'on t'explique, et tu ne le dis pas toujours.", "You understand before it is explained, and you do not always say so."]],
  ["Empress", "#e0457f", ["Protection", "Care"], ["Tu veilles sur ton monde, quitte à en porter le poids.", "You watch over your people, even when it weighs on you."]],
  ["Emperor", "#c9504f", ["Structure", "Order"], ["Tu as besoin de règles, et tu les fais respecter.", "You need rules, and you make them hold."]],
  ["Hierophant", "#b98f7c", ["Transmission", "Legacy"], ["Tu apprends des anciens et tu transmets à ton tour.", "You learn from those before you, and pass it on."]],
  ["Lovers", "#ff6f9c", ["Lien", "Bond"], ["Tes décisions passent par les gens que tu aimes.", "Your choices run through the people you love."]],
  ["Chariot", "#f0622f", ["Élan", "Drive"], ["Tu fonces, tu encaisses, tu avances.", "You charge, you take the hit, you keep going."]],
  ["Justice", "#f1c40f", ["Équilibre", "Balance"], ["Tu tranches, même quand ça te coûte.", "You decide, even when it costs you."]],
  ["Hermit", "#8fa9b6", ["Retrait", "Solitude"], ["Tu cherches tes réponses seul avant de revenir vers les autres.", "You find your answers alone before coming back."]],
  ["Fortune", "#12b5a2", ["Tournant", "Turning"], ["Tu reconnais le moment où tout bascule, et tu le saisis.", "You see the moment everything shifts, and you take it."]],
  ["Strength", "#e0428a", ["Maîtrise", "Resolve"], ["Tu tiens quand les autres lâchent.", "You hold when the others let go."]],
  ["Hanged Man", "#8593ea", ["Renversement", "Reversal"], ["Tu acceptes de perdre quelque chose pour voir autrement.", "You give something up to see it differently."]],
  ["Death", "#d9d6e8", ["Transformation", "Change"], ["Tu sais tourner la page sans regarder derrière.", "You close the book without looking back."]],
  ["Temperance", "#26c6da", ["Mesure", "Balance"], ["Tu concilies ce que les autres opposent.", "You reconcile what others set against each other."]],
  ["Devil", "#b565e0", ["Attachement", "Attachment"], ["Tu connais tes chaînes, et tu choisis de les porter.", "You know your chains, and you choose to wear them."]],
  ["Tower", "#f0524f", ["Rupture", "Collapse"], ["Tu casses ce qui doit tomber.", "You break what needs to fall."]],
  ["Star", "#42a5f5", ["Espoir", "Hope"], ["Tu crois, et ça tient les autres debout.", "You believe, and it keeps others standing."]],
  ["Moon", "#a98be6", ["Doute", "Doubt"], ["Tu vois ce que les autres refusent de regarder.", "You see what others refuse to look at."]],
  ["Sun", "#fdd835", ["Clarté", "Warmth"], ["Ta présence réchauffe la pièce.", "Your presence warms the room."]],
  ["Judgement", "#ffb300", ["Éveil", "Awakening"], ["Tu te lèves quand ça compte.", "You stand up when it matters."]],
  ["World", "#66bb6a", ["Accomplissement", "Wholeness"], ["Tu vois l'ensemble là où les autres voient des morceaux.", "You see the whole where others see pieces."]],
];

const romain = (n: number): string => {
  if (!n) return "0";
  let r = "";
  for (const [v, s] of [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]] as const) while (n >= v) { r += s; n -= v; }
  return r;
};

/** Le plus haut total ; a egalite, la derniere reponse tranche. */
function verdict(reponses: number[]): string {
  const points = new Map<string, number>();
  reponses.forEach((r, i) => {
    for (const a of QUESTIONS[i].r[r].slice(1) as string[]) points.set(a, (points.get(a) ?? 0) + 1);
  });
  const haut = Math.max(...points.values());
  const tete = [...points].filter(([, v]) => v === haut).map(([a]) => a);
  const derniere = QUESTIONS[7].r[reponses[7]].slice(1) as string[];
  return derniere.find((a) => tete.includes(a)) ?? tete[0];
}

/** Une rosace par arcane : son numero decide du nombre de branches. */
function rosace(i: number): SVGSVGElement {
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "-50 -50 100 100");
  svg.setAttribute("aria-hidden", "true");
  const branches = 5 + (i % 11);
  const saut = Math.max(2, Math.floor(branches / 2) - (i % 2));
  const point = (k: number, r: number) => {
    const a = (k / branches) * Math.PI * 2 - Math.PI / 2;
    return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
  };
  const trace = (d: string) => {
    const p = document.createElementNS(NS, "path");
    p.setAttribute("d", d);
    svg.append(p);
  };
  for (let k = 0; k < branches; k += 1) trace(`M${point(k, 44)}L${point(k + saut, 44)}`);
  trace(`M${Array.from({ length: branches }, (_, k) => point(k + 0.5, 22)).join("L")}Z`);
  for (const r of [47, 11]) trace(`M${r} 0A${r} ${r} 0 1 1 ${-r} 0A${r} ${r} 0 1 1 ${r} 0Z`);
  return svg;
}

function carte(i: number, l: Langue): HTMLElement {
  const [nom, c, mot] = ARCANES[i];
  const n = bloc("div", "arcane",
    el("span", "arcane-num", romain(i)), rosace(i), el("strong", undefined, nom),
    el("span", "arcane-mot", mot[l === "fr" ? 0 : 1]));
  n.style.setProperty("--c", c);
  return n;
}

export function signature(l: Langue): HTMLElement {
  const n = l === "fr" ? 0 : 1;
  let reponses: number[] = [];
  const table = el("div", "velvet-table");
  const avance = el("ol", "velvet-avance");
  avance.setAttribute("aria-hidden", "true");
  for (let i = 0; i < QUESTIONS.length; i += 1) avance.append(el("li", undefined, romain(i + 1)));

  function marquer(): void {
    [...avance.children].forEach((x, i) => {
      x.classList.toggle("passee", i < reponses.length);
      x.classList.toggle("ici", i === reponses.length);
    });
  }
  function poser(suivre: boolean): void {
    marquer();
    if (reponses.length === QUESTIONS.length) { reveler(); return; }
    const { q, r } = QUESTIONS[reponses.length];
    const titre = el("h3", "velvet-question", q[n]);
    titre.tabIndex = -1;
    const choix = el("div", "velvet-choix");
    r.forEach(([texte], i) => choix.append(bouton(texte[n], "velvet-reponse", () => {
      reponses.push(i);
      poser(true);
    })));
    table.replaceChildren(titre, choix);
    // Le bouton clique a disparu : le clavier repart de la question.
    if (suivre) titre.focus({ preventScroll: true });
  }
  function reveler(): void {
    const nom = verdict(reponses);
    const i = ARCANES.findIndex(([a]) => a === nom);
    const c = carte(i, l);
    if (!calme()) c.classList.add("retournee");
    const titre = el("h3", "velvet-question", dire(l, `Ton Arcane : ${nom}`, `Your Arcana: ${nom}`));
    titre.tabIndex = -1;
    table.replaceChildren(bloc("div", "velvet-verdict", c,
      bloc("div", "", titre, el("p", "velvet-phrase", ARCANES[i][3][n]),
        el("p", "doux", dire(l,
          "Sept arcanes rares ne sortent que sur le Discord, pour qui répond d'une certaine façon. Je ne dirai pas laquelle.",
          "Seven rare arcana only come up on the Discord, for those who answer in a certain way. I will not say which.")),
        bloc("div", "actions", bouton(dire(l, "Repasser le test", "Take it again"), "btn", () => { reponses = []; poser(true); })))));
    titre.focus({ preventScroll: true });
  }
  poser(false);
  return bloc("section", "signature velvet",
    el("h2", undefined, dire(l, "Bienvenue dans la Velvet Room", "Welcome to the Velvet Room")),
    el("p", "sous-titre", dire(l,
      "Le bot pose ces huit questions à chaque nouveau venu qui le demande, puis lui donne son rôle. À toi.",
      "The bot asks these eight questions to any newcomer who wants them, then hands out a role. Your turn.")),
    avance, table);
}

/** Le rideau de velours, et quelques cartes derriere. */
export function decor(l: Langue): HTMLElement {
  const main = el("div", "velvet-main");
  for (const i of [18, 0, 13, 17, 21]) main.append(carte(i, l));
  const d = bloc("div", `velvet-scene${arrivee() ? " ouvre" : ""}`, main, el("span", "velvet-pan"), el("span", "velvet-pan"));
  d.setAttribute("aria-hidden", "true");
  return d;
}
