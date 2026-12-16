// E-Library : le vrai catalogue du projet, sur une etagere. L'epaisseur d'un
// livre suit son vrai nombre de pages, et les avis sont ceux qu'on a ecrits
// pour remplir la base.

import type { Langue } from "../contenu/donnees";
import { bloc, bouton, dire, el } from "../ui";

interface Ressource {
  titre: string;
  de: string;
  annee: number;
  /** Nombre de pages ; rien pour un film. */
  pages?: number;
  note: number;
  avis: [fr: string, en: string];
}

const CATALOGUE: Ressource[] = [
  { titre: "Les Misérables", de: "Victor Hugo", annee: 1862, pages: 1463, note: 1, avis: ["Les Misérables ? Oui. Moi après 4 pages.", "Les Misérables? Yes. Me, after 4 pages."] },
  { titre: "Le Petit Prince", de: "Antoine de Saint-Exupéry", annee: 1943, pages: 96, note: 5, avis: ["Devrait être obligatoire à l'école, au permis de conduire et au mariage.", "Should be compulsory at school, for a driving licence and before marriage."] },
  { titre: "Dune", de: "Frank Herbert", annee: 1965, pages: 658, note: 5, avis: ["L'expérience spirituelle que je n'attendais pas. Long mais épique. Genre ÉPIQUE.", "The spiritual experience I did not expect. Long but epic. Like, EPIC."] },
  { titre: "Titanic", de: "James Cameron", annee: 1997, note: 1, avis: ["J'ai crié « monte sur la planche ! » pendant 20 minutes. Elle avait la place.", "I shouted \"get on the board!\" for 20 minutes. There was room."] },
  { titre: "L'Étranger", de: "Albert Camus", annee: 1942, pages: 184, note: 1, avis: ["J'aurais préféré être l'étranger et ne pas lire ce livre.", "I would rather have been the stranger and not read this book."] },
  { titre: "1984", de: "George Orwell", annee: 1949, pages: 328, note: 2, avis: ["Je pense que George Orwell déteste les humains, et maintenant moi aussi un peu.", "I think George Orwell hates humans, and now so do I, a bit."] },
  { titre: "Le Seigneur des Anneaux", de: "J.R.R. Tolkien", annee: 1954, pages: 1178, note: 5, avis: ["Gandalf, c'est mon papa spirituel. Je me suis même acheté une cape.", "Gandalf is my spiritual dad. I even bought a cape."] },
  { titre: "Matrix", de: "Lana Wachowski", annee: 1999, note: 2, avis: ["M'a perdu à « il n'y a pas de cuillère ». Bah si, j'en ai une.", "Lost me at \"there is no spoon\". There is, I have one."] },
  { titre: "L'Odyssée", de: "Homère", annee: -800, pages: 480, note: 3, avis: ["Ulysse aurait pu envoyer un SMS à Pénélope.", "Ulysses could have texted Penelope."] },
  { titre: "Fahrenheit 451", de: "Ray Bradbury", annee: 1953, pages: 227, note: 3, avis: ["Ça brûle, ok.", "It burns, ok."] },
  { titre: "Le Comte de Monte-Cristo", de: "Alexandre Dumas", annee: 1844, pages: 1243, note: 5, avis: ["Je veux vivre ma vie en cape noire à attendre ma vengeance dans un château.", "I want to spend my life in a black cape, awaiting revenge in a castle."] },
  { titre: "Parasite", de: "Bong Joon-ho", annee: 2019, note: 5, avis: ["M'a fait remettre en question mon frigo, mon appart, et mon existence.", "Made me question my fridge, my flat and my existence."] },
  { titre: "La Peste", de: "Albert Camus", annee: 1947, pages: 312, note: 4, avis: ["C'est Covid avant l'heure. J'ai toussé rien qu'en lisant.", "Covid before its time. I coughed just reading it."] },
  { titre: "Crime et Châtiment", de: "Fiodor Dostoïevski", annee: 1866, pages: 704, note: 4, avis: ["Plus de crime que de plaisir, mais j'ai survécu.", "More crime than pleasure, but I survived."] },
  { titre: "Les Fleurs du Mal", de: "Charles Baudelaire", annee: 1857, pages: 288, note: 2, avis: ["Plutôt Les Fleurs du Mal de crâne.", "More like The Flowers of Headache."] },
  { titre: "Inception", de: "Christopher Nolan", annee: 2010, note: 5, avis: ["Je n'ai rien compris, mais j'ai adoré chaque seconde de ne rien comprendre.", "I understood nothing, and loved every second of it."] },
  { titre: "Harry Potter à l'école des sorciers", de: "J.K. Rowling", annee: 1997, pages: 320, note: 2, avis: ["Trop de baguettes, pas assez de Wi-Fi.", "Too many wands, not enough Wi-Fi."] },
  { titre: "Gladiator", de: "Ridley Scott", annee: 2000, note: 5, avis: ["M'a fait acheter une épée sur Vinted. Aucun regret.", "Made me buy a sword second-hand. No regrets."] },
  { titre: "Orgueil et Préjugés", de: "Jane Austen", annee: 1813, pages: 432, note: 5, avis: ["Du thé, des robes et des punchlines victoriennes. Je valide.", "Tea, dresses and Victorian punchlines. Approved."] },
  { titre: "L'Alchimiste", de: "Paulo Coelho", annee: 1988, pages: 208, note: 5, avis: ["M'a fait croire au destin. Ou alors au café fort. Je ne sais plus.", "Made me believe in destiny. Or in strong coffee. I forget."] },
  { titre: "Interstellar", de: "Christopher Nolan", annee: 2014, note: 2, avis: ["Je suis rentré vieux. Littéralement.", "I came home old. Literally."] },
  { titre: "Avatar", de: "James Cameron", annee: 2009, note: 4, avis: ["C'est beau. Trop beau. J'ai envie d'adopter un arbre.", "Beautiful. Too beautiful. I want to adopt a tree."] },
];

