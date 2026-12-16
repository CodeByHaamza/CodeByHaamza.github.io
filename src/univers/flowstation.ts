// FlowStation : la pompe de l'automate et la vraie regle du projet. Une cuve
// a 20 % ou moins commande seule le plein, livre sept jours plus tard, et
// jamais deux commandes a la fois (api/check_alertes_stock.php).

import type { Langue } from "../contenu/donnees";
import { bloc, boucle, bouton, calme, dire, el } from "../ui";

interface Cuve {
  nom: string;
  /** Le prix de la base du projet. */
  prix: number;
  max: number;
  stock: number;
  c: string;
  /** Jour de livraison, s'il y a une commande en route. */
  livraison?: number;
  quantite?: number;
}

const SEUIL = 0.2;
const DELAI = 7;
/** Une journee de station, en secondes. */
const JOUR = 1.5;

export function signature(l: Langue): HTMLElement {
  const cuves: Cuve[] = [
    { nom: "SP95-E10", prix: 1.69, max: 20000, stock: 12600, c: "#2fae66" },
    { nom: "SP98", prix: 1.82, max: 15000, stock: 6900, c: "#2a7de1" },
    { nom: dire(l, "Gazole", "Diesel"), prix: 1.7, max: 30000, stock: 8400, c: "#e0a100" },
  ];
  const n = (v: number, d = 2) => v.toLocaleString(l === "fr" ? "fr-FR" : "en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  const led = (v: number, d = 2) => v.toFixed(d);

  let choisi = 0;
  let litres = 0;
  let sert = false;
  let jour = 1;
  let heure = 0;

  const ecran = { prix: el("b", "led"), litres: el("b", "led"), total: el("b", "led led-total") };
  const ligne = (nom: string, o: HTMLElement, unite: string) =>
    bloc("div", "pompe-ligne", el("span", undefined, nom), bloc("span", "pompe-valeur", o, el("small", undefined, unite)));

  const pistolets = el("div", "pompe-pistolets");
  pistolets.setAttribute("role", "group");
  pistolets.setAttribute("aria-label", dire(l, "Carburant", "Fuel"));
  cuves.forEach((c, i) => {
    const b = bouton(c.nom, "pistolet", () => { choisi = i; litres = 0; poser(); });
    b.style.setProperty("--c", c.c);
    pistolets.append(b);
  });

  const servir = el("button", "btn btn-plein pompe-servir", dire(l, "Maintenir pour servir", "Hold to pump"));
  servir.type = "button";
  const ouvrir = () => { if (!sert && litres >= 60) litres = 0; sert = true; servir.classList.add("sert"); };
  const fermer = () => { sert = false; servir.classList.remove("sert"); };
  servir.addEventListener("pointerdown", (ev) => { servir.setPointerCapture(ev.pointerId); ouvrir(); });
  for (const e of ["pointerup", "pointercancel", "blur"]) servir.addEventListener(e, fermer);
  servir.addEventListener("contextmenu", (ev) => ev.preventDefault());
  servir.addEventListener("keydown", (ev) => { if (ev.key === " " || ev.key === "Enter") { ev.preventDefault(); ouvrir(); } });
  servir.addEventListener("keyup", fermer);

  const vues = cuves.map((c) => {
    const niveau = el("span", "cuve-niveau");
    const pct = el("strong", "cuve-pct");
    const etat = el("span", "cuve-etat");
    const v = bloc("div", "cuve", bloc("div", "cuve-corps", niveau, el("span", "cuve-seuil"), pct), el("span", "cuve-nom", c.nom), etat);
    v.style.setProperty("--c", c.c);
    return { v, pct, etat };
  });

  const journal = el("ol", "station-journal");
  const noter = (texte: string, classe = "") => {
    journal.prepend(bloc("li", classe, el("span", undefined, dire(l, `Jour ${jour}`, `Day ${jour}`)), texte));
    while (journal.children.length > 4) journal.lastElementChild!.remove();
  };
  const quai = el("div", "station-quai");
  quai.setAttribute("aria-hidden", "true");

  /** La regle du projet, verifiee a chaque instant ici, a chaque ouverture du tableau de bord la-bas. */
  function surveiller(c: Cuve): void {
    if (c.livraison !== undefined || c.stock / c.max > SEUIL) return;
    c.livraison = jour + DELAI;
    c.quantite = c.max - c.stock;
    noter(dire(l,
      `${c.nom} à 20 %. Commande de ${n(c.quantite, 0)} L envoyée toute seule.`,
      `${c.nom} at 20%. Order for ${n(c.quantite, 0)} L sent by itself.`), "alerte");
  }
  function livrer(c: Cuve): void {
    if (c.livraison === undefined || jour < c.livraison) return;
    c.stock = Math.min(c.max, c.stock + (c.quantite ?? 0));
    c.livraison = undefined;
    noter(dire(l, `Le camion est passé : ${c.nom} refait le plein.`, `The truck came: ${c.nom} is full again.`), "livre");
    if (!calme()) {
      const camion = bloc("span", "camion", el("i"), el("b"));
      camion.style.setProperty("--c", c.c);
      camion.addEventListener("animationend", (ev) => { if (ev.target === camion) camion.remove(); });
      quai.append(camion);
    }
  }

  function poser(): void {
    const c = cuves[choisi];
    ecran.prix.textContent = led(c.prix);
    ecran.litres.textContent = led(litres);
    ecran.total.textContent = led(litres * c.prix);
    [...pistolets.children].forEach((b, i) => b.setAttribute("aria-pressed", String(i === choisi)));
    cuves.forEach((x, i) => {
      const part = x.stock / x.max;
      vues[i].v.style.setProperty("--part", `${(part * 100).toFixed(1)}%`);
      vues[i].v.classList.toggle("basse", part <= SEUIL);
      vues[i].pct.textContent = `${Math.round(part * 100)} %`;
      vues[i].etat.textContent = x.livraison === undefined ? "" : dire(l,
        `livraison dans ${Math.max(x.livraison - jour, 0)} j`, `delivery in ${Math.max(x.livraison - jour, 0)} d`);
    });
  }

  const s = bloc("section", "signature station",
    el("h2", undefined, dire(l, "Vide une cuve, pour voir", "Empty a tank and see")),
    el("p", "sous-titre", dire(l,
      "Garde le bouton enfoncé : toute la ville fait le plein avec toi. À 20 %, la station commande sans demander à personne.",
      "Keep the button down: the whole town fills up with you. At 20%, the station orders without asking anyone.")),
    bloc("div", "station-sol",
      bloc("div", "pompe",
        bloc("div", "pompe-ecran",
          ligne(dire(l, "Prix au litre", "Price per litre"), ecran.prix, "€"),
          ligne(dire(l, "Quantité", "Quantity"), ecran.litres, "L"),
          ligne(dire(l, "À payer", "To pay"), ecran.total, "€")),
        pistolets, servir),
      bloc("div", "station-cuves", ...vues.map((x) => x.v)),
      journal),
    quai);

  boucle(s, (dt) => {
    heure += dt;
    if (heure > JOUR) { heure = 0; jour += 1; cuves.forEach(livrer); }
    if (sert && litres < 60) {
      const c = cuves[choisi];
      litres = Math.min(60, litres + dt * 11);
      c.stock = Math.max(c.max * 0.02, c.stock - c.max * 0.085 * dt);
    }
    // Les autres clients, en bruit de fond.
    for (const c of cuves) c.stock = Math.max(c.max * 0.02, c.stock - c.max * 0.0035 * dt);
    cuves.forEach(surveiller);
    poser();
  });
  noter(dire(l, "La station est ouverte, jour et nuit.", "The station is open, day and night."));
  poser();
  return s;
}

/** Le totem des prix, sous l'auvent. */
export function decor(l: Langue): HTMLElement {
  const prix: [string, string, string][] = [
    ["SP95-E10", "1.69", "#2fae66"], ["SP98", "1.82", "#2a7de1"],
    [dire(l, "Gazole", "Diesel"), "1.70", "#e0a100"], [dire(l, "Borne 24 h/24", "Charging 24/7"), "ON", "#19b5c4"],
  ];
  const d = bloc("div", "totem", el("strong", "totem-nom", "FlowStation"));
  for (const [nom, v, c] of prix) {
    const r = bloc("div", "totem-prix", el("span", undefined, nom), el("b", "led", v));
    r.style.setProperty("--c", c);
    d.append(r);
  }
  d.setAttribute("aria-hidden", "true");
  return bloc("div", "parvis", el("div", "auvent"), d);
}
