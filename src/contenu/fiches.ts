// Les projets qui n'ont pas de tome sur l'etagere. Ils ont leur univers
// comme les autres (src/univers/, src/styles/fiches.css).

import type { Projet } from "./donnees.ts";

export const FICHES: Projet[] = [
  {
    id: "blockbeast",
    nom: "BlockBeast",
    annee: "2025 - 2026",
    contexte: "universite",
    domaine: "jeu",
    pile: ["C11", "Java 21", "PostgreSQL 17", "Docker", "GitHub Actions", "pytest"],
    accroche: { fr: "Des cartes, et la preuve de chaque combat", en: "Trading cards, and proof of every battle" },
    resume: {
      fr: "Un jeu de cartes à collectionner en réseau. Chaque booster et chaque combat s'écrit dans une chaîne de blocs que tout joueur peut vérifier.",
      en: "An online trading card game. Every booster and every battle is written to a blockchain that any player can check.",
    },
    role: {
      fr: "Projet de 2e année, à quatre. J'étais chef de projet et je travaillais sur le serveur en C. En décembre 2026, je l'ai repris pour cette version : règles, interface, dessins, tests et documentation.",
      en: "A four-person second-year project. I was project lead and worked on the C server. In December 2026 I took it up again for this version: rules, interface, artwork, tests and documentation.",
    },
    equipe: ["Corbover", "Lucas B.", "Nino B."],
    faits: [
      { v: "52", n: { fr: "créatures dessinées en SVG", en: "creatures drawn in SVG" } },
      { v: "4 096", n: { fr: "essais en moyenne pour sceller un bloc", en: "attempts on average to seal a block" } },
      { v: "65", n: { fr: "tests joués contre un vrai serveur", en: "tests played against a real server" } },
    ],
    etude: {
      probleme: {
        fr: "Dans un jeu de cartes en ligne, il faut croire le serveur sur parole. Rien ne prouve qu'un tirage ou un combat n'a pas été retouché après coup.",
        en: "In an online card game you have to take the server's word for it. Nothing proves that a draw or a battle was not edited afterwards.",
      },
      approche: {
        fr: "Un serveur en C qui écrit chaque action et son bloc dans la même transaction, un client JavaFX qui recalcule les empreintes de son côté, et un client pour le terminal.",
        en: "A C server that writes each action and its block in the same transaction, a JavaFX client that recomputes the hashes on its side, and a client for the terminal.",
      },
      difficile: {
        fr: "Faire tenir ensemble des joueurs simultanés et une chaîne sans fourche. Une carte promise à deux personnes ne doit partir qu'une fois, même si les deux acceptent en même temps.",
        en: "Combining simultaneous players with a chain that never forks. A card promised to two people must leave only once, even when both accept at the same time.",
      },
      preuve: {
        fr: "Code public, client à télécharger pour Windows, Linux et macOS, serveur à lancer avec Docker.",
        en: "Public code, a client to download for Windows, Linux and macOS, and a server that starts with Docker.",
      },
    },
    couverture: "/img/univ/blockbeast.webp",
    code: "https://github.com/CodeByHaamza/blockbeast",
    liens: [
      { nom: { fr: "Télécharger", en: "Download" }, url: "https://github.com/CodeByHaamza/blockbeast/releases/latest" },
    ],
  },
  {
    id: "eniv",
    nom: "ENIV",
    annee: "2026",
    contexte: "equipe",
    domaine: "web",
    pile: ["Node.js", "Express 5", "MariaDB", "PWA"],
    accroche: { fr: "Le cahier de textes de la classe", en: "The class homework diary" },
    resume: {
      fr: "Le cahier de textes partagé de la classe : les devoirs en temps réel, installable sur le téléphone.",
      en: "A shared homework diary for the class: assignments in real time, installable on your phone.",
    },
    role: {
      fr: "Le projet est porté par Kevin-OVI. J'y ai ajouté les commentaires en direct, les notifications, l'abonnement à l'agenda, un durcissement de la sécurité et l'intégration continue.",
      en: "The project is led by Kevin-OVI. I added live comments, notifications, calendar subscription, security hardening and continuous integration.",
    },
    equipe: ["Kevin-OVI", "Picsou06", "Tiretinium"],
    etude: {
      probleme: {
        fr: "Les devoirs sont donnés à l'oral, notés dans dix endroits, et la moitié de la classe les découvre la veille.",
        en: "Homework is given out loud, written down in ten places, and half the class finds out the night before.",
      },
      approche: {
        fr: "Une personne note le devoir, tout le monde le voit aussitôt, et chacun coche ce qu'il a fini. L'agenda du téléphone peut s'y abonner.",
        en: "One person writes the assignment, everyone sees it at once, and each ticks off what they have done. Your phone's calendar can subscribe to it.",
      },
      difficile: {
        fr: "Arriver dans le code des autres. Comprendre leurs choix avant de proposer les miens, et livrer par contributions faciles à relire.",
        en: "Walking into someone else's code. Understanding their choices before offering mine, and shipping contributions that are easy to review.",
      },
      preuve: { fr: "En ligne sur eniv.fr.", en: "Live at eniv.fr." },
    },
    couverture: "/img/eniv/tableau-de-bord-sombre.webp",
    code: "https://github.com/ENIV-ENT/ENIV",
    demo: "https://eniv.fr",
    images: [
      {
        src: "/img/eniv/tableau-de-bord-sombre.webp", l: 1280, h: 860,
        legende: { fr: "Le mois de la classe, en thème sombre", en: "The class's month, dark theme" },
      },
      {
        src: "/img/eniv/mobile.webp", l: 420, h: 909,
        legende: { fr: "Sur téléphone, semaine par semaine", en: "On a phone, week by week" },
      },
    ],
  },
  {
    id: "flowstation-erp",
    nom: "FlowStation ERP",
    annee: "2025 - 2026",
    contexte: "universite",
    domaine: "web",
    pile: ["PHP 8.3", "MariaDB", "JavaScript", "Docker"],
    accroche: { fr: "Piloter une station-service", en: "Running a petrol station" },
    resume: {
      fr: "Le logiciel d'une station-service : l'automate du client, le poste de l'employé et le bureau du gérant.",
      en: "The software of a petrol station: the customer's kiosk, the clerk's till and the manager's office.",
    },
    role: {
      fr: "Projet annuel de 2e année, à six. J'étais Product Owner avec Mathis, et développeur full-stack. En décembre 2026, je l'ai repris : serveur réécrit, modules nettoyés, tests et documentation.",
      en: "A year-long second-year project with six people. I was Product Owner with Mathis, and a full-stack developer. In December 2026 I took it up again: server rewritten, modules cleaned up, tests and documentation.",
    },
    equipe: ["Mathis S.", "Damien L.", "Corbover", "Stacy D.", "Nathan L."],
    faits: [
      { v: "12", n: { fr: "sprints, de la gestion de projet au code", en: "sprints, from project management to code" } },
      { v: "10", n: { fr: "caisses qui encaissent en même temps dans les tests, sans perdre une vente", en: "tills selling at once in the tests, without losing a sale" } },
      { v: "43", n: { fr: "parcours de test, dont 9 dans un vrai navigateur", en: "test runs, 9 of them in a real browser" } },
    ],
    etude: {
      probleme: {
        fr: "Une station ouverte jour et nuit, c'est du carburant, des recharges électriques, une boutique, des employés et des stocks qui ne doivent jamais tomber à zéro.",
        en: "A station open day and night means fuel, electric charging, a shop, staff, and stock that must never hit zero.",
      },
      approche: {
        fr: "Une seule application, avec des droits par métier : l'employé encaisse, le gérant règle les prix et les commandes. À 20 % de stock, la livraison se commande toute seule. Les prix et les paiements sont décidés par le serveur, jamais par l'écran.",
        en: "One application, with permissions per role: staff run the till, the manager sets prices and orders. At 20% stock, the delivery orders itself. Prices and payments are decided by the server, never by the screen.",
      },
      difficile: {
        fr: "Dire non. Être Product Owner, c'est surtout choisir ce qu'on ne fera pas avant la date de rendu.",
        en: "Saying no. Being Product Owner is mostly choosing what will not be done before the deadline.",
      },
      preuve: { fr: "Rendu en fin de 2e année, version 2 publiée en décembre 2026. Il se lance avec Docker.", en: "Delivered at the end of second year, version 2 released in December 2026. It starts with Docker." },
    },
    couverture: "/img/univ/flowstation.webp",
    code: "https://github.com/CodeByHaamza/flowstation-erp",
    vrai: {
      titre: { fr: "La vraie station", en: "The real station" },
      vues: [
        {
          src: "/img/univ/flowstation-film.mp4", l: 1056, h: 660,
          legende: { fr: "Deux articles, un plein servi à la pompe 3, un paiement par carte, le ticket", en: "Two items, a fill at pump 3, a card payment, the receipt" },
        },
        {
          src: "/img/univ/flowstation-automate.webp", l: 1120, h: 700,
          legende: { fr: "L'automate, côté client", en: "The kiosk, on the customer's side" },
        },
        {
          src: "/img/univ/flowstation-gerance.webp", l: 1200, h: 750,
          legende: { fr: "Le bureau du gérant : incidents, courrier, bilans, relevé du jour", en: "The manager's office: incidents, mail, reports, the day's takings" },
        },
      ],
    },
  },
  {
    id: "socialflow",
    nom: "SocialFlow",
    annee: "2025",
    contexte: "universite",
    domaine: "web",
    pile: ["PHP 8.3", "MariaDB", "JavaScript", "Docker"],
    accroche: { fr: "Un réseau social écrit à la main", en: "A hand-written social network" },
    resume: {
      fr: "Un petit réseau social avec fil, abonnements et messagerie, en PHP, l'architecture écrite par nous.",
      en: "A small social network with feed, follows and chat, in PHP, with an architecture of our own.",
    },
    role: {
      fr: "Projet de 2e année à trois : on s'est partagé l'architecture, la base et l'interface. En décembre 2026, je l'ai repris : corrections, interface, tests et documentation.",
      en: "A three-person second-year project: we shared the architecture, the database and the interface. In December 2026 I took it up again: fixes, interface, tests and documentation.",
    },
    equipe: ["Nathan L.", "Damien L."],
    faits: [
      { v: "0", n: { fr: "framework : le routage, les droits et les vues sont de nous", en: "frameworks: routing, permissions and views are ours" } },
      { v: "280", n: { fr: "caractères par publication, et une image", en: "characters per post, plus a picture" } },
      { v: "16", n: { fr: "parcours de test joués contre un vrai site", en: "test runs played against a real site" } },
    ],
    etude: {
      probleme: {
        fr: "Un réseau social, tout le monde en utilise un. En écrire un oblige à regarder derrière : qui voit quoi, qui peut supprimer, que faire des abus.",
        en: "Everyone uses a social network. Writing one forces you to look behind it: who sees what, who can delete, what to do about abuse.",
      },
      approche: {
        fr: "Les pages, les règles et les données dans trois endroits séparés. Les mots de passe sont chiffrés, chaque formulaire est protégé, et un espace de modération permet de bloquer une publication signalée.",
        en: "Pages, rules and data in three separate places. Passwords are hashed, every form is protected, and a moderation area can block a reported post.",
      },
      difficile: {
        fr: "La messagerie : des messages qui arrivent sans recharger la page, et une page qui se tait quand on ne la regarde pas.",
        en: "The chat: messages that arrive without reloading the page, and a page that goes quiet when nobody is looking.",
      },
      preuve: { fr: "Version 1.2 publiée en décembre 2026. Le site se lance avec Docker, comptes de démonstration compris.", en: "Version 1.2 released in December 2026. The site starts with Docker, demo accounts included." },
    },
    couverture: "/img/univ/socialflow.webp",
    code: "https://github.com/CodeByHaamza/reseausocial-sae301",
    vrai: {
      titre: { fr: "Le vrai site", en: "The real site" },
      vues: [
        {
          src: "/img/univ/socialflow-film.mp4", l: 1000, h: 468,
          legende: { fr: "Deux navigateurs, deux comptes, une conversation", en: "Two browsers, two accounts, one conversation" },
        },
        {
          src: "/img/univ/socialflow-fil.webp", l: 1000, h: 625,
          legende: { fr: "Le fil des publications", en: "The feed" },
        },
        {
          src: "/img/univ/socialflow-profil.webp", l: 1000, h: 625,
          legende: { fr: "Un profil", en: "A profile" },
        },
      ],
    },
  },
  {
    id: "e-library",
    nom: "E-Library",
    annee: "2025",
    contexte: "universite",
    domaine: "web",
    pile: ["PHP 8.3", "MariaDB", "JavaScript", "Docker"],
    accroche: { fr: "La médiathèque en ligne", en: "The media library, online" },
    resume: {
      fr: "Une médiathèque numérique : livres, films et sélections, avec des notes, des avis et une recherche en direct.",
      en: "A digital media library: books, films and selections, with ratings, reviews and live search.",
    },
    role: {
      fr: "Projet de 2e année à trois. Je me suis occupé du serveur et de l'organisation du dépôt. En décembre 2026, je l'ai repris : corrections, nouvelle interface, tests et documentation.",
      en: "A three-person second-year project. I handled the back end and the repository workflow. In December 2026 I took it up again: fixes, a new interface, tests and documentation.",
    },
    equipe: ["Nathan L.", "Damien L."],
    faits: [
      { v: "141", n: { fr: "livres et films au catalogue", en: "books and films in the catalogue" } },
      { v: "3", n: { fr: "rôles : lecteur, bibliothécaire, administrateur", en: "roles: reader, librarian, administrator" } },
      { v: "22", n: { fr: "parcours de test joués contre un vrai site", en: "test runs played against a real site" } },
    ],
    etude: {
      probleme: {
        fr: "Une médiathèque s'adresse à trois publics à la fois : le lecteur qui flâne, le bibliothécaire qui range, l'administrateur qui surveille.",
        en: "A media library serves three audiences at once: the reader who browses, the librarian who sorts, the administrator who watches over it.",
      },
      approche: {
        fr: "Un même catalogue, trois vues. La recherche répond pendant la frappe, et chaque rôle ne voit que les actions qui le concernent.",
        en: "One catalogue, three views. Search answers as you type, and each role only sees the actions that concern it.",
      },
      difficile: {
        fr: "Travailler à plusieurs sur le même code sans s'écraser : c'est là que j'ai vraiment appris Git.",
        en: "Several people on the same code without overwriting each other: that is where I really learned Git.",
      },
      preuve: { fr: "Version 1.2 publiée en décembre 2026. Le site se lance avec Docker, comptes de démonstration compris.", en: "Version 1.2 released in December 2026. The site starts with Docker, demo accounts included." },
    },
    couverture: "/img/univ/e-library.webp",
    code: "https://github.com/CodeByHaamza/sae-e-library",
    vrai: {
      titre: { fr: "La vraie médiathèque", en: "The real library" },
      vues: [
        {
          src: "/img/univ/e-library-film.mp4", l: 960, h: 570,
          legende: { fr: "La recherche répond pendant la frappe, la fiche s'ouvre au clavier", en: "Search answers as you type, and the keyboard opens the page" },
        },
        {
          src: "/img/univ/e-library-oeuvres.webp", l: 1000, h: 594,
          legende: { fr: "Les œuvres, filtrées par thème", en: "The works, filtered by theme" },
        },
        {
          src: "/img/univ/e-library-gestion.webp", l: 1000, h: 594,
          legende: { fr: "Le côté des bibliothécaires", en: "The librarians' side" },
        },
      ],
    },
  },
  {
    id: "jeu-de-la-vie",
    nom: "Le jeu de la vie",
    annee: "2024 - 2025",
    contexte: "universite",
    domaine: "science",
    pile: ["C11", "ncurses", "Make"],
    accroche: { fr: "Deux règles, et ça se met à vivre", en: "Two rules, and it comes alive" },
    resume: {
      fr: "Le jeu de la vie de Conway dans un terminal, en C. Celui de cette page est jouable, même le titre est vivant.",
      en: "Conway's Game of Life in a terminal, in C. The one on this page is playable, even the title is alive.",
    },
    role: {
      fr: "Projet de 1re année, commencé en 2024. En décembre 2026, je l'ai repris : un vrai affichage plein terminal, un menu, la souris, et des tests.",
      en: "A first-year project, started in 2024. In December 2026 I took it up again: a proper full-terminal display, a menu, the mouse, and tests.",
    },
    faits: [
      { v: "2", n: { fr: "cellules par caractère, pour un monde deux fois plus haut", en: "cells per character, for a world twice as tall" } },
      { v: "120", n: { fr: "générations gardées en mémoire pour reconnaître un motif qui se répète", en: "generations remembered to spot a pattern that repeats" } },
      { v: "88", n: { fr: "vérifications, jusqu'aux touches tapées dans un vrai terminal", en: "checks, down to keys typed in a real terminal" } },
    ],
    etude: {
      probleme: {
        fr: "Une grille, deux règles, et des formes qui bougent toutes seules. Le but, en 1re année, était d'apprendre à gérer la mémoire sans filet.",
        en: "A grid, two rules, and shapes that move on their own. In first year, the point was to learn memory management without a net.",
      },
      approche: {
        fr: "Le calcul d'un côté, l'affichage de l'autre. Deux grilles s'échangent à chaque génération, et les bords peuvent se rejoindre pour former un anneau.",
        en: "Computation on one side, display on the other. Two grids swap at each generation, and the edges can join up into a ring.",
      },
      difficile: {
        fr: "Les erreurs de mémoire en C, invisibles jusqu'au jour où tout s'arrête. Des outils les traquent maintenant à chaque construction.",
        en: "Memory bugs in C, invisible until the day everything stops. Tools now hunt them at every build.",
      },
      preuve: { fr: "Version 2 publiée en décembre 2026. Le premier planeur, écrit en 2024, est toujours dedans.", en: "Version 2 released in December 2026. The first glider, written in 2024, is still in there." },
    },
    couverture: "/img/univ/jeu-de-la-vie.webp",
    code: "https://github.com/CodeByHaamza/sae-game-of-life",
    vrai: {
      titre: { fr: "Le vrai programme", en: "The real program" },
      vues: [
        {
          src: "/img/univ/jeu-de-la-vie-film.mp4", l: 1132, h: 712,
          legende: { fr: "Le menu et ses aperçus, puis le canon de Gosper en plein écran", en: "The menu and its previews, then the Gosper gun in full screen" },
        },
        {
          src: "/img/univ/jeu-de-la-vie-menu.webp", l: 1132, h: 712,
          legende: { fr: "Le menu montre chaque motif en mouvement", en: "The menu shows each pattern moving" },
        },
        {
          src: "/img/univ/jeu-de-la-vie-canon.webp", l: 1132, h: 712,
          legende: { fr: "Le canon à planeurs de Gosper", en: "The Gosper glider gun" },
        },
      ],
    },
  },
  {
    id: "zipguard",
    nom: "ZipGuard",
    annee: "2026",
    contexte: "equipe",
    domaine: "systeme",
    pile: ["Python", "pytest", "CLI"],
    accroche: { fr: "Ouvrir une archive sans se faire piéger", en: "Opening an archive safely" },
    resume: {
      fr: "Un outil et un cours pour détecter les archives piégées, celles qui pèsent 3 Ko et en déballent 10 Go.",
      en: "A tool and a lesson to spot booby-trapped archives, the 3 KB ones that unpack into 10 GB.",
    },
    role: {
      fr: "À deux avec Picsou06, qui héberge le dépôt. J'ai écrit la majeure partie des envois.",
      en: "Two of us, with Picsou06 hosting the repository. I wrote most of the commits.",
    },
    equipe: ["Picsou06"],
    etude: {
      probleme: {
        fr: "Un fichier compressé peut mentir sur sa taille. Un programme qui l'ouvre sans regarder remplit le disque en quelques secondes.",
        en: "A compressed file can lie about its size. A program that opens it blindly fills the disk in seconds.",
      },
      approche: {
        fr: "Huit garde-fous, et surtout une mesure pendant la lecture : on s'arrête dès que ça déborde, sans croire ce que l'archive annonce.",
        en: "Eight safeguards, and above all measuring while reading: stop as soon as it overflows, without trusting what the archive claims.",
      },
      difficile: {
        fr: "Expliquer sans armer. Le dépôt ne contient aucune archive piégée prête à l'emploi, et c'est un choix.",
        en: "Explaining without arming anyone. The repository ships no ready-made trapped archive, on purpose.",
      },
      preuve: { fr: "Code, cours et documentation publics.", en: "Public code, lesson and documentation." },
    },
    couverture: "/img/univ/zipguard.webp",
    code: "https://github.com/Picsou06/zipguard",
  },
  {
    id: "suivi-muscu",
    nom: "Suivi muscu",
    annee: "2026",
    contexte: "perso",
    domaine: "web",
    pile: ["JavaScript", "Node.js", "Discord", "Docker"],
    accroche: { fr: "La salle, avec des rangs de manga", en: "The gym, with manga ranks" },
    resume: {
      fr: "Mon carnet de musculation : je note ma séance sur Discord, l'appli calcule mes progrès et me donne un rang.",
      en: "My gym log: I record a session on Discord, the app works out my progress and gives me a rank.",
    },
    etude: {
      probleme: {
        fr: "Les applis de sport demandent de remplir des écrans entre deux séries. On finit par ne plus rien noter.",
        en: "Gym apps ask you to fill in screens between sets. You end up logging nothing.",
      },
      approche: {
        fr: "Le bot propose la séance déjà remplie avec les charges de la dernière fois. Je corrige si besoin, et le reste suit tout seul : calculs, courbes, records.",
        en: "The bot offers the session already filled in with last time's weights. I fix it if needed, and the rest follows: maths, curves, records.",
      },
      difficile: {
        fr: "Comparer des séances qui ne se ressemblent pas. Dix répétitions faciles et trois difficiles ne disent pas la même chose de ta force, il faut une règle honnête.",
        en: "Comparing sessions that look nothing alike. Ten easy reps and three hard ones do not say the same about your strength, so you need an honest rule.",
      },
      preuve: {
        fr: "Je m'en sers à chaque séance. Les rangs vont de Mob à Toji, et non, je ne dirai pas le mien.",
        en: "I use it every session. Ranks go from Mob to Toji, and no, I will not tell you mine.",
      },
    },
    couverture: "/img/univ/suivi-muscu.webp",
  },
  {
    id: "bot-personadle",
    nom: "Le bot de PersonaDLE",
    annee: "2026",
    contexte: "perso",
    domaine: "systeme",
    pile: ["Python", "Node.js", "Discord", "Docker"],
    accroche: { fr: "Il tient le Discord du jeu", en: "It runs the game's Discord" },
    resume: {
      fr: "Le bot du serveur Discord de PersonaDLE, et les scripts qui savent reconstruire ce serveur.",
      en: "The bot of PersonaDLE's Discord server, and the scripts that can rebuild that server.",
    },
    etude: {
      probleme: {
        fr: "Un jeu quotidien vit de sa communauté, et une communauté se tient tous les jours, même quand je dors.",
        en: "A daily game lives off its community, and a community needs tending every day, even while I sleep.",
      },
      approche: {
        fr: "Les rôles, les salons et les droits sont décrits dans du code, avec un essai à blanc avant chaque changement. Le bot, lui, publie le podium du dimanche et surveille le site.",
        en: "Roles, channels and permissions are described in code, with a dry run before each change. The bot posts the Sunday podium and keeps an eye on the site.",
      },
      difficile: {
        fr: "Parler au bon moment. Le silence veut dire que tout va bien, et chaque alerte doit mériter qu'on la lise.",
        en: "Speaking at the right time. Silence means all is well, and every alert must be worth reading.",
      },
      preuve: { fr: "En service sur le Discord du jeu.", en: "Running on the game's Discord." },
    },
    couverture: "/img/univ/bot-personadle.webp",
    liens: [
      { nom: { fr: "Le Discord du jeu", en: "The game's Discord" }, url: "https://discord.gg/wpMdGGDp3y" },
    ],
  },
];