const TOILES = ["#1f4a36", "#7a1f24", "#24395e", "#8a5a1c", "#3c2a4d", "#2f5d62", "#5b2f1c", "#a3411f"];

const ROLES: { nom: [string, string]; peut: [string, string] }[] = [
  { nom: ["Lecteur", "Reader"], peut: ["Lire la fiche, noter de 1 à 5, laisser un avis, garder le titre dans son profil.", "Read the card, rate it 1 to 5, leave a review, keep the title in their profile."] },
  { nom: ["Bibliothécaire", "Librarian"], peut: ["Corriger la fiche, l'ajouter à une sélection, la retirer du catalogue.", "Fix the card, add it to a selection, take it off the catalogue."] },
  { nom: ["Administrateur", "Administrator"], peut: ["Gérer les comptes, et faire taire un lecteur qui insulte Victor Hugo.", "Manage accounts, and mute a reader who insults Victor Hugo."] },
];

const net = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function signature(l: Langue): HTMLElement {
  const n = l === "fr" ? 0 : 1;
  let ouvert = 0;
  let role = 0;

  const rayon = el("div", "biblio-rayon");
  const fiche = el("div", "biblio-fiche");
  fiche.setAttribute("aria-live", "polite");

  const dos = CATALOGUE.map((r, i) => {
    const b = bouton("", `biblio-dos${r.pages ? "" : " film"}`, () => ouvrir(i));
    b.append(el("span", undefined, r.titre));
    b.setAttribute("aria-label", `${r.titre}, ${r.de}`);
    b.style.setProperty("--toile", TOILES[(i * 3) % TOILES.length]);
    // De 96 a 1463 pages : une racine, sinon le Petit Prince disparait.
    b.style.setProperty("--ep", `${r.pages ? Math.round(20 + Math.sqrt(r.pages) * 1.5) : 32}px`);
    b.style.setProperty("--ht", String(r.pages ? 0.78 + ((i * 37) % 22) / 100 : 0.7));
    rayon.append(b);
    return b;
  });

  function ecrire(): void {
    const r = CATALOGUE[ouvert];
    const annee = r.annee < 0 ? dire(l, `${-r.annee} av. J.-C.`, `${-r.annee} BC`) : String(r.annee);
    const etoiles = el("p", "biblio-note", "★".repeat(r.note) + "☆".repeat(5 - r.note));
    etoiles.setAttribute("role", "img");
    etoiles.setAttribute("aria-label", dire(l, `${r.note} sur 5`, `${r.note} out of 5`));
    fiche.replaceChildren(
      el("p", "biblio-cote", `${net(r.de).split(" ").pop()!.slice(0, 3).toUpperCase()} ${annee.slice(0, 4)}`),
      el("h3", undefined, r.titre),
      el("p", undefined, `${r.de}, ${annee}`),
      el("p", undefined, r.pages ? dire(l, `Livre, ${r.pages} pages`, `Book, ${r.pages} pages`) : dire(l, "Film", "Film")),
      etoiles,
      el("blockquote", "", r.avis[n]),
      bloc("p", "biblio-peut", el("strong", undefined, ROLES[role].nom[n]), " ", ROLES[role].peut[n]));
  }
  function ouvrir(i: number): void {
    ouvert = i;
    dos.forEach((d, j) => d.setAttribute("aria-pressed", String(i === j)));
    ecrire();
  }

  const champ = el("input", "biblio-champ");
  champ.type = "search";
  champ.placeholder = dire(l, "camus, dune, 1997...", "camus, dune, 1997...");
  champ.setAttribute("aria-label", dire(l, "Chercher un titre, un auteur, une année", "Search a title, an author, a year"));
  const compte = el("p", "biblio-compte");
  compte.setAttribute("role", "status");
  const chercher = () => {
    const q = net(champ.value.trim());
    const bons = CATALOGUE.map((r) => !q || net(`${r.titre} ${r.de} ${r.annee} ${r.pages ? "livre book" : "film"}`).includes(q));
    dos.forEach((d, i) => { d.classList.toggle("range", !bons[i]); d.disabled = !bons[i]; });
    const nb = bons.filter(Boolean).length;
    compte.textContent = nb
      ? dire(l, `${nb} titre${nb > 1 ? "s" : ""} sur l'étagère`, `${nb} title${nb > 1 ? "s" : ""} on the shelf`)
      : dire(l, "Rien à ce nom. Même pas sous la poussière.", "Nothing by that name. Not even under the dust.");
    if (nb && !bons[ouvert]) ouvrir(bons.indexOf(true));
  };
  champ.addEventListener("input", chercher);

  const roles = el("div", "biblio-roles");
  roles.setAttribute("role", "group");
  roles.setAttribute("aria-label", dire(l, "Qui regarde", "Who is looking"));
  ROLES.forEach((r, i) => {
    const b = bouton(r.nom[n], "biblio-role", () => {
      role = i;
      [...roles.children].forEach((x, j) => x.setAttribute("aria-pressed", String(i === j)));
      ecrire();
    });
    b.setAttribute("aria-pressed", String(i === 0));
    roles.append(b);
  });

  ouvrir(0);
  chercher();
  return bloc("section", "signature biblio",
    el("h2", undefined, dire(l, "Cherche, l'étagère répond", "Search, the shelf answers")),
    el("p", "sous-titre", dire(l,
      "Les titres, l'épaisseur des livres et les avis sortent de la vraie base du projet. Oui, les avis aussi.",
      "The titles, the thickness of the books and the reviews come from the project's real database. Yes, the reviews too.")),
    bloc("div", "biblio-barre", champ, compte),
    bloc("div", "biblio-meuble", rayon),
    bloc("div", "biblio-bas", fiche, roles));
}
