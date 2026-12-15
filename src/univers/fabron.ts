// Five Nights at Fabron : le moniteur de surveillance.
//
// Une petite nuit de 90 secondes. Les creatures ne bougent que sur les
// cameras qu'on ne regarde pas. Aucun son ni image surprise : la page
// reste lisible pour tout le monde.

import type { Bi, Langue } from "../contenu/donnees";
import { bloc, bouton, boucle, calme, chaque, dire, el, image } from "../ui";

interface Cam { id: string; nom: Bi; vues: Record<string, string>; large?: boolean }

const cam = (id: string, fr: string, en: string, vues: string, large = false): Cam => ({
  id, nom: { fr, en }, large,
  vues: Object.fromEntries(vues.split(" ").filter(Boolean).map((x) => x.split(":"))),
});

/** Pour chaque camera : quelle creature peut y etre, et l'image associee. */
const CAMERAS: Cam[] = [
  cam("ext_01", "La façade", "The front", "burncap:burncap_02", true),
  cam("ext_02", "Le côté", "The side", "bluebear:bluebear oneeyed:oneeyed redbear:redbear"),
  cam("ext_03", "La cour", "The yard", "redbear:bluebear_out bluebear:redbear_out"),
  cam("esc_01", "Escalier, 1er", "Stairs, 1st", "bluebear:bluebear oneeyed:oneeyed"),
  cam("esc_02", "Escalier, 2e", "Stairs, 2nd", "redbear:redbear"),
  cam("esc_03", "Escalier, 3e", "Stairs, 3rd", "redbear:redbear"),
  cam("int_01", "Les serveurs", "The servers", "goldenfabron:golden_fabron"),
  cam("int_02", "Couloir nord", "North corridor", "redbear:redbear"),
  cam("int_03", "Couloir sud", "South corridor", "bluebear:bluebear oneeyed:oneeyed"),
  cam("int_04", "Sous-sol", "Basement", ""),
  cam("int_05", "Le hall", "The hall", "bluebear:bluebear oneeyed:oneeyed redbear:redbear", true),
];

const CREATURES: Record<string, string> = {
  redbear: "Redbear", bluebear: "Bluebear", oneeyed: "Oneeyed",
  burncap: "Burncap", goldenfabron: "GoldenFabron",
};

const NUIT = 90; // secondes pour aller de minuit a 6 heures

