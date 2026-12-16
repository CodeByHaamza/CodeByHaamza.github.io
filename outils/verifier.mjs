// Relit dist/ apres le build et arrete tout si quelque chose cloche.
//
// Le workflow deploie tous les matins sans personne devant l'ecran : ce
// fichier est le seul relecteur. Il verifie les adresses, les titres, les
// images citees, les logos, et qu'aucun numero de telephone ni adresse de reseau
// local ne part en ligne.

import { access, readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { logoDe } from "../src/contenu/logos.ts";
import { PROJETS } from "../src/contenu/projets.ts";
import { REDIRECTIONS, ROUTES } from "../src/contenu/routes.ts";

const DIST = "dist";
const fautes = [];
const existe = (f) => access(f).then(() => true, () => false);
const lire = (f) => readFile(join(DIST, f), "utf8");

// 1. Chaque adresse a son fichier, son titre a elle, et son apercu.
const titres = new Map();
for (const r of ROUTES) {
  const f = r.chemin === "/" ? "index.html" : `${r.chemin}/index.html`;
  if (!(await existe(join(DIST, f)))) { fautes.push(`page absente : ${f}`); continue; }
  const html = await lire(f);
  const titre = html.match(/<title>(.*?)<\/title>/)?.[1];
  if (!titre) fautes.push(`sans titre : ${f}`);
  if (titres.has(titre)) fautes.push(`meme titre : ${f} et ${titres.get(titre)}`);
  titres.set(titre, f);
  if (!/id="app"/.test(html)) fautes.push(`point de montage absent : ${f}`);
  if (!/assets\/index-[\w-]+\.js/.test(html)) fautes.push(`script absent : ${f}`);
  const apercu = html.match(/og:image" content="https:\/\/[^/]+([^"]+)"/)?.[1];
  if (!apercu || !(await existe(join(DIST, apercu)))) fautes.push(`apercu absent : ${f}`);
}
for (const de of Object.keys(REDIRECTIONS)) {
  if (!(await existe(join(DIST, de, "index.html")))) fautes.push(`ancienne adresse perdue : ${de}`);
}
for (const f of ["404.html", "sitemap.xml", "favicon.svg", "favicon.ico", "apple-touch-icon.png"]) {
  if (!(await existe(join(DIST, f)))) fautes.push(`fichier absent : ${f}`);
}

// 2. Les images et videos citees en toutes lettres existent vraiment.
const assets = (await readdir(join(DIST, "assets"))).filter((f) => /\.(js|css)$/.test(f));
const textes = await Promise.all(assets.map((f) => lire(`assets/${f}`)));
const cites = new Set(textes.join("\n").match(/\/(?:img|fonts|cv)\/[\w./-]+\.\w{3,5}/g) ?? []);
for (const c of cites) {
  if (!(await existe(join(DIST, c)))) fautes.push(`cite mais absent : ${c}`);
}

// 3. Chaque techno d'un projet a son logo, et chaque carte son image.
for (const p of PROJETS) {
  if (!(await existe(join(DIST, p.couverture)))) fautes.push(`couverture absente : ${p.id}`);
  for (const t of p.pile) {
    const logo = logoDe(t);
    if (!logo || !(await existe(join(DIST, "img/logos", logo)))) fautes.push(`logo absent : ${t} (${p.id})`);
  }
}

// 4. Rien de prive dans ce qui part en ligne.
const PRIVE = [
  ["numero de telephone", /(?:\+33\s?|\b0)[67](?:[ .-]?\d{2}){4}\b/],
  ["adresse de reseau local", /\b(?:192\.168|10\.\d{1,3}|172\.(?:1[6-9]|2\d|3[01]))\.\d{1,3}\.\d{1,3}\b/],
];
for (const [i, t] of textes.entries()) {
  for (const [nom, motif] of PRIVE) {
    const m = t.match(motif);
    if (m) fautes.push(`${nom} dans ${assets[i]} : ${m[0].slice(0, 4)}...`);
  }
}

if (fautes.length) {
  console.error(`verifier : ${fautes.length} probleme(s)\n  ${fautes.join("\n  ")}`);
  process.exit(1);
}
console.log(`verifier : ${ROUTES.length} pages, ${cites.size} fichiers cites, rien a signaler`);
