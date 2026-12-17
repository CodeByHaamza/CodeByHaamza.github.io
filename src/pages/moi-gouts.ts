// Le reste de mes gouts, en images : les series lues, la pellicule des films et
// des animes, et la vitrine des jeux.

import type { Bi, Langue } from "../contenu/donnees";
import { ANIMES, COMPTES, FILMS, JEUX, LUS } from "../contenu/gouts";
import { bloc, boucle, calme, dire, el, image, reveler } from "../ui";

function tete(titre: string, gros: number | null, suite: string): HTMLElement {
  return bloc("div", "gouts-tete", el("h3", undefined, titre),
    bloc("p", "", gros === null ? null : el("strong", undefined, String(gros)), suite));
}

/* ------------------------------------------------ les series lues */

export function mur(l: Langue): HTMLElement {
  const ul = el("ul", "mur");
  LUS.forEach((x, i) => {
    const gros = i < 3;
    const li = bloc("li", gros ? "gros" : "", image(`/img/gouts/lus/${x.f}.webp`, x.t[l], gros ? 340 : 190, gros ? 510 : 285), el("span", undefined, x.t[l]));
    li.style.setProperty("--d", String((i * 7) % 23));
    li.lastElementChild?.setAttribute("aria-hidden", "true");
    ul.append(li);
  });
  return bloc("div", "gouts-bloc",
    tete(dire(l, "Tout ce que j'ai lu", "Everything I have read"), COMPTES.tomesLus, dire(l,
      ` tomes, ${COMPTES.series} séries. En grand, mes trois préférées : Steel Ball Run, Punpun, Uzumaki.`,
      ` volumes, ${COMPTES.series} series. The big ones are my three favourites: Steel Ball Run, Punpun, Uzumaki.`)),
    ul);
}

/* --------------------------------------------------- la pellicule */

/** Une bande qui avance seule, se tire a la main, et tourne en rond. */
function bande(x: { f: string; t: string }[], vers: 1 | -1, nom: string): HTMLElement {
  const piste = el("div", "bande-piste");
  for (const copie of [0, 1]) {
    const ul = el("ul");
    if (copie) ul.setAttribute("aria-hidden", "true");
    for (const p of x) ul.append(bloc("li", "", image(`/img/gouts/${p.f}.webp`, copie ? "" : p.t, 280, 420)));
    piste.append(ul);
  }
  const cadre = bloc("div", "bande", piste);
  cadre.tabIndex = 0;
  cadre.setAttribute("role", "region");
  cadre.setAttribute("aria-label", nom);
  if (calme()) return cadre;
  let pause = false, reste = 0, pret = false, tire = -1;
  const moitie = () => piste.scrollWidth / 2;
  cadre.addEventListener("pointerenter", () => { pause = true; });
  cadre.addEventListener("pointerleave", () => { pause = false; tire = -1; });
  cadre.addEventListener("focus", () => { pause = cadre.matches(":focus-visible"); });
  cadre.addEventListener("blur", () => { pause = false; });
  // Au doigt, le navigateur fait defiler ; a la souris, on tire.
  cadre.addEventListener("pointerdown", (e) => { if (e.pointerType === "mouse") { tire = e.clientX; cadre.setPointerCapture(e.pointerId); } });
  cadre.addEventListener("pointermove", (e) => { if (tire >= 0) { cadre.scrollLeft -= e.clientX - tire; tire = e.clientX; } });
  cadre.addEventListener("pointerup", () => { tire = -1; });
  boucle(cadre, (dt) => {
    const m = moitie();
    if (!pret) { cadre.scrollLeft = vers > 0 ? 1 : m; pret = m > 0; }
    if (!pause) {
      reste += dt * 34 * vers;
      const pas = Math.trunc(reste);
      if (pas) { cadre.scrollLeft += pas; reste -= pas; }
    }
    if (cadre.scrollLeft >= m) cadre.scrollLeft -= m;
    else if (cadre.scrollLeft <= 0) cadre.scrollLeft += m;
  });
  return cadre;
}

export function pellicule(l: Langue): HTMLElement {
  return bloc("div", "gouts-bloc",
    tete(dire(l, "Films et animes", "Films and anime"), null, dire(l,
      "La trilogie Spider-Verse, sans discussion. Côté anime, Fullmetal Alchemist Brotherhood et L'Attaque des Titans.",
      "The Spider-Verse trilogy, no debate. For anime, Fullmetal Alchemist Brotherhood and Attack on Titan.")),
    bande(FILMS, 1, dire(l, "Mes films préférés", "My favourite films")),
    bande(ANIMES, -1, dire(l, "Des animes que j'ai vus", "Anime I have watched")));
}

/* ------------------------------------------------------- les jeux */

const COUPE = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v2h3v3c0 2.5-1.7 4.3-4.2 4.8A6 6 0 0 1 13 15.9V18h3v3H8v-3h3v-2.1a6 6 0 0 1-3.800-3.100C4.700 12.300 3 10.500 3 8V5h3zm0 4H5v1c0 1.200.5 2 1.300 2.500zm12 0v3.500c.8-.5 1-1.300 1-2.500V7z"/></svg>`;

export function vitrine(l: Langue): HTMLElement {
  const ul = el("ul", "jeux");
  const mot: Bi = { fr: "platiné", en: "platinum" };
  JEUX.forEach((j, i) => {
    const gros = i < 4;
    const li = bloc("li", gros ? "gros" : "", image(`/img/gouts/jeux/${j.f}.webp`, j.platine ? `${j.t}, ${mot[l]}` : j.t, gros ? 300 : 220, gros ? 450 : 330));
    if (j.platine) {
      const c = el("span", "coupe");
      c.innerHTML = COUPE;
      li.append(c);
    }
    if (!calme()) {
      li.addEventListener("pointermove", (e) => {
        const r = li.getBoundingClientRect();
        li.style.setProperty("--rx", `${((0.5 - (e.clientY - r.top) / r.height) * 22).toFixed(1)}deg`);
        li.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width - 0.5) * 26).toFixed(1)}deg`);
        li.style.setProperty("--lx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(0)}%`);
      });
      li.addEventListener("pointerleave", () => { for (const v of ["--rx", "--ry"]) li.style.removeProperty(v); });
    }
    ul.append(reveler(li, i % 8));
  });
  const total = bloc("li", "total", el("strong", undefined, String(COMPTES.platines)), el("span", undefined, dire(l, "platines", "platinums")));
  ul.append(total);
  return bloc("div", "gouts-bloc",
    tete(dire(l, "Mes jeux", "My games"), null, dire(l,
      "Mes quatre préférés en grand. La coupe, c'est le platine : tous les trophées.",
      "My four favourites, up front. The cup means platinum: every trophy.")),
    ul);
}

export function credits(l: Langue): HTMLElement {
  return el("p", "note", dire(l,
    "Couvertures, affiches et jaquettes appartiennent à leurs éditeurs. Images trouvées chez la BnF, Kana, Ki-oon, Open Library, MangaDex, AniList, TMDB, Steam et Wikipédia. Ce site utilise des images de TMDB, sans être approuvé ni certifié par TMDB.",
    "Covers, posters and box art belong to their publishers. Images found at the BnF, Kana, Ki-oon, Open Library, MangaDex, AniList, TMDB, Steam and Wikipedia. This site uses images from TMDB but is not endorsed or certified by TMDB."));
}
