// Scubanion : le compagnon a habiller.
//
// Les dessins et les points d'accroche sont ceux de l'appli. Un accessoire
// ne connait que sa categorie ; l'animal dit ou se pose chaque categorie.
// C'est pour ca que les quatre animaux portent les seize objets.

import type { Bi, Langue } from "../contenu/donnees";
import { bloc, bouton, dire, el, image, reveler, video } from "../ui";
import axolotl from "../actifs/scubanion/axolotl.svg?raw";
import chat from "../actifs/scubanion/cat.svg?raw";
import chien from "../actifs/scubanion/dog.svg?raw";
import scuba from "../actifs/scubanion/scuba.svg?raw";

type Cat = "hat" | "glasses" | "moustache" | "mouth" | "neck";
type Ancre = { x: number; y: number; l: number };

/** Le point par lequel on tient l'objet, dans son carre de 100. */
const PRISE: Record<Cat, [number, number]> = {
  hat: [50, 75], glasses: [50, 50], moustache: [50, 50], mouth: [30, 80], neck: [50, 50],
};

const ancres = (moustache: number, bouche: number): Record<Cat, Ancre> => ({
  hat: { x: 50, y: 18, l: 56 },
  glasses: { x: 50, y: 49.5, l: 44 },
  moustache: { x: 50, y: moustache, l: 32 },
  mouth: { x: 50, y: bouche, l: 64 },
  neck: { x: 50, y: 75, l: 40 },
});

const ESPECES: { id: string; nom: Bi; svg: string; ancres: Record<Cat, Ancre> }[] = [
  { id: "scuba", nom: { fr: "Scuba", en: "Scuba" }, svg: scuba, ancres: ancres(57, 59.5) },
  { id: "dog", nom: { fr: "Chien", en: "Dog" }, svg: chien, ancres: ancres(60, 59.5) },
  { id: "cat", nom: { fr: "Chat", en: "Cat" }, svg: chat, ancres: ancres(59, 59.5) },
  { id: "axolotl", nom: { fr: "Axolotl", en: "Axolotl" }, svg: axolotl, ancres: ancres(57, 60.5) },
];

const COULEURS: [Bi, string, string, string][] = [
  [{ fr: "Océan", en: "Ocean" }, "#7FB7C4", "#4E8A99", "#EAF6F8"],
  [{ fr: "Sable", en: "Sand" }, "#E6BE8A", "#BA8648", "#FBF1E2"],
  [{ fr: "Corail", en: "Coral" }, "#F3A183", "#D96A41", "#FDEDE6"],
  [{ fr: "Soleil", en: "Sun" }, "#F2CF6B", "#D9A62E", "#FFF6DA"],
  [{ fr: "Menthe", en: "Mint" }, "#8ED6A5", "#4FA871", "#E9F8EE"],
  [{ fr: "Lagon", en: "Lagoon" }, "#6FCFDC", "#2F9BAD", "#E3F7FA"],
  [{ fr: "Violet", en: "Violet" }, "#B3A1E6", "#7C63C9", "#F0ECFB"],
  [{ fr: "Rose", en: "Pink" }, "#F0A3C8", "#D2649A", "#FDECF4"],
];

const OBJETS: [string, Cat, Bi][] = [
  ["tophat", "hat", { fr: "Haut-de-forme", en: "Top hat" }],
  ["crown", "hat", { fr: "Couronne", en: "Crown" }],
  ["cap", "hat", { fr: "Casquette", en: "Cap" }],
  ["diving_mask", "glasses", { fr: "Masque de plongée", en: "Diving mask" }],
  ["sunglasses", "glasses", { fr: "Lunettes de soleil", en: "Sunglasses" }],
  ["round_glasses", "glasses", { fr: "Lunettes rondes", en: "Round glasses" }],
  ["heart_glasses", "glasses", { fr: "Lunettes cœur", en: "Heart glasses" }],
  ["handlebar", "moustache", { fr: "Moustache guidon", en: "Handlebar moustache" }],
  ["pencil", "moustache", { fr: "Moustache fine", en: "Pencil moustache" }],
  ["walrus", "moustache", { fr: "Moustache morse", en: "Walrus moustache" }],
  ["snorkel", "mouth", { fr: "Tuba", en: "Snorkel" }],
  ["lollipop", "mouth", { fr: "Sucette", en: "Lollipop" }],
  ["flower", "mouth", { fr: "Fleur", en: "Flower" }],
  ["bowtie", "neck", { fr: "Nœud papillon", en: "Bow tie" }],
  ["scarf", "neck", { fr: "Écharpe", en: "Scarf" }],
  ["medal", "neck", { fr: "Médaille", en: "Medal" }],
];

/** Pose le dessin, ses couleurs et ce qu'il porte. Renvoie les noms des objets. */
function peindre(corps: HTMLElement, espece: number, couleur: number, porte: Map<Cat, string>, l: Langue): string[] {
  const e = ESPECES[espece];
  const [, main, ombre, clair] = COULEURS[couleur];
  corps.innerHTML = e.svg; // dessin du depot, pas une saisie
  corps.style.setProperty("--companion-main", main);
  corps.style.setProperty("--companion-shade", ombre);
  corps.style.setProperty("--companion-light", clair);
  const mots: string[] = [];
  for (const [cat, id] of porte) {
    const a = e.ancres[cat];
    const [ox, oy] = PRISE[cat];
    const i = image(`/img/scubanion/accessories/${id}.svg`, "", 100, 100, "objet");
    i.loading = "eager";
    i.style.width = `${a.l}%`;
    i.style.left = `${a.x - (a.l * ox) / 100}%`;
    i.style.top = `${a.y - (a.l * oy) / 100}%`;
    corps.append(i);
    mots.push(OBJETS.find((o) => o[0] === id)![2][l]);
  }
  return mots;
}

