// Les photos, en tirages poses sur une table. On les attrape, on les lance,
// un clic en pose une au premier plan. Sur telephone, c'est un paquet.

import type { Bi, Langue } from "../contenu/donnees";
import { arrivee, bloc, boucle, bouton, calme, dire, el, image, surSortie } from "../ui";

interface Place { x: number; y: number; r: number }
interface Photo { id: string; l: number; h: number; alt: Bi; mot: Bi }

const PHOTOS: Photo[] = [
  { id: "dune", l: 1000, h: 1250, mot: { fr: "La dune", en: "The dune" }, alt: { fr: "Debout sur une dune orange", en: "Standing on an orange dune" } },
  { id: "voiture", l: 747, h: 996, mot: { fr: "La vitre", en: "The window" }, alt: { fr: "Dans une voiture la nuit, derrière une vitre mouillée", en: "In a car at night, behind a wet window" } },
  { id: "cabine", l: 1000, h: 1333, mot: { fr: "La cabine", en: "The booth" }, alt: { fr: "Au téléphone dans une cabine, la nuit", en: "On the phone in a booth, at night" } },
  { id: "studio-1", l: 864, h: 1152, mot: { fr: "Le studio", en: "The studio" }, alt: { fr: "Portrait sur fond rouge, manteau noir", en: "Portrait on a red background, black coat" } },
  { id: "jardin", l: 1000, h: 1333, mot: { fr: "Le jardin", en: "The garden" }, alt: { fr: "De dos, devant les jardins d'un palais", en: "From behind, facing a palace garden" } },
];

/** Cinq places sur la table, en part de sa largeur et de sa hauteur. */
const PLACES: Place[] = [
  { x: 0.125, y: 0.52, r: -6 }, { x: 0.315, y: 0.46, r: 4 }, { x: 0.505, y: 0.55, r: -3 },
  { x: 0.695, y: 0.46, r: 5 }, { x: 0.875, y: 0.54, r: -5 },
];

interface Tirage {
  n: HTMLButtonElement; place: Place;
  x: number; y: number; r: number; e: number;
  vx: number; vy: number; vr: number;
  /** Ou il veut aller. */
  cx: number; cy: number; cr: number; ce: number;
  /** Un ressort le ramene a sa place, il glisse sur son elan, ou on le tient. */
  etat: "ressort" | "elan" | "tenu";
}

