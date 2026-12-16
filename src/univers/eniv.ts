// Eniv : deux telephones de la meme classe. Ce que l'un note, l'autre le
// voit aussitot ; ce que l'un coche ne regarde que lui.

import type { Langue } from "../contenu/donnees";
import { bloc, bouton, chaque, dire, el } from "../ui";

interface Devoir {
  matiere: number;
  texte: string;
  /** Fait, pour moi puis pour le voisin. */
  fait: [boolean, boolean];
  mot?: string;
  neuf?: boolean;
}

const MATIERES: { nom: [string, string]; c: string }[] = [
  { nom: ["Maths", "Maths"], c: "#b3261e" },
  { nom: ["SQL", "SQL"], c: "#2563c9" },
  { nom: ["Anglais", "English"], c: "#1d7a46" },
  { nom: ["Réseaux", "Networks"], c: "#7b3fa8" },
];

export function signature(l: Langue): HTMLElement {
  const n = l === "fr" ? 0 : 1;
  const devoirs: Devoir[] = [
    { matiere: 0, texte: dire(l, "Exercices 3 à 7, page 112", "Exercises 3 to 7, page 112"), fait: [true, false], mot: dire(l, "La 5 est infaisable, non ?", "Number 5 is impossible, right?") },
    { matiere: 1, texte: dire(l, "Finir le schéma de la base", "Finish the database schema"), fait: [false, true] },
    { matiere: 2, texte: dire(l, "Oral de 5 minutes, sans notes", "Five-minute talk, no notes"), fait: [false, false] },
  ];
  const MOTS = l === "fr"
    ? ["Quelqu'un a commencé ?", "Merci, je l'avais oublié", "C'est noté ?", "On le fait ensemble ?"]
    : ["Has anyone started?", "Thanks, I forgot that one", "Is it graded?", "Shall we do it together?"];
  let mot = 0;

  const listes = [el("ul", "eniv-liste"), el("ul", "eniv-liste")];
  const avis = el("p", "eniv-avis");
  avis.setAttribute("role", "status");

  function dessiner(): void {
    listes.forEach((ul, qui) => ul.replaceChildren(...devoirs.map((d, i) => {
      const m = MATIERES[d.matiere];
      const c = el("input");
      c.type = "checkbox";
      c.checked = d.fait[qui];
      const texte = bloc("span", "eniv-texte", el("strong", undefined, m.nom[n]), el("span", undefined, d.texte));
      // Le voisin coche tout seul : sa case n'est pas a moi.
      const ligne = qui === 0 ? bloc("label", "eniv-ligne", c, texte) : bloc("div", "eniv-ligne", c, texte);
      if (qui === 1) {
        c.disabled = true;
        c.setAttribute("aria-label", dire(l, `Fait par le voisin : ${d.texte}`, `Done by the neighbour: ${d.texte}`));
      }
      c.addEventListener("change", () => {
        d.fait[qui] = c.checked;
        li.classList.toggle("fait", c.checked);
      });
      const li = bloc("li", d.fait[qui] ? "fait" : "", ligne, d.mot ? el("p", "eniv-mot", d.mot) : null);
      if (d.neuf && i === 0) li.classList.add("neuf");
      li.style.setProperty("--c", m.c);
      return li;
    })));
  }

  let matiere = 0;
  const choix = el("div", "eniv-matieres");
  choix.setAttribute("role", "group");
  choix.setAttribute("aria-label", dire(l, "Matière", "Subject"));
  MATIERES.forEach((m, i) => {
    const b = bouton(m.nom[n], "eniv-matiere", () => {
      matiere = i;
      [...choix.children].forEach((x, j) => x.setAttribute("aria-pressed", String(i === j)));
    });
    b.style.setProperty("--c", m.c);
    b.setAttribute("aria-pressed", String(i === 0));
    choix.append(b);
  });
  const champ = el("input", "eniv-champ");
  champ.type = "text";
  champ.maxLength = 60;
  champ.placeholder = dire(l, "Lire le chapitre 4", "Read chapter 4");
  champ.setAttribute("aria-label", dire(l, "Le devoir à noter", "The assignment to write down"));
  const envoi = el("button", "btn btn-plein", dire(l, "Noter", "Write it"));
  envoi.type = "submit";
  const formulaire = bloc("form", "eniv-formulaire", choix, bloc("div", "eniv-saisie", champ, envoi));
  formulaire.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const texte = champ.value.trim() || champ.placeholder;
    devoirs.unshift({ matiere, texte, fait: [false, false], neuf: true });
    devoirs.length = Math.min(devoirs.length, 5);
    champ.value = "";
    avis.textContent = dire(l, "Toute la classe vient de le recevoir.", "The whole class just got it.");
    dessiner();
    devoirs[0].neuf = false;
  });

  // Le voisin vit sa vie : il coche, il commente, et ses mots arrivent chez moi.
  let tour = 0;
  chaque(5200, () => {
    // Pas pendant qu'on tape ou qu'on coche : refaire la liste volerait le focus.
    if (listes[0].contains(document.activeElement)) return;
    const d = devoirs[tour % devoirs.length];
    if (tour % 2) {
      d.mot = MOTS[mot++ % MOTS.length];
      avis.textContent = dire(l, "Nouveau commentaire du voisin.", "New comment from your neighbour.");
    } else d.fait[1] = !d.fait[1];
    tour += 1;
    dessiner();
  });
  dessiner();

  const tel = (titre: string, classe: string, ...suite: Node[]) =>
    bloc("div", `eniv-tel ${classe}`, el("h3", undefined, titre), ...suite);
  return bloc("section", "signature eniv",
    el("h2", undefined, dire(l, "Un l'écrit, toute la classe le voit", "One writes it, the whole class sees it")),
    el("p", "sous-titre", dire(l,
      "Note un devoir sur ton téléphone. Il part chez ton voisin, mais cocher « fait », ça, c'est chacun pour soi.",
      "Write an assignment on your phone. It lands on your neighbour's, but ticking it off is yours alone.")),
    bloc("div", "eniv-classe",
      tel(dire(l, "Ton téléphone", "Your phone"), "eniv-moi", formulaire, listes[0]),
      tel(dire(l, "Celui de ton voisin", "Your neighbour's"), "eniv-voisin", avis, listes[1])));
}

/** En haut a droite, la date, comme chaque matin ; et un rappel en rouge. */
export function decor(l: Langue): HTMLElement {
  const jour = new Date().toLocaleDateString(l === "fr" ? "fr-FR" : "en-GB", { weekday: "long", day: "numeric", month: "long" });
  const d = bloc("div", "eniv-coin",
    el("p", "eniv-date", jour.charAt(0).toUpperCase() + jour.slice(1)),
    el("p", "eniv-rappel", dire(l, "C'est pour demain !", "It is due tomorrow!")));
  d.setAttribute("aria-hidden", "true");
  return d;
}

/** Le nom du projet s'ecrit Eniv dans l'appli, et a la plume ici. */
export function titre(): Node {
  return el("span", "eniv-plume", "Eniv");
}
