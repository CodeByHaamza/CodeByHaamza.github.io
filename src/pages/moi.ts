// La page « moi ». Tout ce qui bouge ici se manipule aussi : les tirages se
// lancent, les logos tombent, l'etagere suit le doigt.

import { A_PROPOS, CV, GOUTS, LANGUES, MATERIEL, PILE, type Langue } from "../contenu/donnees";
import { bloc, boucle, calme, chaque, dire, el, image, lien, puces, reveler } from "../ui";
import { brancherChute } from "./moi-chute";
import { etagere } from "./moi-etagere";
import { tirages } from "./moi-tirages";

const SVG = "http://www.w3.org/2000/svg";

/* ------------------------------------------------ le bonjour */

const BONJOURS = [{ mot: "Salut", l: "fr" }, { mot: "Hello", l: "en" }, { mot: "Hola", l: "es" }];

/** Le titre se dit dans les trois langues, lettre par lettre. Un lecteur
 * d'ecran n'entend que celui de la page. */
function bonjour(l: Langue): HTMLElement {
  const mots = [...BONJOURS].sort((a, b) => Number(b.l === l) - Number(a.l === l));
  const h1 = el("h1", "titre-page moi-salut");
  const scene = el("span", "moi-mots");
  scene.setAttribute("aria-hidden", "true");
  for (const m of mots) {
    const s = el("span", "moi-mot");
    s.lang = m.l;
    [...m.mot].forEach((c, i) => {
      const lettre = el("span", undefined, c);
      lettre.style.setProperty("--i", String(i));
      s.append(lettre);
    });
    scene.append(s);
  }
  let i = 0;
  scene.children[0].classList.add("ici");
  h1.append(el("span", "moi-lu", mots[0].mot), scene);
  if (!calme()) {
    chaque(2600, () => {
      for (const s of scene.children) s.classList.remove("parti");
      scene.children[i].classList.replace("ici", "parti");
      i = (i + 1) % mots.length;
      scene.children[i].classList.add("ici");
    });
  }
  return h1;
}

/* ----------------------------------------------- le portrait */

// Le contour des verres, en pixels de la photo (864 x 1152).
const VERRES = "M198 281L200 267L217 250L250 237L288 227L302 232L312 248L312 280L302 313L290 330L273 340L240 348L220 337L205 317L200 300Z"
  + "M347 237L350 220L363 207L403 192L447 187L462 193L473 210L477 230L477 257L467 277L452 292L417 303L397 305L380 295L360 270L347 248Z";

/** La photo, une lampe qui suit la souris, et un reflet dans les verres. */
function portrait(l: Langue): HTMLElement {
  const face = image("/img/moi/studio-2.webp", dire(l, "Hamza Karrouchi, portrait", "Hamza Karrouchi, portrait"), 864, 1152, "moi-face");
  face.loading = "eager";
  const plan = bloc("div", "moi-plan", face);
  const cadre = bloc("div", "moi-cadre", plan);
  if (calme()) return cadre;

  const s = document.createElementNS(SVG, "svg");
  s.setAttribute("viewBox", "0 0 864 1152");
  s.setAttribute("class", "moi-reflet");
  s.setAttribute("aria-hidden", "true");
  s.innerHTML = `<defs><clipPath id="verres"><path d="${VERRES}"/></clipPath>
    <linearGradient id="eclat"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".45" stop-color="#fff3d6" stop-opacity=".85"/><stop offset=".6" stop-color="#fff3d6" stop-opacity=".25"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
    <g clip-path="url(#verres)"><path class="moi-eclat" d="M60 400L150 140H250L160 400Z" fill="url(#eclat)"/></g>`;
  const lueur = el("div", "moi-lueur");
  plan.append(s);
  cadre.append(lueur);

  // Sans souris, la lampe se promene seule.
  let t = 0, x = 0.2, y = 0.1, vx = 0.2, vy = 0.1, tenue = false;
  cadre.addEventListener("pointermove", (e) => {
    const r = cadre.getBoundingClientRect();
    vx = (e.clientX - r.left) / r.width;
    vy = (e.clientY - r.top) / r.height;
    tenue = true;
  });
  for (const fin of ["pointerleave", "pointercancel"] as const) cadre.addEventListener(fin, () => { tenue = false; });
  boucle(cadre, (dt) => {
    t += dt;
    if (!tenue) {
      vx = 0.48 + Math.cos(t * 0.55) * 0.42;
      vy = 0.4 + Math.sin(t * 0.83) * 0.32;
    }
    const k = 1 - Math.exp(-dt * 4.5);
    x += (vx - x) * k;
    y += (vy - y) * k;
    lueur.style.transform = `translate(${((x - 0.5) * 50).toFixed(2)}%, ${((y - 0.5) * 50).toFixed(2)}%)`;
    plan.style.setProperty("--px", `${((0.5 - x) * 12).toFixed(2)}px`);
    plan.style.setProperty("--py", `${((0.5 - y) * 12).toFixed(2)}px`);
  });
  return cadre;
}

