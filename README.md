# codebyhaamza.github.io

Mon portfolio. Un site, plusieurs univers : l'accueil est une étagère, chaque
gros projet est un tome, et chaque tome a ses couleurs, ses lettres et un
morceau du projet qui marche vraiment dans la page.

| Adresse | |
|---|---|
| `/` | l'étagère, quatre projets en mouvement, le travail, les équipes, les chiffres |
| `/projets`, `/projets/:id` | dix univers et huit fiches |
| `/parcours`, `/parcours/:id` | une page par entreprise, à ses couleurs |
| `/equipes` | ce que j'ai fait dans les organisations, dépôt par dépôt |
| `/moi`, `/contact` | |
| `/recruteur` | l'essentiel en 30 secondes, et le CV en deux langues |

Le site est en français et en anglais. La **vue terminal** s'ouvre avec le
bouton `>_` ou la touche `~` ; `exit` en ressort.

## Ce qui tourne dans les pages

- **PersonaDLE** : une partie du mode classique, avec les règles du jeu.
- **Grimoire du Cœur** : la même réplique en anglais et en français, un trait à tirer.
- **ViscoCrowd** : un vrai calcul du projet (cent personnes, 54 Ko), rejoué sur un canvas.
- **Scubanion** : les quatre animaux et les seize objets de l'appli, à assembler.
- **Kagami** : la suite de signes de la boule de feu.
- **Five Nights at Fabron** : onze caméras, des créatures qui bougent quand on ne regarde pas.

Il y a aussi deux secrets. L'un est dans la pièce de l'accueil, l'autre se tape
au clavier comme dans un vieux jeu de combat.

## Où changer quoi

| Fichier | |
|---|---|
| `src/contenu/` | tous les textes, FR et EN : moi, projets, fiches, parcours, équipes, adresses |
| `src/univers/` | la pièce animée de chaque projet |
| `src/styles/univers.css` | les couleurs et les polices de chaque univers |
| `src/pages/` | les pages |
| `outils/chiffres.mjs` | les chiffres GitHub, relevés avant chaque build |
| `outils/routes.mjs` | un fichier HTML par adresse, avec son titre et son aperçu |
| `outils/verifier.mjs` | relit le résultat, et arrête le déploiement s'il manque quelque chose |
| `outils/apercus.py` | refait les images de partage, à lancer à la main |

Ajouter un projet : une entrée dans `src/contenu/fiches.ts`. Elle apparaît dans
la liste, dans le terminal et dans le plan du site.

## Choix

**Rien n'est chargé ailleurs.** Polices, images et vidéos sont dans le dépôt :
aucun traceur, aucun appel à un service tiers.

**Les chiffres sont figés à la construction** dans `data/github.json` : pas de
clé exposée, et la page s'affiche même si GitHub est en panne. Le site se
reconstruit tous les matins.

**Les animations se coupent** si le système demande moins de mouvement.

```sh
npm install
npm run dev
npm run build
```

Persona, JoJo, Naruto et les autres appartiennent à leurs auteurs. Les projets
présentés sont des créations de fan ou d'étudiant, sans but commercial.
