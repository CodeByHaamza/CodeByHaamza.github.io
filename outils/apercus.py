"""Fabrique public/apercus/*.jpg : l'image qui s'affiche quand on partage un lien,
et public/img/univ/*.webp : l'image de la carte des projets sans capture.

Chaque apercu est l'en-tete de la vraie page, cadre en 1200 x 630 ; chaque
carte, la piece de la page en train de tourner. A relancer a la main quand
l'un des deux change :

    npm run dev -- --port 5199
    python outils/apercus.py                  (pip install playwright pillow)
    python outils/apercus.py zipguard kagami  (seulement ceux-la)
"""

import io
import os
import sys
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

BASE = os.environ.get("BASE", "http://localhost:5199")
SEULS = set(sys.argv[1:])
PUBLIC = Path(__file__).resolve().parent.parent / "public"
SORTIE = PUBLIC / "apercus"
PROJETS = [
    "personadle", "case-39", "my-config", "grimoire", "maison", "scubanion", "viscocrowd", "kagami",
    "jojo-arena", "tecoutes-ca", "five-nights-at-fabron", "persona-grub-themes",
    "blockbeast", "eniv", "flowstation-erp", "socialflow", "e-library", "jeu-de-la-vie",
    "zipguard", "suivi-muscu", "bot-personadle",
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
  body[data-univers="jeu-de-la-vie"] .u-tete { justify-content: flex-end; }
  body[data-univers="jeu-de-la-vie"] .vie-bandeau { height: 330px; flex: none; }
  /* La date du jour vieillirait dans une image figee. */
  .eniv-date { visibility: hidden; }
  [data-univers="eniv"] .nom { left: 144px; }
  [data-univers="e-library"] .u-tete-inner { display: grid !important; align-content: center; }
  [data-univers="e-library"] .nom { left: 148px; bottom: 52px; }
  [data-univers="suivi-muscu"] .nom { padding: 8px 12px; margin-left: -12px; background: #fff; }
  [data-univers="bot-personadle"] .nom { left: 108px; }
  .n39-marche { display: none; }
  .n39-debout { opacity: 1 !important; }
  .zip-caisse i { opacity: 1 !important; }
  .zip-caisse { transform: scale(1.04, 1.1) !important; border-radius: 40px; }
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
  .montre { width: 196px; }
  .presse-fiche strong { font-size: 25px; white-space: nowrap; }
  .presse-fiche > div { padding: 10px 0; }
  .presse-fiche > div:nth-child(4), .presse .actions, .presse-mail, .presse-sous, .presse-projets { display: none; }
  .presse-corps { grid-template-columns: 7fr 4fr; gap: 50px; }
  .presse-preuves > div { padding: 20px 0; }
"""
# Une carte montre la piece seule, plein cadre.
CARTE = """
  .entete, .pied, .saut, .u-suivant, .u-tete, .u-corps > :not(.signature), .signature > :is(h2, .sous-titre) { display: none !important; }
  html, body { overflow: hidden !important; }
  .u-corps { max-width: none; padding: 0 !important; }
  .signature { display: grid; align-content: center; height: 720px; padding: 34px 44px; }
"""
ENTETE = """
  .entete, .pied, .saut, .u-suivant, .u-corps, .u-tete-inner { display: none !important; }
  html, body { overflow: hidden !important; }
  .u-tete { height: 720px; }
"""


def pomper(page) -> None:
    page.locator(".pistolet").nth(1).click()
    b = page.locator(".pompe-servir").bounding_box()
    page.mouse.move(b["x"] + 60, b["y"] + 20)
    page.mouse.down()
    page.wait_for_timeout(2600)


def discuter(page) -> None:
    for m in ("Regarde, sans recharger.", "Et la modération ?"):
        page.fill(".flux-champ", m)
        page.keyboard.press("Enter")
        page.wait_for_timeout(2700)


CARTES = {
    "blockbeast": ("blockbeast", ENTETE + ".u-tete { border: 0; background: radial-gradient(75% 90% at 50% 42%, #45297c, #0f0820) !important; } .bb-main { inset: 0; width: auto; height: auto; } .bb-main .bb-carte { --l: 300px; top: 130px; }", None),
    "flowstation-erp": ("flowstation", CARTE + ".station-journal, .station-quai { display: none; } .station-sol { grid-template-columns: 420px 1fr; gap: 50px; } .cuve-corps { min-height: 470px; } .pompe { align-self: center; gap: 22px; padding: 26px; }", pomper),
    "socialflow": ("socialflow", CARTE + ".flux-chat { height: 630px; }", discuter),
    "e-library": ("e-library", CARTE + ".signature { padding: 0; align-content: start; } .biblio-barre { display: none; } .biblio-bas { min-height: 460px; }",
                  lambda page: page.locator(".biblio-dos").nth(2).click()),
    "jeu-de-la-vie": ("jeu-de-la-vie", CARTE + ".signature { padding: 0; } .vie-motifs, .vie-barre { display: none; } .vie-ecran { border: 0; } .vie-toile { width: 1504px; max-width: none; margin-left: -112px; }",
                      lambda page: page.wait_for_timeout(9500)),
    "zipguard": ("zipguard", ENTETE + ".zip-caisse { left: 0; right: 0; margin: auto; width: 520px; height: 500px; animation: none; transform: scale(1.04, 1.08); border-radius: 44px; } .zip-caisse i { animation: none; opacity: 1; font-size: 96px; } .zip-caisse b { animation: none; opacity: 0; }", None),
    "suivi-muscu": ("suivi-muscu", ENTETE + ".u-tete { border: 0; } .muscu-toji { right: 330px; } .muscu-lignes { transform: translateX(-14%); } .muscu-gogo { font-size: 150px; right: 40px; }", None),
    "bot-personadle": ("bot-personadle", ENTETE + ".u-tete { border: 0; } .velvet-main { left: 0; right: 0; bottom: 9%; margin: auto; max-width: none; width: 800px; } .velvet-main .arcane { width: 268px; }", None),
}


def cartes(nav) -> None:
    page = nav.new_page(viewport={"width": 1280, "height": 720}, locale="fr-FR")
    for nom, (fichier, style, agir) in CARTES.items():
        if SEULS and nom not in SEULS:
            continue
        page.goto(f"{BASE}/projets/{nom}")
        page.add_style_tag(content=style)
        page.evaluate("document.fonts.ready")
        page.wait_for_timeout(2600)
        if agir:
            agir(page)
        sortie = PUBLIC / "img" / "univ" / f"{fichier}.webp"
        Image.open(io.BytesIO(page.screenshot())).convert("RGB").save(sortie, quality=82, method=6)
        page.mouse.up()
        print("carte", nom, sortie.stat().st_size // 1024, "Ko")


def main() -> None:
    SORTIE.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        nav = p.chromium.launch()
        cartes(nav)
        page = nav.new_page(viewport={"width": 1200, "height": 630}, locale="fr-FR")

        def garder(nom: str) -> None:
            page.evaluate("document.fonts.ready")
            page.wait_for_timeout(700)
            brut = page.screenshot()
            Image.open(io.BytesIO(brut)).convert("RGB").save(
                SORTIE / f"{nom}.jpg", quality=86, optimize=True, progressive=True)
            print(nom, (SORTIE / f"{nom}.jpg").stat().st_size // 1024, "Ko")

        if not SEULS or "accueil" in SEULS:
            page.goto(BASE + "/")
            page.add_style_tag(content=ACCUEIL)
            garder("accueil")
        for nom in PROJETS:
            if SEULS and nom not in SEULS:
                continue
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
        if not SEULS or "recruteur" in SEULS:
            page.goto(BASE + "/recruteur")
            page.add_style_tag(content=RECRUTEUR)
            garder("recruteur")
        nav.close()


main()