/** Les trois autres animaux, poses sur l'eau de l'en-tete. */
export function decor(l: Langue): HTMLElement {
  const f = el("div", "famille");
  f.setAttribute("aria-hidden", "true");
  const trio: [number, number, [Cat, string][]][] = [
    [1, 1, [["hat", "crown"]]],
    [2, 2, [["glasses", "sunglasses"], ["neck", "bowtie"]]],
    [3, 7, [["glasses", "heart_glasses"]]],
  ];
  for (const [espece, couleur, objets] of trio) {
    const c = el("div", "compagnon");
    peindre(c, espece, couleur, new Map(objets), l);
    f.append(c);
  }
  return f;
}

/** Le compagnon et ses commandes. `reduit` : la version de l'accueil. */
export function compagnon(l: Langue, reduit = false): HTMLElement {
  let espece = 0;
  let couleur = 0;
  const porte = new Map<Cat, string>([["hat", "tophat"]]);

  const corps = el("div", "compagnon");
  corps.setAttribute("role", "img");

  function dessiner(saut = true): void {
    const mots = peindre(corps, espece, couleur, porte, l);
    corps.setAttribute("aria-label",
      `${ESPECES[espece].nom[l]}, ${COULEURS[couleur][0][l]}${mots.length ? `, ${mots.join(", ")}` : ""}`);
    if (saut) {
      corps.classList.remove("saute");
      void corps.offsetWidth;
      corps.classList.add("saute");
    }
    for (const b of outils.querySelectorAll<HTMLElement>("[data-c]")) {
      const [genre, cle] = b.dataset.c!.split(":");
      const actif = genre === "e" ? Number(cle) === espece
        : genre === "k" ? Number(cle) === couleur
          : [...porte.values()].includes(cle);
      b.setAttribute("aria-pressed", String(actif));
    }
  }

  const outils = el("div", "compagnon-outils");
  const groupe = (titre: string, classe: string, ...b: HTMLElement[]) => {
    const g = bloc("div", classe, ...b);
    g.setAttribute("role", "group");
    g.setAttribute("aria-label", titre);
    return g;
  };

  outils.append(groupe(dire(l, "Animal", "Animal"), "choix-espece",
    ...ESPECES.map((e, i) => {
      const b = bouton(e.nom[l], "choix", () => { espece = i; dessiner(); });
      b.dataset.c = `e:${i}`;
      return b;
    })));
  outils.append(groupe(dire(l, "Couleur", "Colour"), "choix-couleur",
    ...COULEURS.map(([n, main], i) => {
      const b = bouton("", "pastille", () => { couleur = i; dessiner(); });
      b.style.setProperty("--c", main);
      b.title = n[l];
      b.setAttribute("aria-label", n[l]);
      b.dataset.c = `k:${i}`;
      return b;
    })));
  const objets = reduit ? OBJETS.filter((_, i) => [0, 1, 4, 6, 7, 10, 13, 14].includes(i)) : OBJETS;
  outils.append(groupe(dire(l, "Accessoires", "Accessories"), "choix-objet",
    ...objets.map(([id, cat, n]) => {
      const b = bouton("", "objet-choix", () => {
        if (porte.get(cat) === id) porte.delete(cat);
        else porte.set(cat, id);
        dessiner();
      });
      b.append(image(`/img/scubanion/accessories/${id}.svg`, n[l], 100, 100));
      b.title = n[l];
      b.dataset.c = `o:${id}`;
      return b;
    })));
  dessiner(false);

  return bloc("div", "compagnon-bloc", bloc("div", "compagnon-scene", corps), outils);
}

export function signature(l: Langue): HTMLElement {
  return bloc("section", "signature scuba-signature",
    el("h2", undefined, dire(l, "Habille-le", "Dress it up")),
    compagnon(l));
}

const ECRANS: [string, Bi][] = [
  ["accueil", { fr: "L'accueil", en: "Home" }],
  ["carte", { fr: "La carte", en: "The map" }],
  ["quetes", { fr: "Les quêtes", en: "Quests" }],
  ["amis", { fr: "Les amis", en: "Friends" }],
];

export function galerie(l: Langue): HTMLElement {
  const tel = el("div", "scuba-ecrans");
  // La bande defile au doigt : au clavier, il faut pouvoir s'y arreter.
  tel.tabIndex = 0;
  tel.setAttribute("role", "region");
  tel.setAttribute("aria-label", dire(l, "Écrans de l'appli", "App screens"));
  ECRANS.forEach(([id, n], i) => tel.append(reveler(bloc("figure", "",
    image(`/img/scubanion/${id}.webp`, dire(l, `Écran de l'appli : ${n.fr.toLowerCase()}`, `App screen: ${n.en.toLowerCase()}`), 620, 1342),
    el("figcaption", undefined, n[l])), i)));
  return bloc("section", "galerie",
    el("h2", undefined, dire(l, "La borne, au musée", "The kiosk, at the museum")),
    bloc("figure", "scuba-film",
      video("/img/scubanion/borne-musee.mp4", dire(l,
        "Animation : un téléphone approche d'une borne à côté d'un tableau, et le compagnon gagne le chapeau du portrait",
        "Animation: a phone approaches a kiosk next to a painting, and the companion wins the portrait's hat"),
      1120, 630, "/img/scubanion/borne-musee.webp"),
      el("figcaption", undefined, dire(l,
        "L'idée en seize secondes : on approche le téléphone, le compagnon repart avec un souvenir du lieu.",
        "The idea in sixteen seconds: hold your phone close, the companion leaves with a souvenir of the place."))),
    el("h2", undefined, dire(l, "L'appli", "The app")),
    tel);
}