export function tirages(l: Langue): HTMLElement {
  const table = el("div", "moi-table");
  let L = 0, H = 0, haut = 10, temps = 0;
  let zoom: Tirage | null = null;
  let minuterie = 0;
  // A retenir maintenant : quand la table est mesuree, la reprise est finie.
  const entree = arrivee();
  const paquet = () => L < 720;

  const ts = PHOTOS.map((p, i): Tirage => {
    const n = el("button", "tirage");
    n.type = "button";
    n.setAttribute("aria-label", p.alt[l]);
    n.setAttribute("aria-pressed", "false");
    const img = image(`/img/moi/${p.id}.webp`, "", p.l, p.h);
    img.draggable = false;
    n.append(img, el("span", "tirage-mot", p.mot[l]));
    table.append(n);
    return { n, place: PLACES[i], x: 0, y: 0, r: 0, e: 1, vx: 0, vy: 0, vr: 0, cx: 0, cy: 0, cr: 0, ce: 1, etat: "ressort" };
  });
  /** L'ordre du paquet : le premier est dessus. */
  let ordre = ts.map((_, i) => i);

  function ecrire(t: Tirage): void {
    const souffle = t.etat === "tenu" || t === zoom || calme() ? 0 : Math.sin(temps * 1.1 + t.place.x * 9) * 0.8;
    t.n.style.transform = `translate(${t.x.toFixed(1)}px, ${t.y.toFixed(1)}px) translate(-50%, -50%) rotate(${(t.r + souffle).toFixed(2)}deg) scale(${t.e.toFixed(3)})`;
  }
  function poser(): void {
    for (const t of ts) {
      Object.assign(t, { x: t.cx, y: t.cy, r: t.cr, e: t.ce });
      ecrire(t);
    }
  }
  function viser(): void {
    ts.forEach((t, i) => {
      const rang = ordre.indexOf(i);
      t.etat = "ressort";
      if (t === zoom) Object.assign(t, { cx: L / 2, cy: H / 2, cr: 0, ce: paquet() ? 1.1 : 1.3 });
      else if (paquet()) {
        Object.assign(t, {
          cx: L / 2 + (rang % 2 ? 1 : -1) * rang * 8, cy: H / 2 + rang * 5 - 10,
          cr: rang ? t.place.r : t.place.r * 0.3, ce: 1 - rang * 0.02,
        });
        t.n.style.zIndex = String(10 - rang);
      } else Object.assign(t, { cx: t.place.x * L, cy: t.place.y * H, cr: t.place.r, ce: 1 });
    });
    if (calme()) poser();
  }
  function dezoomer(): void {
    zoom?.n.setAttribute("aria-pressed", "false");
    zoom = null;
  }
  function agrandir(t: Tirage): void {
    const deja = zoom === t;
    dezoomer();
    if (!deja) {
      zoom = t;
      t.n.setAttribute("aria-pressed", "true");
    }
    viser();
    if (zoom) t.n.style.zIndex = String(20 + ++haut);
  }

  for (const t of ts) {
    let px = 0, py = 0, bouge = 0, avant = 0;
    t.n.addEventListener("pointerdown", (e) => {
      if (e.button) return;
      t.n.setPointerCapture(e.pointerId);
      px = e.clientX; py = e.clientY; bouge = 0; avant = e.timeStamp;
    });
    t.n.addEventListener("pointermove", (e) => {
      if (!t.n.hasPointerCapture(e.pointerId)) return;
      const dx = e.clientX - px, dy = e.clientY - py;
      bouge += Math.abs(dx) + Math.abs(dy);
      if (bouge < 6) return;
      if (t.etat !== "tenu") {
        if (zoom === t) dezoomer();
        t.etat = "tenu";
        t.ce = 1;
        t.n.style.zIndex = String(++haut);
        t.n.classList.add("tenu");
      }
      const dt = Math.max((e.timeStamp - avant) / 1000, 0.004);
      t.vx = t.vx * 0.5 + (dx / dt) * 0.5;
      t.vy = t.vy * 0.5 + (dy / dt) * 0.5;
      t.x += dx; t.y += dy;
      px = e.clientX; py = e.clientY; avant = e.timeStamp;
      if (calme()) ecrire(t);
    });
    const lacher = () => {
      t.n.classList.remove("tenu");
      if (t.etat !== "tenu") return;
      if (!paquet()) {
        t.etat = "elan";
        t.vr = t.vx * 0.02;
        return;
      }
      // Lance assez loin, le tirage passe sous le paquet.
      if (Math.abs(t.x - L / 2) < 70 && Math.abs(t.vx) < 500) { viser(); return; }
      const i = ts.indexOf(t);
      Object.assign(t, { etat: "ressort", cx: L / 2 + Math.sign(t.x - L / 2 || 1) * L * 0.9, cr: t.vx / 60 });
      window.clearTimeout(minuterie);
      minuterie = window.setTimeout(() => {
        ordre = [...ordre.filter((k) => k !== i), i];
        viser();
      }, calme() ? 0 : 230);
    };
    t.n.addEventListener("pointerup", lacher);
    t.n.addEventListener("pointercancel", lacher);
    // detail vaut 0 au clavier : la, il n'y a pas eu de glisser.
    t.n.addEventListener("click", (e) => { if (bouge < 6 || !e.detail) agrandir(t); });
  }

  const ro = new ResizeObserver(() => {
    const premiere = !L;
    L = table.clientWidth;
    H = table.clientHeight;
    viser();
    if (!premiere) return;
    if (!entree) { poser(); return; }
    ts.forEach((t, i) => {
      Object.assign(t, { x: L / 2 + (i - 2) * 40, y: H * 1.7 + i * 120, r: (i - 2) * 24 });
      ecrire(t);
    });
  });
  ro.observe(table);
  surSortie(() => { ro.disconnect(); window.clearTimeout(minuterie); });

  if (!calme()) {
    boucle(table, (brut) => {
      const dt = Math.min(brut, 0.034);
      temps += dt;
      for (const t of ts) {
        if (t.etat === "tenu") {
          t.r += (Math.max(-16, Math.min(16, t.vx * 0.012)) - t.r) * (1 - Math.exp(-dt * 8));
          t.e += (1.04 - t.e) * (1 - Math.exp(-dt * 10));
          ecrire(t);
          continue;
        }
        if (t.etat === "ressort") {
          t.vx += ((t.cx - t.x) * 110 - t.vx * 16) * dt;
          t.vy += ((t.cy - t.y) * 110 - t.vy * 16) * dt;
          t.vr += ((t.cr - t.r) * 110 - t.vr * 16) * dt;
        } else {
          const f = Math.exp(-dt * 3.2);
          t.vx *= f; t.vy *= f; t.vr *= f;
          // Les bords de la table renvoient le tirage.
          if ((t.x < 60 && t.vx < 0) || (t.x > L - 60 && t.vx > 0)) { t.vx *= -0.6; t.vr *= -0.6; }
          if ((t.y < 60 && t.vy < 0) || (t.y > H - 60 && t.vy > 0)) t.vy *= -0.6;
          t.x = Math.min(Math.max(t.x, 20), L - 20);
          t.y = Math.min(Math.max(t.y, 20), H - 20);
        }
        t.e += (t.ce - t.e) * (1 - Math.exp(-dt * 10));
        t.x += t.vx * dt; t.y += t.vy * dt; t.r += t.vr * dt;
        ecrire(t);
      }
    });
  }

  const melanger = bouton(dire(l, "Mélanger", "Shuffle"), "btn", () => {
    dezoomer();
    // Chacun avance d'une a quatre places : personne ne reste ou il est.
    const pas = 1 + Math.floor(Math.random() * 4);
    for (const t of ts) t.place = PLACES[(PLACES.indexOf(t.place) + pas) % PLACES.length];
    ordre = [...ordre.slice(1), ordre[0]];
    viser();
    if (!calme()) for (const t of ts) { t.vy -= 600 + Math.random() * 600; t.vr += (Math.random() - 0.5) * 500; }
  });
  return bloc("section", "section moi-photos", table,
    bloc("div", "moi-sous", el("p", "note", dire(l,
      "Attrape-les, lance-les. Un clic en pose une devant.",
      "Grab them, throw them. A click brings one to the front.")), melanger));
}
