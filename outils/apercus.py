"""Fabrique public/apercus/*.jpg : l'image qui s'affiche quand on partage un lien.

Chaque apercu est l'en-tete de la vraie page, cadre en 1200 x 630. A
relancer a la main quand un en-tete change :

    npm run dev -- --port 5199
    python outils/apercus.py            (pip install playwright pillow)
"""

import io
import sys
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:5199"
SORTIE = Path(__file__).resolve().parent.parent / "public" / "apercus"
PROJETS = [
    "personadle", "grimoire", "maison", "scubanion", "viscocrowd", "kagami",
    "jojo-arena", "tecoutes-ca", "five-nights-at-fabron", "persona-grub-themes",
]

COMMUN = """
  .entete, .pied, .saut { display: none !important; }
  *, *::before, *::after { animation: none !important; transition: none !important; }
  html, body { overflow: hidden !important; }
"""
PROJET = COMMUN + """
  .u-corps, .u-suivant, .u-tete .actions, .u-tete .u-meta, .u-tete .u-resume { display: none !important; }
  .u-tete { height: 630px; padding: 0 !important; }
  .u-tete-inner { height: 100%; display: flex; flex-direction: column; justify-content: center; padding-block: 30px 70px !important; }
  .u-tete::after { z-index: 0; }
  .nom { position: absolute; left: 48px; bottom: 34px; z-index: 5; font: 700 26px/1 var(--titre-font); }
"""
ACCUEIL = COMMUN + """
  .hero { padding-top: 26px; }
  .piece, .hero .actions { display: none; }
  .hero-phrase { margin: 0; font-size: 27px; max-width: none; }
  .etagere { height: 300px; border: 0; }
  .tome-nom { font-size: calc(var(--t-taille) * .82); }
  .accueil > :not(.hero):not(.rayon) { display: none; }
"""
RECRUTEUR = COMMUN + """
  .presse { padding-top: 34px; }
  .presse-titre { font-size: 158px; }
  .presse-face { width: 190px; }
  .presse-fiche strong { font-size: 25px; white-space: nowrap; }
  .presse-fiche > div { padding: 10px 0; }
  .presse-fiche > div:nth-child(4), .presse .actions, .presse-mail, .presse-sous, .presse-projets { display: none; }
  .presse-corps { grid-template-columns: 7fr 4fr; gap: 50px; }
  .presse-preuves > div { padding: 20px 0; }
"""


def main() -> None:
    SORTIE.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        nav = p.chromium.launch()
        page = nav.new_page(viewport={"width": 1200, "height": 630}, locale="fr-FR")

        def garder(nom: str) -> None:
            page.evaluate("document.fonts.ready")
            page.wait_for_timeout(700)
            brut = page.screenshot()
            Image.open(io.BytesIO(brut)).convert("RGB").save(
                SORTIE / f"{nom}.jpg", quality=86, optimize=True, progressive=True)
            print(nom, (SORTIE / f"{nom}.jpg").stat().st_size // 1024, "Ko")

        page.goto(BASE + "/")
        page.add_style_tag(content=ACCUEIL)
        garder("accueil")
        for nom in PROJETS:
            page.goto(f"{BASE}/projets/{nom}")
            page.add_style_tag(content=PROJET)
            page.evaluate("""() => {
              const n = document.createElement("div");
              n.className = "nom"; n.textContent = "Hamza Karrouchi";
              document.querySelector(".u-tete").append(n);
            }""")
            garder(nom)
        # Sans animation, le titre reste a 30 au lieu de decompter.
        page.emulate_media(reduced_motion="reduce")
        page.goto(BASE + "/recruteur")
        page.add_style_tag(content=RECRUTEUR)
        garder("recruteur")
        nav.close()


main()