export function signature(l: Langue): HTMLElement {
  const ou = new Map<string, number>();
  let actuelle = 10;
  let t = 0;
  let fini = false;

  const vue = el("div", "fabron-vue");
  const neige = el("canvas", "fabron-neige");
  neige.width = 160;
  neige.height = 120;
  neige.setAttribute("aria-hidden", "true");
  const heure = el("span", "fabron-heure", "00:00");
  const nomCam = el("span", "fabron-cam");
  const etat = el("p", "fabron-etat");
  etat.setAttribute("role", "status");
  const plan = el("div", "fabron-plan");
  plan.setAttribute("role", "group");
  plan.setAttribute("aria-label", dire(l, "Caméras", "Cameras"));
  let parasite = 1;

  function deplacer(qui: string): void {
    const libres = CAMERAS.map((_, i) => i).filter((i) =>
      i !== actuelle && CAMERAS[i].vues[qui] && ![...ou.entries()].some(([q, c]) => c === i && q !== qui));
    if (ou.get(qui) === actuelle || !libres.length) return;
    ou.set(qui, libres[Math.floor(Math.random() * libres.length)]);
  }

  function montrer(i: number): void {
    actuelle = i;
    parasite = 1;
    const c = CAMERAS[i];
    const qui = [...ou.entries()].find(([, j]) => j === i)?.[0];
    const fichier = c.id === "int_04" ? "int_04" : `${c.id}_${qui ? c.vues[qui] : "empty"}`;
    const titre = `CAM ${c.id.toUpperCase().replace("_", "-")}`;
    const img = image(`/img/fabron/${fichier}.webp`,
      `${titre}, ${c.nom[l]}. ${qui ? `${CREATURES[qui]} ${dire(l, "est là", "is there")}.` : dire(l, "Personne.", "Nobody.")}`,
      c.large ? 760 : 570, c.large ? 560 : 760);
    img.loading = "eager";
    vue.replaceChildren(img);
    nomCam.textContent = `${titre} · ${c.nom[l]}`;
    if (!fini) {
      etat.textContent = c.id === "int_04" ? dire(l, "Plus d'image au sous-sol. Écoute.", "No picture in the basement. Listen.")
        : qui ? dire(l, `${CREATURES[qui]}. Ne le quitte pas des yeux.`, `${CREATURES[qui]}. Keep your eyes on it.`)
          : dire(l, "Personne ici. Donc ailleurs.", "Nobody here. So somewhere else.");
    }
    [...plan.children].forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
  }

  function nuit(): void {
    t = 0;
    fini = false;
    ou.clear();
    for (const q of Object.keys(CREATURES)) deplacer(q);
    montrer(actuelle);
  }

  CAMERAS.forEach((c, i) => {
    const b = bouton(c.id.toUpperCase().replace("_", "-"), "fabron-bouton", () => montrer(i));
    b.title = c.nom[l];
    plan.append(b);
  });
  nuit();

  chaque(2600, () => {
    if (fini) return;
    const q = Object.keys(CREATURES);
    deplacer(q[Math.floor(Math.random() * q.length)]);
  });

  const n = neige.getContext("2d")!;
  const grain = n.createImageData(neige.width, neige.height);
  boucle(neige, (dt) => {
    if (!fini) {
      t += dt;
      const min = Math.min(Math.floor((t / NUIT) * 360), 360);
      heure.textContent = `0${Math.floor(min / 60)}:${String(min % 60).padStart(2, "0")}`;
      if (min >= 360) {
        fini = true;
        etat.textContent = dire(l, "6 heures. La grille se rouvre, tu as tenu. ", "6 a.m. The gate opens, you made it. ");
        etat.append(bouton(dire(l, "Une autre nuit", "Another night"), "btn", nuit));
      }
    }
    if (calme()) return;
    parasite = Math.max(0.09, parasite - dt * 2.6);
    for (let i = 0; i < grain.data.length; i += 4) {
      const g = Math.random() * 255;
      grain.data[i] = g * 0.8;
      grain.data[i + 1] = g;
      grain.data[i + 2] = g * 0.85;
      grain.data[i + 3] = 255 * parasite;
    }
    n.putImageData(grain, 0, 0);
  });

  return bloc("section", "signature fabron-signature",
    el("h2", undefined, dire(l, "Prends ton tour de garde", "Take your shift")),
    el("p", "sous-titre", dire(l,
      "Elles ne bougent que quand tu regardes ailleurs.",
      "They only move when you look elsewhere.")),
    bloc("div", "fabron-poste",
      bloc("div", "fabron-ecran", vue, neige,
        bloc("div", "fabron-incruste", el("span", "fabron-rec", "REC"), nomCam, heure)),
      bloc("div", "fabron-pupitre", plan, etat)));
}

export function galerie(l: Langue): HTMLElement {
  return bloc("section", "galerie fabron-bureau",
    el("h2", undefined, dire(l, "Ton bureau", "Your desk")),
    bloc("div", "fabron-duo",
      bloc("figure", "", image("/img/fabron/desk_open_redbear_left.webp", dire(l, "Une salle de cours la nuit, une silhouette dans la porte de gauche", "A classroom at night, a figure in the left doorway"), 1100, 810),
        el("figcaption", undefined, dire(l, "Deux portes. Les fermer fait chauffer la salle.", "Two doors. Closing them heats up the room."))),
      bloc("figure", "", image("/img/fabron/desk_blackout_oneeyed.webp", dire(l, "La même salle, sans lumière, un visage dans l'ombre", "The same room with the lights out, a face in the dark"), 1100, 810),
        el("figcaption", undefined, dire(l, "À 100 %, tout s'éteint.", "At 100%, everything goes dark.")))));
}
