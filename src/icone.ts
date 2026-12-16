// L'icone de l'onglet : un H fait de trois livres, deux debout et un couche
// entre les deux. Dans un univers, elle en prend les couleurs.

const LIEN = document.querySelector<HTMLLinkElement>('link[rel="icon"][type="image/svg+xml"]');
const ORIGINE = LIEN?.getAttribute("href") ?? "/favicon.svg";

/** Le meme dessin que public/favicon.svg. */
const dessin = (fond: string, gauche: string, milieu: string, droite: string): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="${fond}"/>`
  + `<path d="M5 5h8v22H5z" fill="${gauche}"/><path d="M13 13h6v6h-6z" fill="${milieu}"/>`
  + `<path d="M19 5h8v22h-8z" fill="${droite}"/>`
  + `<path d="M5 8.5h8V10H5zM5 22h8v1.5H5zM19 8.5h8V10h-8zM19 22h8v1.5h-8z" fill="${fond}" opacity=".5"/></svg>`;

export function teindreIcone(univers: string): void {
  if (!LIEN) return;
  if (univers === "base") {
    LIEN.href = ORIGINE;
    return;
  }
  const s = getComputedStyle(document.body);
  const v = (n: string) => s.getPropertyValue(n).trim();
  LIEN.href = `data:image/svg+xml,${encodeURIComponent(
    dessin(v("--fond"), v("--accent"), v("--accent-clair"), v("--texte")))}`;
}
