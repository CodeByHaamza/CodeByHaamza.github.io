// Les regles de BlockBeast, les memes que dans server/src/rules.c et
// server/src/blockchain.c : tirage, combat, et blocs scelles en SHA-256.

import { LIGNES } from "../contenu/blockbeast";

export interface Carte {
  id: string;
  nom: [fr: string, en: string];
  atk: number;
  def: number;
  pv: number;
  vitesse: number;
  rarete: number;
  famille: number;
}

export const CARTES: Carte[] = LIGNES.map(([fr, en, atk, def, pv, vitesse, rarete, famille], i) => ({
  id: `C${String(i + 1).padStart(3, "0")}`, nom: [fr, en], atk, def, pv, vitesse, rarete, famille,
}));
export const parId = (id: string): Carte => CARTES[Number(id.slice(1)) - 1];

const auHasard = (borne: number): number => Math.floor(Math.random() * borne);

/* ------------------------------------------------- le booster */

const POIDS = [39, 30, 15, 10, 5, 1];

function tirer(garantie: boolean): Carte {
  let rarete = garantie ? 1 : 0;
  let reste = auHasard(POIDS.slice(rarete).reduce((a, b) => a + b));
  while (reste >= POIDS[rarete]) reste -= POIDS[rarete++];
  const choix = CARTES.filter((c) => c.rarete === rarete);
  return choix[auHasard(choix.length)];
}

/** Trois cartes, dont la derniere n'est jamais commune. */
export const booster = (): Carte[] => [tirer(false), tirer(false), tirer(true)];

/* ------------------------------------------------- le combat */

export interface Coup {
  camp: 0 | 1;
  attaquant: Carte;
  cible: Carte;
  degats: number;
  reste: number;
  /** 1 si la famille domine, -1 si elle est dominee. */
  avantage: number;
  critique: boolean;
}
export interface Combat { coups: Coup[]; manches: number; gagnant: 0 | 1 }

function avantage(a: Carte, b: Carte): number {
  if ((a.famille + 1) % 4 === b.famille) return 1;
  return (b.famille + 1) % 4 === a.famille ? -1 : 0;
}

function frapper(camp: 0 | 1, attaquant: Carte, cible: Carte, pv: number): Coup {
  const av = avantage(attaquant, cible);
  const critique = auHasard(10) === 0;
  let degats = Math.max(attaquant.atk - Math.trunc(cible.def / 2), Math.trunc(attaquant.atk / 4)) + auHasard(5);
  if (av > 0) degats = Math.trunc(degats * 5 / 4);
  if (av < 0) degats = Math.trunc(degats * 4 / 5);
  if (critique) degats = Math.trunc(degats * 3 / 2);
  degats = Math.max(degats, 1);
  return { camp, attaquant, cible, degats, reste: Math.max(pv - degats, 0), avantage: av, critique };
}

export function combattre(equipes: [Carte[], Carte[]]): Combat {
  const actif = [0, 0];
  const pv = [equipes[0][0].pv, equipes[1][0].pv];
  const coups: Coup[] = [];
  // Un coup retire toujours au moins un point : la boucle finit.
  for (let manches = 1; ; manches++) {
    const ecart = equipes[0][actif[0]].vitesse - equipes[1][actif[1]].vitesse;
    const rapide = ecart > 0 ? 0 : ecart < 0 ? 1 : auHasard(2);
    for (const camp of [rapide, 1 - rapide] as (0 | 1)[]) {
      const autre = 1 - camp;
      const coup = frapper(camp, equipes[camp][actif[camp]], equipes[autre][actif[autre]], pv[autre]);
      coups.push(coup);
      pv[autre] = coup.reste;
      if (coup.reste > 0) continue;
      if (++actif[autre] === equipes[autre].length) return { coups, manches, gagnant: camp };
      pv[autre] = equipes[autre][actif[autre]].pv;
      break;
    }
  }
}

/* ------------------------------------------------- la chaine */

export interface Bloc {
  id: number;
  ts: number;
  precedent: string;
  auteur: number;
  contenu: string;
  nonce: number;
  empreinte: string;
}
export type Defaut = "lien" | "empreinte";

const RIEN = "0".repeat(64);
const PREUVE = "000";
const encodeur = new TextEncoder();

async function hacher(b: Omit<Bloc, "empreinte">): Promise<string> {
  const texte = `${b.id}|${b.ts}|${b.precedent}|${b.auteur}|${b.contenu}|${b.nonce}`;
  const octets = new Uint8Array(await crypto.subtle.digest("SHA-256", encodeur.encode(texte)));
  return Array.from(octets, (o) => o.toString(16).padStart(2, "0")).join("");
}

/** Cherche le nonce qui donne trois zeros en tete, par paquets d'essais. */
export async function miner(precedent: Bloc | undefined, auteur: number, contenu: string, ts = Math.floor(Date.now() / 1000)): Promise<Bloc> {
  const b = { id: precedent ? precedent.id + 1 : 0, ts, precedent: precedent?.empreinte ?? RIEN, auteur, contenu };
  for (let debut = 0; ; debut += 256) {
    const essais = await Promise.all(Array.from({ length: 256 }, (_, i) => hacher({ ...b, nonce: debut + i })));
    const i = essais.findIndex((e) => e.startsWith(PREUVE));
    if (i >= 0) return { ...b, nonce: debut + i, empreinte: essais[i] };
  }
}

/** Le premier bloc fautif, ou rien si la chaine est intacte. */
export async function verifier(chaine: Bloc[]): Promise<{ rang: number; defaut: Defaut } | null> {
  for (const [rang, b] of chaine.entries()) {
    if (b.precedent !== (chaine[rang - 1]?.empreinte ?? RIEN)) return { rang, defaut: "lien" };
    if (b.empreinte !== await hacher(b)) return { rang, defaut: "empreinte" };
  }
  return null;
}
