// Ce que je lis, regarde et joue : des titres, et les fichiers de leurs
// couvertures dans public/img/gouts. Les images restent a leurs editeurs.

import type { Bi } from "./donnees";

export const ETAGERE = { tomes: 290, editions: 37 };

/** `n` tomes, ranges en <cle>-01.webp, <cle>-02.webp... `face` : celui qu'on
 * voit en entier au repos, en plus du dernier. */
export interface Serie { cle: string; nom: Bi; n: number; debut?: number; face?: number }

const pareil = (x: string): Bi => ({ fr: x, en: x });

export const SERIES: Serie[] = [
  { cle: "jjk", nom: pareil("Jujutsu Kaisen"), n: 31, debut: 0 },
  { cle: "stardust", nom: pareil("JoJo 3, Stardust Crusaders"), n: 16 },
  { cle: "golden", nom: pareil("JoJo 5, Golden Wind"), n: 17 },
  { cle: "stone", nom: pareil("JoJo 6, Stone Ocean"), n: 17 },
  { cle: "punpun", nom: { fr: "Bonne nuit Punpun", en: "Goodnight Punpun" }, n: 13, face: 1 },
  { cle: "naruto", nom: pareil("Naruto"), n: 15 },
  { cle: "gamaran", nom: pareil("Gamaran"), n: 7 },
  { cle: "phantom", nom: pareil("JoJo 1, Phantom Blood"), n: 5 },
  { cle: "rohan", nom: { fr: "Rohan au Louvre", en: "Rohan at the Louvre" }, n: 1 },
  { cle: "anohana", nom: pareil("Ano Hana"), n: 3 },
  { cle: "sds", nom: pareil("Seven Deadly Sins"), n: 3 },
  { cle: "snk", nom: { fr: "L'Attaque des Titans", en: "Attack on Titan" }, n: 3 },
];

/** Les coffrets de l'edition prestige de Jujutsu Kaisen. */
export const PRESTIGE = [
  { f: "jjk-prestige-21", l: 295, h: 413 }, { f: "jjk-prestige-25", l: 331, h: 420 }, { f: "jjk-prestige-30", l: 420, h: 400 },
];

/** Les series lues. Les trois premieres sont les preferees : en grand. */
export const LUS: { f: string; t: Bi }[] = ([
  ["31706", "Steel Ball Run"], ["34632", "Bonne nuit Punpun", "Goodnight Punpun"], ["30436", "Uzumaki"],
  ["113521", "Dead Man's Q"], ["136807", "Look Back"], ["30583", "Claymore"], ["31658", "Dororo"],
  ["49423", "Rohan au Louvre", "Rohan at the Louvre"], ["102215", "Cigarette & Cherry"],
  ["146983", "Adieu Eri", "Goodbye, Eri"], ["30715", "Fate/stay night"], ["33580", "Gorgeous Irene"],
  ["101517", "Jujutsu Kaisen"], ["31517", "Phantom Blood"], ["31630", "Battle Tendency"],
  ["30872", "Stardust Crusaders"], ["33006", "Diamond is Unbreakable"], ["33008", "Golden Wind"],
  ["33009", "Stone Ocean"], ["55515", "JoJolion"], ["138072", "The JOJOLands"],
  ["103029", "Rohan Kishibe"], ["30012", "Bleach"], ["30021", "Death Note"], ["30025", "Fullmetal Alchemist"],
  ["30042", "Dragon Ball"], ["30401", "Parasite", "Parasyte"], ["30698", "Neon Genesis Evangelion"],
  ["30756", "Banana Fish"], ["30908", "Soul Eater"], ["31474", "Devilman"], ["30011", "Naruto"],
  ["33614", "What a Wonderful World!"], ["41652", "Kuroko's Basket", "Kuroko's Basketball"],
  ["53390", "L'Attaque des Titans", "Attack on Titan"], ["85199", "L'Attaque des Titans, Livaï", "Attack on Titan: No Regrets"],
  ["63327", "Tokyo Ghoul"], ["85611", "Tokyo Ghoul:re"], ["65573", "Orange"], ["69325", "Erased"],
  ["69883", "Assassination Classroom"], ["79865", "Ajin"], ["85135", "A Silent Voice"], ["85189", "Mob Psycho 100"],
  ["86526", "Platinum End"], ["86717", "Otaku Otaku", "Wotakoi"], ["87170", "Fire Punch"], ["87216", "Demon Slayer"],
  ["97337", "Your Name."], ["98328", "Jagaaan"], ["98416", "Dr. Stone"], ["100994", "Hell's Paradise"],
  ["105469", "Jujutsu Kaisen 0"], ["108948", "Inio Asano Anthology"], ["129672", "SK∞"],
  ["142568", "Takopi"],
] as string[][]).map(([f, fr, en]) => ({ f, t: { fr, en: en ?? fr } }));

