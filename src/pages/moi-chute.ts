// Les logos des outils se decrochent et tombent. Les noms restent a leur
// place : la liste se lit toujours, meme quand tout est par terre.

import type { Langue } from "../contenu/donnees";
import { boucle, bouton, calme, dire, surSortie } from "../ui";

interface Corps {
  n: HTMLElement;
  /** Sa place dans la liste, puis ou il en est. */
  ox: number; oy: number; x: number; y: number;
  vx: number; vy: number; a: number; va: number; r: number;
  attente: number;
}

const GRAVITE = 1900;

/** Le bouton qui fait tomber les logos de `zone`, puis les range. */
export function brancherChute(zone: HTMLElement, l: Langue): HTMLButtonElement | null {
  if (calme()) return null;
  let corps: Corps[] = [];
  let tenu: Corps | null = null;
  let mx = 0, my = 0;

  function lacher(): void {
    const z = zone.getBoundingClientRect();
    corps = [...zone.querySelectorAll<HTMLElement>(".logo")].map((n) => {
      const b = n.getBoundingClientRect();
      const x = b.left + b.width / 2 - z.left, y = b.top + b.height / 2 - z.top;
      return {
        n, ox: x, oy: y, x, y, a: 0, r: n.offsetWidth / 2, attente: Math.random() * 0.45,
        vx: (Math.random() - 0.5) * 280, vy: -Math.random() * 280, va: (Math.random() - 0.5) * 8,
      };
    });
    zone.classList.add("tombe");
  }
  function ranger(): void {
    const rendus = corps;
    corps = [];
    tenu = null;
    zone.classList.remove("tombe");
    zone.classList.add("remonte");
    for (const c of rendus) c.n.style.transform = "";
    window.setTimeout(() => zone.classList.remove("remonte"), 650);
  }

  function avancer(dt: number): void {
    const L = zone.clientWidth, H = zone.clientHeight;
    const libres = corps.filter((c) => (c.attente -= dt) <= 0);
    for (const c of libres) {
      if (c === tenu) {
        c.vx = (mx - c.x) * 14;
        c.vy = (my - c.y) * 14;
      } else c.vy += GRAVITE * dt;
      c.x += c.vx * dt; c.y += c.vy * dt; c.a += c.va * dt;
      if (c.x < c.r) { c.x = c.r; c.vx = Math.abs(c.vx) * 0.5; }
      if (c.x > L - c.r) { c.x = L - c.r; c.vx = -Math.abs(c.vx) * 0.5; }
      if (c.y > H - c.r) {
        c.y = H - c.r;
        c.vy = Math.abs(c.vy) < 60 ? 0 : -c.vy * 0.42;
        c.vx *= 1 - 2.4 * dt;
        c.va += (c.vx / c.r - c.va) * 0.25;
      }
    }
    // Des ronds qui se poussent : assez juste pour des vignettes carrees.
    for (let i = 0; i < libres.length; i++) {
      for (let j = i + 1; j < libres.length; j++) {
        const a = libres[i], b = libres[j];
        const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.01, m = (a.r + b.r) * 1.04;
        if (d >= m) continue;
        const nx = dx / d, ny = dy / d, e = (m - d) / 2;
        a.x -= nx * e; a.y -= ny * e; b.x += nx * e; b.y += ny * e;
        const v = ((b.vx - a.vx) * nx + (b.vy - a.vy) * ny) * 0.66;
        if (v >= 0) continue;
        a.vx += v * nx; a.vy += v * ny; b.vx -= v * nx; b.vy -= v * ny;
      }
    }
  }

  boucle(zone, (dt) => {
    if (!corps.length) return;
    for (let i = 0; i < 3; i++) avancer(dt / 3);
    for (const c of corps) {
      c.n.style.transform = `translate(${(c.x - c.ox).toFixed(1)}px, ${(c.y - c.oy).toFixed(1)}px) rotate(${c.a.toFixed(3)}rad)`;
    }
  });

  function suivre(e: PointerEvent): void {
    const z = zone.getBoundingClientRect();
    mx = e.clientX - z.left;
    my = e.clientY - z.top;
  }
  zone.addEventListener("pointerdown", (e) => {
    const n = (e.target as Element).closest(".logo");
    tenu = corps.find((c) => c.n === n) ?? null;
    if (!tenu) return;
    e.preventDefault();
    zone.setPointerCapture(e.pointerId);
    suivre(e);
  });
  zone.addEventListener("pointermove", suivre);
  for (const fin of ["pointerup", "pointercancel"] as const) zone.addEventListener(fin, () => { tenu = null; });

  const b = bouton("", "btn", () => {
    if (corps.length) ranger(); else lacher();
    nommer();
  });
  const nommer = () => {
    b.textContent = corps.length ? dire(l, "Ranger", "Tidy up") : dire(l, "Tout faire tomber", "Drop everything");
  };
  nommer();

  // Si la page change de largeur, les places d'origine ne valent plus rien.
  let largeur = 0;
  const ro = new ResizeObserver(() => {
    if (corps.length && zone.clientWidth !== largeur) { ranger(); nommer(); }
    largeur = zone.clientWidth;
  });
  ro.observe(zone);
  surSortie(() => ro.disconnect());
  return b;
}
