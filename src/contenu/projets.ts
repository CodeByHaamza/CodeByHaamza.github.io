// Les douze tomes, dans l'ordre de l'etagere, puis les autres projets
// (fiches.ts). Un projet ajoute ici apparait sur l'accueil, dans la liste,
// dans le terminal et dans les routes.

import type { Projet } from "./donnees.ts";
import { FICHES } from "./fiches.ts";

export const TOMES: Projet[] = [
  {
    id: "personadle",
    nom: "PersonaDLE",
    annee: "2025 →",
    contexte: "perso",
    domaine: "web",
    pile: ["JavaScript", "PHP 8.2", "MariaDB", "Docker", "Apache"],
    accroche: {
      fr: "Un personnage à deviner, tous les jours",
      en: "One character to guess, every day",
    },
    resume: {
      fr: "Le jeu de devinette quotidien de l'univers Persona : six modes, des comptes, un classement, six langues.",
      en: "The daily guessing game of the Persona universe: six modes, accounts, a leaderboard, six languages.",
    },
    role: {
      fr: "Je l'ai conçu, je le développe et je l'héberge. L2GENDAIRE a posé la première base de personnages, la maquette et les portraits ; Picsou06 a contribué au code.",
      en: "I designed it, I build it and I run it. L2GENDAIRE made the first character database, the layout and the portraits; Picsou06 contributed code.",
    },
    equipe: ["L2GENDAIRE", "Picsou06"],
    faits: [
      { v: "6", n: { fr: "modes, chacun avec sa version Expert", en: "modes, each with an Expert twin" } },
      { v: "69", n: { fr: "badges à débloquer", en: "badges to unlock" } },
      { v: "6", n: { fr: "langues", en: "languages" } },
      { v: "2 065", n: { fr: "tests, dont 346 qui jouent au jeu comme un vrai joueur", en: "tests, 346 of which play the game like a real player" } },
    ],
    etude: {
      probleme: {
        fr: "Les jeux quotidiens marchent parce qu'ils sont courts et qu'on les partage. Mais la plupart des clones amateurs meurent au bout d'un mois : le contenu s'épuise et plus personne ne tient le serveur.",
        en: "Daily games work because they are short and shareable. Most fan-made clones die within a month: the content runs out, and nobody keeps the server alive.",
      },
      approche: {
        fr: "Six modes au lieu d'un seul, pour que la même base de personnages serve six fois : classique, emoji, silhouette, All-Out Attack, personas et musique. Le front est en JavaScript sans framework, l'API en PHP, les données dans MariaDB, et tout se relance avec une commande Docker.",
        en: "Six modes instead of one, so the same character set pays for itself six times: classic, emoji, silhouette, All-Out Attack, personas and music. Framework-free JavaScript up front, a PHP API, MariaDB behind, and one Docker command to bring it all back.",
      },
      difficile: {
        fr: "Le mode musique. Il faut rendre un morceau reconnaissable en quelques secondes sans livrer la réponse dans le nom du fichier, et servir l'audio assez vite pour que le jeu reste nerveux.",
        en: "The music mode. A track has to be recognisable within seconds without leaking the answer in the file name, and the audio has to load fast enough to keep the game snappy.",
      },
      preuve: {
        fr: "En ligne sur personadle.net, avec des comptes joueurs, un classement, un serveur Discord et un bot que j'ai écrit pour l'accompagner.",
        en: "Live at personadle.net, with player accounts, a leaderboard, a Discord server and a bot I wrote to go with it.",
      },
    },
    couverture: "/img/personadle/all-out.webp",
    code: "https://github.com/CodeByHaamza/personadle",
    demo: "https://personadle.net",
    liens: [
      { nom: { fr: "Le Discord du jeu", en: "The game's Discord" }, url: "https://discord.gg/wpMdGGDp3y" },
    ],
  },
  {
    id: "case-39",
    nom: "Case 39",
    annee: "2026",
    contexte: "perso",
    domaine: "jeu",
    pile: ["TypeScript", "Next.js 16", "React 19", "Python", "Docker", "Playwright", "Vitest", "GitHub Actions"],
    accroche: {
      fr: "Trois affaires, du fil rouge, et la pluie",
      en: "Three cases, red thread, and the rain",
    },
    resume: {
      fr: "Un jeu d'enquête en film noir, en 1934. On fouille, on laisse parler, on relie ce qui ne colle pas, et on n'accuse qu'une fois.",
      en: "A film noir investigation game, set in 1934. Search, let people talk, tie what does not fit, and accuse only once.",
    },
    faits: [
      { v: "3", n: { fr: "affaires, qui s'enchaînent selon la fin de la précédente", en: "cases, each one opening on how you closed the last" } },
      { v: "6", n: { fr: "langues, jusqu'aux lettres et aux reçus à examiner", en: "languages, down to the letters and receipts you examine" } },
      { v: "2 000+", n: { fr: "tests, dont 170 qui jouent dans un vrai navigateur", en: "tests, 170 of which play in a real browser" } },
      { v: "0", n: { fr: "base de données : une partie est la liste signée de tes gestes", en: "databases: a game is the signed list of your moves" } },
    ],
    etude: {
      probleme: {
        fr: "Dans beaucoup de jeux d'enquête, on clique sur tout jusqu'à ce que l'histoire avance. Je voulais l'inverse : un jeu où c'est toi qui trouves le mensonge, et où tu peux te tromper jusqu'au bout.",
        en: "In many detective games you click on everything until the story moves on. I wanted the opposite: a game where you find the lie yourself, and where you can be wrong to the very end.",
      },
      approche: {
        fr: "Une contradiction, c'est deux cartes et une raison. Elles se présentent par trois, et le jeu ne dit pas laquelle est fausse. Autour, on marche dans les lieux à la souris, on interroge, on relève des empreintes. Les décors, les visages, les bruits et le jazz sont dessinés ou joués par du code.",
        en: "A contradiction is two cards and a reason. You hand them in by three, and the game will not say which one is wrong. Around that, you walk through the places with the mouse, question people and lift fingerprints. The scenery, the faces, the noises and the jazz are all drawn or played by code.",
      },
      difficile: {
        fr: "Être juste. Refuser un fil qui se défend, c'est perdre le joueur. Alors un vérificateur essaie toutes les paires, un graphe Neo4j cherche les contradictions de son côté, et des milliers de joueurs imaginaires jouent avant chaque changement de règle. L'autre moitié du travail : que F12 ne montre jamais une carte pas encore trouvée.",
        en: "Being fair. Refuse a thread that holds, and you lose the player. So a checker tries every pair, a Neo4j graph hunts for contradictions on its own, and thousands of imaginary players go through the game before any rule changes. The other half of the job: F12 must never show a card you have not found yet.",
      },
      preuve: {
        fr: "Les trois affaires sont finies, en six langues. Le jeu n'est pas hébergé : le code est public, et il se lance chez toi avec une commande, ou dans un Codespace.",
        en: "All three cases are finished, in six languages. The game is not hosted: the code is public, and it runs at home with one command, or in a Codespace.",
      },
    },
    couverture: "/img/case-39/couverture.webp",
    code: "https://github.com/CodeByHaamza/case-39",
    liens: [
      { nom: { fr: "Jouer dans un Codespace", en: "Play in a Codespace" }, url: "https://codespaces.new/CodeByHaamza/case-39" },
    ],
  },
  {
    id: "my-config",
    nom: "My Config",
    annee: "2026",
    contexte: "perso",
    domaine: "web",
    pile: ["React 19", "Three.js", "JavaScript", "Blender", "Tailwind CSS", "Vite", "Vitest", "Playwright", "Docker", "GitHub Actions"],
    accroche: {
      fr: "Mon PC, démontable dans le navigateur",
      en: "My PC, taken apart in the browser",
    },
    resume: {
      fr: "Mon vrai PC en 3D : chaque pièce s'ouvre et s'explique. Autour, mes périphériques, douze jeux dans leur univers et les outils que j'utilise tous les jours.",
      en: "My actual PC in 3D: every part opens up and explains itself. Around it, my peripherals, twelve games in their own worlds and the tools I use every day.",
    },
    faits: [
      { v: "41", n: { fr: "pages en français et en anglais, dont 35 avec une démo", en: "pages in English and French, 35 of them with a demo" } },
      { v: "15", n: { fr: "modèles 3D, construits par script dans Blender", en: "3D models, built by script in Blender" } },
      { v: "12", n: { fr: "mini-jeux inventés pour les pages de jeux", en: "mini-games invented for the game pages" } },
      { v: "272", n: { fr: "tests, dont 169 dans un vrai navigateur", en: "tests, 169 of them in a real browser" } },
    ],
    etude: {
      probleme: {
        fr: "J'ai monté ce PC pièce par pièce, et une liste de références ne raconte rien à quelqu'un qui n'y connaît rien. Je voulais qu'on comprenne à quoi sert chaque morceau en jouant avec.",
        en: "I built this PC part by part, and a list of references says nothing to someone who does not know hardware. I wanted people to understand what each piece does by playing with it.",
      },
      approche: {
        fr: "Une seule scène 3D pour tout le site, et une couleur par page. En défilant, la pièce s'ouvre, montre ce qu'elle a dans le ventre, puis se referme. Ensuite viennent les démos : une course de chargement, un clavier qui répond au tien, un testeur de manette, un terminal qui visite le site.",
        en: "A single 3D scene for the whole site, and one colour per page. As you scroll, the part opens, shows its insides, then closes again. Then come the demos: a loading race, a keyboard that answers yours, a controller tester, a terminal that browses the site.",
      },
      difficile: {
        fr: "Les modèles. Ceux qu'on trouve en ligne étaient faux, trop lourds ou sous licence floue. Je les ai donc tous refaits avec des scripts Python, à partir des vraies dimensions. Le plus lourd, un clavier de 98 touches, pèse 282 Ko.",
        en: "The models. The ones available online were wrong, too heavy or had unclear licences. So I rebuilt all of them with Python scripts, from the real dimensions. The heaviest, a 98-key keyboard, weighs 282 KB.",
      },
      preuve: {
        fr: "En ligne et public. Chaque page est testée sur grand écran et sur téléphone avant de partir, et le site se met en ligne tout seul quand tout est vert.",
        en: "Live and public. Every page is tested on a large screen and on a phone before it ships, and the site deploys itself once everything is green.",
      },
    },
    couverture: "/img/my-config/couverture.webp",
    code: "https://github.com/CodeByHaamza/My-Config",
    demo: "https://codebyhaamza.github.io/My-Config/",
    demoEn: "https://codebyhaamza.github.io/My-Config/en/",
  },
  {
    id: "grimoire",
    nom: "Grimoire du Cœur",
    annee: "2026",
    contexte: "equipe",
    domaine: "traduction",
    pile: ["Python", "ROM hacking", "PSP", "3DS", "Rust", "Node.js"],
    accroche: {
      fr: "Des jeux qui n'ont jamais parlé français",
      en: "Games that never spoke French",
    },
    resume: {
      fr: "Traduire en français des jeux Persona qui ne l'ont jamais été, avec la communauté qui va avec.",
      en: "Translating Persona games that never came out in French, with the community around it.",
    },
    role: {
      fr: "Persona 2 est créé et mené par chenetulipe, qui a ouvert le jeu et écrit les outils et le patcheur. J'ai porté la traduction de l'histoire à 100 %, unifié les termes et construit la plateforme de relecture ; Garloulou a intégré les premières contributions. Sur Persona Q2, lancé par tyron2611, j'ai conçu l'extraction, les contrôles et la réinjection.",
      en: "Persona 2 was created and is led by chenetulipe, who opened the game up and wrote the tools and the patcher. I took the story translation to 100%, unified the terms and built the proofreading platform; Garloulou merged the early contributions. On Persona Q2, started by tyron2611, I designed the extraction, the checks and the reinsertion.",
    },
    equipe: ["chenetulipe", "tyron2611", "Garloulou", "acepliplp"],
    faits: [
      { v: "2 800+", n: { fr: "membres dans la communauté", en: "community members" } },
      { v: "100 %", n: { fr: "du texte de Persona 1 traduit", en: "of Persona 1's text translated" } },
      { v: "25", n: { fr: "lettres accentuées ajoutées à la police du jeu", en: "accented letters added to the game font" } },
      { v: "194", n: { fr: "de mes pull requests fusionnées sur Persona 1 et 2", en: "of my pull requests merged on Persona 1 and 2" } },
    ],
    etude: {
      probleme: {
        fr: "Persona 1, Persona 2 et Persona Q2 ne sont jamais sortis en français. Et ces jeux ne livrent pas leurs textes : les dialogues dorment dans l'exécutable et dans des archives maison, sans outil tout prêt pour les en sortir.",
        en: "Persona 1, Persona 2 and Persona Q2 never came out in French. And these games do not hand over their text: dialogue sits inside the executable and home-made archives, with no ready-made tool to get it out.",
      },
      approche: {
        fr: "Sortir le texte, le traduire, le remettre, puis vérifier que le jeu tourne encore. Chaque étape a son outil et ses contrôles automatiques. Les outils sont publics ; les données des jeux, jamais.",
        en: "Take the text out, translate it, put it back, then check the game still runs. Every step has its tool and its automatic checks. The tools are public; the game data never is.",
      },
      difficile: {
        fr: "Le français est plus long que l'anglais, et les boîtes de dialogue ne s'agrandissent pas. Chaque ligne est un choix entre la fidélité et la place. D'où la relecture en ligne : on tranche à plusieurs, ligne par ligne.",
        en: "French runs longer than English, and text boxes do not grow. Every line is a choice between faithfulness and room. Hence the online proofreading: several people decide together, line by line.",
      },
      preuve: {
        fr: "Des patchs publiés, que des gens installent. Le dépôt de Persona 2 compte 58 étoiles et presque cent copies de travail.",
        en: "Published patches that people install. The Persona 2 repository has 58 stars and nearly a hundred forks.",
      },
    },
    couverture: "/img/grimoire/p2-philemon.webp",
    code: "https://github.com/Grimoire-du-Coeur",
    demo: "https://personalegrimoireducoeur.fr",
    liens: [
      { nom: { fr: "Relire Persona 1 en ligne", en: "Proofread Persona 1 online" }, url: "https://grimoire-du-coeur.github.io/p1-relecture/" },
      { nom: { fr: "Le Discord de la communauté", en: "The community Discord" }, url: "https://discord.gg/personafr" },
    ],
  },
  {
    id: "maison",
    nom: "Maison",
    annee: "2026",
    contexte: "perso",
    domaine: "systeme",
    pile: ["Node.js", "Docker", "Ubuntu", "Discord", "Prometheus", "Grafana", "Vitest"],
    accroche: {
      fr: "Mon serveur me répond en personnage de manga",
      en: "My server answers as manga characters",
    },
    resume: {
      fr: "Un vieux portable devenu serveur, surveillé par 45 personnages qui me parlent sur Discord.",
      en: "An old laptop turned server, watched over by 45 characters who talk to me on Discord.",
    },
    faits: [
      { v: "45", n: { fr: "personnages, pour 3 bots seulement", en: "characters, for only 3 bots" } },
      { v: "49", n: { fr: "commandes", en: "commands" } },
      { v: "2 450+", n: { fr: "tests", en: "tests" } },
      { v: "0", n: { fr: "bibliothèque à l'exécution", en: "runtime libraries" } },
    ],
    etude: {
      probleme: {
        fr: "Un serveur à la maison, on finit par l'oublier. Jusqu'au jour où le disque est plein, où un service est tombé depuis une semaine, et où personne n'a rien dit.",
        en: "You end up forgetting a server at home. Until the disk is full, a service has been down for a week, and nobody said a word.",
      },
      approche: {
        fr: "Chaque sujet a son personnage, avec sa voix et son salon : Weather Report donne la météo, Kira propose le ménage et ne fait rien sans mon accord, Fugo s'énerve quand un déploiement casse. Le tout en Node.js pur.",
        en: "Every topic has its character, with its own voice and channel: Weather Report does the weather, Kira offers to clean up and does nothing without my say-so, Fugo loses it when a deployment breaks. All in plain Node.js.",
      },
      difficile: {
        fr: "Laisser un bot agir sur la machine sans lui en donner les clés. Les personnages ne font que déposer une demande. Un seul script agit, et il n'accepte que cinq demandes écrites d'avance. Tout le reste est refusé.",
        en: "Letting a bot act on the machine without handing it the keys. Characters can only drop a request. A single script acts, and it accepts five requests, written in advance. Everything else is refused.",
      },
      preuve: {
        fr: "Il tourne jour et nuit, se sauvegarde chaque soir en chiffré, et une alarme placée hors de la maison sonne s'il disparaît. Le dépôt est privé : c'est ma vraie maison dedans.",
        en: "It runs day and night, backs itself up encrypted every evening, and an alarm outside the house rings if it disappears. The repository is private: my actual home is in there.",
      },
    },
    couverture: "/img/maison/couverture.webp",
  },
  {
    id: "scubanion",
    nom: "Scubanion",
    annee: "2026",
    contexte: "universite",
    domaine: "mobile",
    pile: ["Nuxt 4", "Capacitor", "Laravel", "ESP32", "NFC", "MQTT", "Grafana"],
    accroche: {
      fr: "Il ne grandit que si toi tu sors",
      en: "It only grows if you go outside",
    },
    resume: {
      fr: "Un compagnon dans le téléphone qui grandit quand tu marches, et des bornes en ville pour lui gagner des habits.",
      en: "A companion in your phone that grows when you walk, and kiosks around town to win it new clothes.",
    },
    role: {
      fr: "Projet de 3e année à quatre. J'ai fait la borne sans contact (ESP32 et NFC), l'animation du compagnon, les amis, la carte, la supervision et l'intégration continue.",
      en: "A four-person third-year project. I built the contactless kiosk (ESP32 and NFC), the companion's animation, friends, the map, monitoring and continuous integration.",
    },
    equipe: ["Picsou06", "shalee-pnt", "Tiretinium"],
    faits: [
      { v: "4", n: { fr: "espèces, 8 couleurs et 16 accessoires", en: "species, 8 colours and 16 accessories" } },
      { v: "3", n: { fr: "mondes qui se parlent : l'appli, le serveur, la borne", en: "worlds talking to each other: app, server, kiosk" } },
      { v: "44", n: { fr: "de mes pull requests fusionnées, sur 92", en: "of my pull requests merged, out of 92" } },
    ],
    etude: {
      probleme: {
        fr: "Un Tamagotchi te garde devant l'écran. On voulait l'inverse : un compagnon qui donne envie de sortir, et une raison pour un musée ou un restaurant de t'accueillir.",
        en: "A Tamagotchi keeps you at the screen. We wanted the opposite: a companion that makes you want to go out, and a reason for a museum or a restaurant to welcome you.",
      },
      approche: {
        fr: "Tes pas font progresser le compagnon. Devant une borne, tu approches ton téléphone et elle débloque un objet propre au lieu : le chapeau du tableau, au musée. Croiser un ami dans la vraie vie rapporte aussi.",
        en: "Your steps make the companion grow. At a kiosk, you hold your phone close and it unlocks an item tied to the place: the hat from the painting, at the museum. Meeting a friend in real life counts too.",
      },
      difficile: {
        fr: "Que n'importe quel accessoire tombe juste sur n'importe quel animal. Chaque espèce dit où se trouvent sa tête, ses yeux et son cou ; chaque objet dit par où on l'attrape. Ajouter un chapeau ne demande plus une ligne de code.",
        en: "Making any accessory fit any animal. Each species states where its head, eyes and neck are; each item states where it is held. Adding a hat no longer takes a line of code.",
      },
      preuve: {
        fr: "Le compagnon que tu peux habiller plus haut utilise les vrais dessins et les vraies règles de l'appli.",
        en: "The companion you can dress up above uses the app's real drawings and real placement rules.",
      },
    },
    couverture: "/img/scubanion/borne-musee.webp",
    code: "https://github.com/Scubatana/scubanion",
  },
  {
    id: "viscocrowd",
    nom: "ViscoCrowd",
    annee: "2026",
    contexte: "universite",
    domaine: "science",
    pile: ["Python", "NumPy", "pytest", "Docker", "GitHub Actions"],
    accroche: {
      fr: "Cent personnes, une piscine, une seule porte",
      en: "A hundred people, one pool, one door",
    },
    resume: {
      fr: "La simulation d'une piscine qu'on évacue dans l'urgence, écrite de zéro, sans moteur physique.",
      en: "A simulation of a pool being evacuated in a hurry, written from scratch, with no physics engine.",
    },
    role: {
      fr: "Projet de 3e année à trois. J'en suis le principal contributeur : le modèle de déplacement, l'intégration continue et une grande partie des tests.",
      en: "A three-person third-year project. I am the main contributor: the movement model, continuous integration and much of the test suite.",
    },
    equipe: ["lennymgrd", "shalee-pnt"],
    faits: [
      { v: "1 280+", n: { fr: "tests, lois physiques comprises", en: "tests, physical laws included" } },
      { v: "3", n: { fr: "sols : l'eau, le carrelage mouillé, le sec", en: "surfaces: water, wet tiles, dry floor" } },
      { v: "87", n: { fr: "de mes pull requests fusionnées, sur 191", en: "of my pull requests merged, out of 191" } },
    ],
    etude: {
      probleme: {
        fr: "Une piscine couverte s'évacue. Les gens quittent l'eau un par un, traversent un carrelage qui glisse, puis se pressent tous devant une porte. L'eau étale-t-elle les arrivées, ou le sol mouillé empire-t-il la bousculade ?",
        en: "An indoor pool is evacuated. People leave the water one by one, cross slippery tiles, then all press against one door. Does the water spread arrivals out, or does the wet floor make the crush worse?",
      },
      approche: {
        fr: "Chaque personne est un disque qui avance. À chaque pas de temps, on calcule où chacun voudrait aller, puis on corrige jusqu'à ce que personne ne se chevauche. Aucun moteur physique : toutes les équations sont écrites par nous.",
        en: "Each person is a disc that moves. At every time step, we work out where everyone would like to go, then correct until nobody overlaps. No physics engine: we wrote every equation ourselves.",
      },
      difficile: {
        fr: "Ne pas se croire trop vite. La même graine doit redonner exactement les mêmes nombres, et chaque valeur vient d'un article cité ou est signalée comme une hypothèse. Un angle trop vif à la porte suffisait à bloquer la foule.",
        en: "Not believing ourselves too quickly. The same seed must give back exactly the same numbers, and every value comes from a cited paper or is flagged as an assumption. One corner too sharp at the door was enough to jam the crowd.",
      },
      preuve: {
        fr: "Ce que tu vois bouger plus haut est un vrai calcul du projet : cent personnes, la dernière dehors au bout de 53,7 secondes.",
        en: "What you see moving above is a real run of the project: a hundred people, the last one out after 53.7 seconds.",
      },
    },
    couverture: "/img/visco/couverture.webp",
    code: "https://github.com/ViscoCrowd/ViscoCrowd-simulation",
  },
  {
    id: "kagami",
    nom: "Kagami",
    annee: "2026",
    contexte: "perso",
    domaine: "web",
    pile: ["TypeScript", "MediaPipe", "ONNX Runtime Web", "Three.js", "PWA"],
    accroche: {
      fr: "Fais les signes, la technique part",
      en: "Form the signs, the jutsu fires",
    },
    resume: {
      fr: "Tu formes les signes de Naruto devant ta caméra, le navigateur les reconnaît, la technique part à l'écran.",
      en: "You form Naruto's hand signs at your camera, the browser recognises them, the jutsu fires.",
    },
    faits: [
      { v: "58", n: { fr: "techniques", en: "techniques" } },
      { v: "14", n: { fr: "signes reconnus", en: "signs recognised" } },
      { v: "440", n: { fr: "tests", en: "tests" } },
      { v: "0", n: { fr: "image envoyée à un serveur", en: "frames sent to a server" } },
    ],
    etude: {
      probleme: {
        fr: "Reconnaître une suite de signes de main en direct demande de la vision par ordinateur. La solution facile est d'envoyer les images à un serveur, donc de filmer les gens et d'expédier leur visage ailleurs.",
        en: "Recognising a live sequence of hand signs takes computer vision. The easy route is to send frames to a server, which means filming people and shipping their face elsewhere.",
      },
      approche: {
        fr: "Tout tourne dans le navigateur : un modèle suit les mains et la pose, un autre reconnaît le signe. Aucune image ne quitte l'appareil, et l'application marche hors ligne une fois installée.",
        en: "Everything runs in the browser: one model follows hands and pose, another recognises the sign. No frame leaves the device, and the app works offline once installed.",
      },
      difficile: {
        fr: "Le coût. Deux modèles sur chaque image d'une webcam, ça sature un processeur. Il a fallu prendre des versions légères, passer par la carte graphique quand elle existe, et accepter de sauter une image plutôt que de prendre du retard.",
        en: "The budget. Two models on every webcam frame saturates a processor. I had to pick light versions, use the graphics card when there is one, and accept dropping a frame rather than falling behind.",
      },
      preuve: {
        fr: "Une démo que tu peux essayer avec ta propre caméra, tout de suite.",
        en: "A demo you can try with your own camera, right now.",
      },
    },
    couverture: "/img/kagami/accueil.webp",
    code: "https://github.com/CodeByHaamza/kagami",
    demo: "https://codebyhaamza.github.io/kagami/",
  },
  {
    id: "jojo-arena",
    nom: "JoJo Arena",
    annee: "2026",
    contexte: "perso",
    domaine: "jeu",
    pile: ["Python", "pygame-ce", "pytest"],
    accroche: {
      fr: "28 combattants, aucun dessin importé",
      en: "28 fighters, not one imported drawing",
    },
    resume: {
      fr: "Un jeu de combat en pixel art vu de dessus, dont chaque pixel est dessiné par le code.",
      en: "A top-down pixel-art fighting game where every pixel is drawn by code.",
    },
    faits: [
      { v: "28", n: { fr: "personnages jouables", en: "playable characters" } },
      { v: "10", n: { fr: "arènes", en: "arenas" } },
      { v: "1 921", n: { fr: "tests", en: "tests" } },
      { v: "60", n: { fr: "images par seconde, rejouables à l'identique", en: "frames per second, replayable exactly" } },
    ],
    etude: {
      probleme: {
        fr: "Qu'est-ce qui fait qu'un combat ressemble à JoJo, et pas seulement qu'il en porte les noms ? Ce n'est pas le nombre de personnages. C'est que chacun se reconnaisse à sa façon de bouger.",
        en: "What makes a fight feel like JoJo, rather than just borrow its names? Not the number of characters. It is that you recognise each one by the way they move.",
      },
      approche: {
        fr: "La même suite de touches donne toujours exactement la même partie. C'est ce qui rend le jeu testable : les tests rejouent des combats entiers et vérifient l'issue.",
        en: "The same sequence of inputs always gives exactly the same match. That is what makes it testable: the tests replay whole fights and check the outcome.",
      },
      difficile: {
        fr: "Cette exactitude, justement. Elle interdit l'à-peu-près dans les calculs, l'ordre laissé au hasard et tout tirage non contrôlé. Chaque raccourci se paie par un test qui échoue une fois sur cinquante.",
        en: "That exactness itself. It rules out sloppy arithmetic, unguaranteed ordering and any uncontrolled randomness. Every shortcut costs you a test that fails one run in fifty.",
      },
      preuve: {
        fr: "1 921 tests, et les séquences animées de cette page, enregistrées dans le jeu. C'est un projet de fan, non officiel.",
        en: "1,921 tests, and the moving clips on this page, recorded in the game. It is an unofficial fan project.",
      },
    },
    couverture: "/img/jojo/fight.webp",
    code: "https://github.com/CodeByHaamza/jojo-arena",
  },
  {
    id: "tecoutes-ca",
    nom: "T'écoutes ça ?",
    annee: "2026",
    contexte: "equipe",
    domaine: "web",
    pile: ["Next.js 16", "React 19", "TypeScript", "SQLite", "Deezer"],
    accroche: { fr: "À qui est ce morceau ?", en: "Whose track is this?" },
    resume: {
      fr: "Un blind test entre amis où on ne devine pas le titre : on devine à qui il est.",
      en: "A music quiz between friends where you do not guess the title: you guess whose it is.",
    },
    role: {
      fr: "À trois, sous le nom Shazanny. J'ai fait les modes paroles et pochette, les titres de fin de partie, les statistiques, le passage à SQLite, les tests et l'intégration continue.",
      en: "Three of us, under the name Shazanny. I built the lyrics and cover modes, the end-of-game titles, the statistics, the move to SQLite, the tests and continuous integration.",
    },
    equipe: ["shalee-pnt", "lennymgrd"],
    faits: [
      { v: "3", n: { fr: "modes : l'extrait, les paroles, la pochette floue", en: "modes: the clip, the lyrics, the blurred cover" } },
      { v: "30 s", n: { fr: "pour voter", en: "to vote" } },
      { v: "21", n: { fr: "de mes pull requests fusionnées, sur 59", en: "of my pull requests merged, out of 59" } },
    ],
    etude: {
      probleme: {
        fr: "Un blind test normal récompense celui qui connaît le plus de chansons. Entre amis, la vraie question est ailleurs : qui, dans cette pièce, écoute ça en boucle ?",
        en: "A normal music quiz rewards whoever knows the most songs. Between friends, the real question is elsewhere: who in this room has this on repeat?",
      },
      approche: {
        fr: "Chacun importe ses playlists. Le jeu passe un extrait, tout le monde vote, et la révélation fait le reste. À la fin, des titres un peu moqueurs résument la partie.",
        en: "Everyone imports their playlists. The game plays a clip, everybody votes, and the reveal does the rest. At the end, slightly teasing titles sum up the game.",
      },
      difficile: {
        fr: "Que ça se lance en deux minutes chez des gens qui ne codent pas. Un seul ordinateur fait serveur, les autres ouvrent une adresse sur le même wifi, sans compte ni rien à installer.",
        en: "Getting it started in two minutes at the home of people who do not code. One computer is the server, the others open an address on the same wifi, with no account and nothing to install.",
      },
      preuve: {
        fr: "Une manche complète se joue plus haut, en boucle.",
        en: "A full round plays above, on a loop.",
      },
    },
    couverture: "/img/tecoutes/podium.webp",
    code: "https://github.com/Shazanny/tecoutes-ca",
  },
  {
    id: "five-nights-at-fabron",
    nom: "Five Nights at Fabron",
    annee: "2026",
    contexte: "universite",
    domaine: "jeu",
    pile: ["Java 17", "Spring Boot", "JWT", "JavaScript", "Docker"],
    accroche: {
      fr: "Garder l'IUT jusqu'à 6 heures du matin",
      en: "Guard the campus until 6 a.m.",
    },
    resume: {
      fr: "Un jeu d'horreur dans les couloirs de notre IUT : onze caméras, deux portes, et une salle serveur qui chauffe.",
      en: "A horror game set in our own campus corridors: eleven cameras, two doors, and a server room heating up.",
    },
    role: {
      fr: "Projet de 2e année à trois. J'ai fait les règles du jeu, l'équilibrage, l'ambiance sonore et la mise en conteneur. Nathan a construit le serveur et le moteur des créatures, Damien l'écran, les animations et la base. En décembre 2026, je l'ai repris : triches fermées, commandes au clavier, tests et documentation.",
      en: "A three-person second-year project. I built the game rules, the balancing, the sound design and the containers. Nathan built the server and the creature engine, Damien the screens, the animations and the database. In December 2026 I took it up again: cheats closed, keyboard controls, tests and documentation.",
    },
    equipe: ["Nathan L.", "Damien L."],
    faits: [
      { v: "11", n: { fr: "caméras de surveillance", en: "surveillance cameras" } },
      { v: "5", n: { fr: "créatures, chacune avec ses habitudes", en: "creatures, each with its own habits" } },
      { v: "6:00", n: { fr: "l'heure à laquelle la grille se rouvre", en: "the time the gate opens again" } },
    ],
    etude: {
      probleme: {
        fr: "Un jeu dans un navigateur, c'est facile à tricher : il suffit d'ouvrir la console pour refroidir la salle ou faire disparaître les monstres.",
        en: "A browser game is easy to cheat: open the console, cool the room down or make the monsters vanish.",
      },
      approche: {
        fr: "Le navigateur n'affiche que ce que le serveur lui dit. L'heure, la chaleur, les portes et les déplacements des créatures sont calculés en Java, côté serveur.",
        en: "The browser only shows what the server tells it. Time, heat, doors and creature movement are all computed in Java, on the server.",
      },
      difficile: {
        fr: "L'équilibrage. Fermer une porte ou regarder une caméra fait chauffer la salle, et à 100 % tout s'éteint. Trop gentil, on s'ennuie ; trop dur, on quitte.",
        en: "The balancing. Closing a door or watching a camera heats the room, and at 100% everything shuts down. Too kind and you get bored; too harsh and you quit.",
      },
      preuve: {
        fr: "Les couloirs sont ceux de notre IUT. Essaie les caméras plus haut, tu verras.",
        en: "The corridors are the ones on our campus. Try the cameras above, you will see.",
      },
    },
    couverture: "/img/fabron/desk_open_redbear_left.webp",
    code: "https://github.com/CodeByHaamza/five-nights-at-fabron",
    vrai: {
      titre: { fr: "Le vrai jeu", en: "The real game" },
      vues: [
        {
          src: "/img/univ/fabron-film.mp4", l: 800, h: 450,
          legende: { fr: "Une nuit dans le navigateur : les caméras, les portes, et ce qui s'approche", en: "A night in the browser: the cameras, the doors, and what comes closer" },
        },
      ],
    },
  },
  {
    id: "persona-grub-themes",
    nom: "Persona GRUB Themes",
    annee: "2025 →",
    contexte: "perso",
    domaine: "systeme",
    pile: ["Python", "GRUB", "Bash", "Linux"],
    accroche: {
      fr: "Même l'écran de démarrage a du style",
      en: "Even the boot screen has style",
    },
    resume: {
      fr: "80 thèmes Persona pour l'écran de démarrage de Linux, avec un installateur en six langues.",
      en: "80 Persona themes for the Linux boot screen, with an installer in six languages.",
    },
    faits: [
      { v: "80", n: { fr: "thèmes", en: "themes" } },
      { v: "3", n: { fr: "jeux : P5 Royal, P5X, P3 Reload", en: "games: P5 Royal, P5X, P3 Reload" } },
      { v: "6", n: { fr: "langues", en: "languages" } },
      { v: "30", n: { fr: "étoiles sur GitHub", en: "GitHub stars" } },
    ],
    etude: {
      probleme: {
        fr: "Le menu de démarrage est la première chose qu'on voit sous Linux, et il ressemble encore à 1995.",
        en: "The boot menu is the first thing you see on Linux, and it still looks like 1995.",
      },
      approche: {
        fr: "Une structure commune à tous les thèmes, et des couleurs réglées personnage par personnage pour que le menu reste lisible. On choisit un jeu, un personnage, on redémarre.",
        en: "One structure shared by every theme, and colours tuned character by character so the menu stays readable. Pick a game, pick a character, reboot.",
      },
      difficile: {
        fr: "Toucher au démarrage d'un ordinateur ne pardonne pas. L'installateur garde la configuration d'origine et sait la remettre à tout moment.",
        en: "Touching how a computer boots is unforgiving. The installer keeps the original configuration and can put it back at any time.",
      },
      preuve: {
        fr: "Mon dépôt personnel le plus étoilé. Choisis une ligne du menu plus haut, comme au démarrage.",
        en: "My most starred personal repository. Pick a line in the menu above, as you would at boot.",
      },
    },
    couverture: "/img/grub/joker.webp",
    code: "https://github.com/CodeByHaamza/Persona_GRUB_Themes",
  },
];

export const PROJETS: Projet[] = [...TOMES, ...FICHES];

export function trouver(id: string): Projet | undefined {
  return PROJETS.find((p) => p.id === id);
}