/** Comptes releves dans ma mediatheque, le 17 decembre 2026. */
export const COMPTES = { series: 56, tomesLus: 831, platines: 58 };

export const FILMS: { f: string; t: string }[] = [
  { f: "films/spiderverse", t: "Spider-Man: Into the Spider-Verse" }, { f: "films/perfect-blue", t: "Perfect Blue" },
  { f: "films/across", t: "Spider-Man: Across the Spider-Verse" }, { f: "films/old-boy", t: "Old Boy" },
  { f: "films/everything", t: "Everything Everywhere All at Once" }, { f: "films/la-la-land", t: "La La Land" },
  { f: "films/kill-bill-1", t: "Kill Bill 1" }, { f: "films/kill-bill-2", t: "Kill Bill 2" },
  { f: "films/whiplash", t: "Whiplash" }, { f: "films/pulp-fiction", t: "Pulp Fiction" },
  { f: "films/zodiac", t: "Zodiac" }, { f: "films/truman", t: "The Truman Show" },
];

export const ANIMES: { f: string; t: string }[] = [
  { f: "anime/5114", t: "Fullmetal Alchemist: Brotherhood" }, { f: "anime/16498", t: "Attack on Titan" },
  { f: "anime/20665", t: "Your Lie in April" }, { f: "anime/1", t: "Cowboy Bebop" },
  { f: "anime/30", t: "Neon Genesis Evangelion" }, { f: "anime/102883", t: "JoJo, Golden Wind" },
  { f: "anime/11061", t: "Hunter x Hunter" }, { f: "anime/120377", t: "Cyberpunk: Edgerunners" },
  { f: "anime/21507", t: "Mob Psycho 100" }, { f: "anime/98460", t: "Devilman Crybaby" },
  { f: "anime/100388", t: "Banana Fish" }, { f: "anime/14719", t: "JoJo's Bizarre Adventure" },
];

/** Les quatre preferes d'abord, puis des platines. */
export const JEUX: { f: string; t: string; platine: boolean }[] = [
  ["p5r", "Persona 5 Royal"], ["elden", "Elden Ring"], ["bloodborne", "Bloodborne"], ["wukong", "Black Myth: Wukong", ""],
  ["ds1", "Dark Souls Remastered"], ["ds2", "Dark Souls II"], ["p3r", "Persona 3 Reload"], ["p5s", "Persona 5 Strikers"],
  ["sm1", "Marvel's Spider-Man"], ["smm", "Spider-Man: Miles Morales"], ["sm2", "Marvel's Spider-Man 2"], ["celeste", "Celeste"],
  ["asbr", "JoJo: All-Star Battle R"], ["storm4", "Naruto Storm 4"], ["sparking", "Dragon Ball: Sparking! Zero"],
  ["thymesia", "Thymesia"], ["abzu", "Abzû"], ["goose", "Untitled Goose Game"], ["ddlc", "Doki Doki Literature Club Plus!"],
].map(([f, t, sans]) => ({ f, t, platine: sans === undefined }));