/* ------------------------------------------------- le bureau */

/** Les groupes du dessin, dans l'ordre des lignes de MATERIEL. */
const PIECES = ["cpu", "gpu", "ram", "ecrans", "serveur"];

const ventilo = (cx: number, cy: number, r: number): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" class="b-creux"/><g class="ventilo" style="transform-origin:${cx}px ${cy}px">${
    [0, 72, 144, 216, 288].map((a) =>
      `<path transform="rotate(${a} ${cx} ${cy})" class="b-pale" d="M${cx} ${cy}q${r * 0.5} ${-r * 0.2} ${r * 0.25} ${-r * 0.86}q${-r * 0.5} ${r * 0.1} ${-r * 0.25} ${r * 0.86}"/>`).join("")
  }</g><circle cx="${cx}" cy="${cy}" r="${r * 0.2}" class="b-metal"/>`;

const ecran = (x: number, dedans: string): string =>
  `<path class="b-metal" d="M${x + 96} 244h28v54h34v8h-96v-8h34z"/><rect x="${x}" y="112" width="220" height="134" rx="5" class="b-noir"/><rect x="${x + 6}" y="118" width="208" height="118" class="b-ecran"/>${dedans}`;

/** Deux ecrans, la tour ouverte, et le vieux portable qui sert tout. */
function bureau(l: Langue): HTMLElement {
  const code = [[0, 70], [1, 104], [2, 62], [2, 88], [1, 40], [1, 120], [2, 74], [0, 30]]
    .map(([r, w], i) => `<rect class="b-code" style="--i:${i}" x="${52 + r * 16}" y="${130 + i * 12.5}" width="${w}" height="5" rx="2.5"/>`).join("");
  const barres = [34, 52, 40, 66, 58, 80, 48, 72, 62, 88, 54, 76]
    .map((h, i) => `<rect class="b-barre" style="--i:${i}" x="${294 + i * 15}" y="${226 - h}" width="9" height="${h}"/>`).join("");
  const s = document.createElementNS(SVG, "svg");
  s.setAttribute("viewBox", "20 62 766 256");
  s.setAttribute("class", "bureau");
  s.setAttribute("role", "img");
  s.setAttribute("aria-label", dire(l,
    "Dessin de mon bureau : deux écrans, une tour ouverte et un vieux portable",
    "Drawing of my desk: two screens, an open tower and an old laptop"));
  s.innerHTML = `
    <path class="b-table" d="M20 306h766v10H20z"/>
    <g data-p="ecrans">${ecran(36, code)}${ecran(272, barres)}</g>
    <g><rect x="520" y="76" width="132" height="230" rx="7" class="b-noir"/><rect x="527" y="83" width="118" height="216" rx="3" class="b-verre"/>
      <rect x="540" y="92" width="76" height="112" class="b-carte"/><path class="b-piste" d="M548 100h16v16M548 192h34v-18M612 168h-18v14"/>
      ${ventilo(632, 112, 12)}${ventilo(632, 150, 12)}${ventilo(632, 188, 12)}<rect x="531" y="262" width="110" height="33" class="b-metal"/></g>
    <g data-p="cpu"><rect x="552" y="122" width="26" height="26" rx="2" class="b-metal"/>${ventilo(565, 135, 18)}</g>
    <g data-p="ram"><rect x="594" y="104" width="6" height="54" class="b-accent"/><rect x="604" y="104" width="6" height="54" class="b-accent"/></g>
    <g data-p="gpu"><rect x="534" y="212" width="104" height="30" rx="3" class="b-metal"/>${ventilo(556, 227, 12)}${ventilo(586, 227, 12)}${ventilo(616, 227, 12)}<rect x="534" y="244" width="104" height="3" class="b-accent"/></g>
    <g data-p="serveur"><path class="b-noir" d="M678 224h86a4 4 0 0 1 4 4v58h-94v-58a4 4 0 0 1 4-4z"/><rect x="680" y="230" width="82" height="50" class="b-ecran"/><text x="686" y="244" class="b-texte">$ uptime</text><text x="686" y="257" class="b-texte">up</text><rect class="b-curseur" x="686" y="264" width="6" height="9"/><path class="b-metal" d="M666 288h110l6 14a4 4 0 0 1-4 4h-114a4 4 0 0 1-4-4z"/><circle class="b-led" cx="768" cy="298" r="2.8"/></g>`;

  const dl = el("dl", "lignes moi-pieces");
  MATERIEL.forEach((m, i) => {
    const li = bloc("div", "", el("dt", undefined, m.nom[l]), el("dd", undefined, m.v[l]));
    const g = s.querySelector(`[data-p="${PIECES[i]}"]`);
    li.addEventListener("pointerenter", () => { s.classList.add("compare"); g?.classList.add("vise"); });
    li.addEventListener("pointerleave", () => { s.classList.remove("compare"); g?.classList.remove("vise"); });
    dl.append(li);
  });
  const cadre = reveler(el("div", "bureau-cadre"));
  cadre.append(s);
  return bloc("section", "section moi-bureau",
    el("h2", undefined, dire(l, "Sur mon bureau", "On my desk")),
    el("p", "sous-titre", dire(l, "Huit ans d'économies, pièce par pièce.", "Eight years of saving, part by part.")),
    cadre, dl);
}

/* --------------------------------------------------- la page */

export function pageMoi(l: Langue): HTMLElement {
  const texte = el("div", "moi-texte");
  for (const para of A_PROPOS[l].join("\n").split("\n\n")) {
    texte.append(el("p", undefined, para.replace(/\n/g, " ")));
  }
  const cv = lien(CV[l], dire(l, "Mon CV en PDF", "My CV as a PDF"), "btn");
  cv.target = "_blank";
  texte.append(bloc("div", "actions",
    lien("/contact", dire(l, "Me contacter", "Contact me"), "btn btn-plein"),
    lien("/parcours", dire(l, "Mon parcours", "My experience"), "btn"),
    cv));

  const pile = el("div", "moi-pile");
  for (const c of PILE) pile.append(bloc("div", "", el("h3", undefined, c.cat[l]), puces(c.items, "autocollants")));

  const gouts = el("dl", "lignes");
  GOUTS[l].forEach((g, rang) => {
    const i = g.indexOf("  ");
    gouts.append(reveler(bloc("div", "", el("dt", undefined, g.slice(0, i).trim()), el("dd", undefined, g.slice(i).trim())), rang));
  });

  const langues = el("ul", "moi-langues");
  LANGUES.forEach((x, i) => {
    const mot = el("strong", undefined, BONJOURS[i].mot);
    mot.lang = BONJOURS[i].l;
    langues.append(reveler(bloc("li", "", mot, el("span", undefined, `${x.nom[l]}, ${x.niveau[l]}`)), i));
  });

  return bloc("div", "moi",
    bloc("section", "moi-tete", portrait(l), bloc("div", "moi-intro", bonjour(l), texte)),
    tirages(l),
    bloc("section", "section",
      bloc("div", "moi-entete",
        el("h2", undefined, dire(l, "Avec quoi je travaille", "What I work with")), brancherChute(pile, l)),
      pile),
    bloc("section", "section",
      el("h2", undefined, dire(l, "Loin du code", "Away from the code")),
      etagere(l),
      bloc("div", "duo moi-gouts", gouts,
        bloc("figure", "moi-tusk",
          image("/img/tusk.gif", "Tusk, Steel Ball Run", 220, 220),
          el("figcaption", undefined, dire(l,
            "Tusk Act 4. Steel Ball Run est la meilleure partie, pas de débat.",
            "Tusk Act 4. Steel Ball Run is the best part, no debate."))))),
    bureau(l),
    bloc("section", "section", el("h2", undefined, dire(l, "Je parle", "I speak")), langues));
}
