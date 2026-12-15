// Ecrit un fichier HTML a chaque adresse du site, apres le build.
//
// GitHub Pages n'a pas de reecriture d'URL. Sans ces fichiers, /projets
// tombe sur 404.html : la page s'affiche quand meme, mais le serveur repond
// 404. Un moteur de recherche n'indexe pas une 404, et Discord ou LinkedIn
// ignorent la page quand on partage le lien.
//
// Chaque fichier recoit aussi son titre, sa description et son image : sans
// ca, tous les liens partages auraient le meme apercu.
//
// Node 24 lit le TypeScript directement : la liste des routes est la meme
// que celle du routeur, il n'y a rien a recopier.

import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { REDIRECTIONS, ROUTES } from "../src/contenu/routes.ts";

const DIST = "dist";
const SITE = "https://codebyhaamza.github.io";
const modele = await readFile(join(DIST, "index.html"), "utf8");

const proteger = (s) => s
  .replaceAll("&", "&amp;").replaceAll('"', "&quot;")
  .replaceAll("<", "&lt;").replaceAll(">", "&gt;");

/** Remplace un morceau qui doit exister : sinon, on casse le build. */
function poser(html, motif, valeur) {
  if (!motif.test(html)) throw new Error(`routes : ${motif} absent de index.html`);
  return html.replace(motif, () => valeur);
}

async function ecrire(chemin, html) {
  const cible = join(DIST, chemin);
  await mkdir(dirname(cible), { recursive: true });
  await writeFile(cible, html);
}

const meta = (nom, contenu) => `<meta property="${nom}" content="${contenu}">`;

for (const r of ROUTES) {
  const titre = proteger(r.chemin === "/" ? r.titre.fr : `${r.titre.fr} · Hamza Karrouchi`);
  const texte = proteger(r.description.fr);
  const image = `/apercus/${r.apercu}.jpg`;
  await access(join(DIST, image)); // une image absente arrete le build
  const url = SITE + (r.chemin === "/" ? "/" : `${r.chemin}/`);

  let html = modele;
  html = poser(html, /<title>.*?<\/title>/, `<title>${titre}</title>`);
  html = poser(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${texte}">`);
  html = poser(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}">`);
  html = poser(html, /<meta property="og:title"[^>]*>/, meta("og:title", titre));
  html = poser(html, /<meta property="og:description"[^>]*>/, meta("og:description", texte));
  html = poser(html, /<meta property="og:url"[^>]*>/, meta("og:url", url));
  html = poser(html, /<meta property="og:image"[^>]*>/, meta("og:image", SITE + image));
  await ecrire(r.chemin === "/" ? "index.html" : `${r.chemin}/index.html`, html);
}

// Les anciennes adresses repondent encore, et renvoient vers la nouvelle.
for (const [de, vers] of Object.entries(REDIRECTIONS)) {
  await ecrire(`${de}/index.html`, poser(modele, /<link rel="canonical"[^>]*>/,
    `<link rel="canonical" href="${SITE}${vers}/">`));
}

// Pour tout le reste : l'application demarre et affiche sa page 404.
await ecrire("404.html", poser(modele, /<link rel="canonical"[^>]*>/,
  '<meta name="robots" content="noindex">'));

await ecrire("sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n'
  + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  + ROUTES.map((r) => `  <url><loc>${SITE}${r.chemin === "/" ? "/" : `${r.chemin}/`}</loc></url>`).join("\n")
  + "\n</urlset>\n");

console.log(`routes : ${ROUTES.length} pages ecrites, ${Object.keys(REDIRECTIONS).length} ancienne adresse gardee`);
