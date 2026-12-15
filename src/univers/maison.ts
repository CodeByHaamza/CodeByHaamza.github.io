// Maison : les personnages, avec leurs vraies bannieres animees.
//
// Les dessins viennent du depot prive, ou ils illustrent chaque bot. Les
// roles sont resumes a la main : aucune donnee du serveur sur cette page.

import type { Bi, Langue } from "../contenu/donnees";
import { bloc, bouton, calme, chaque, dire, el, image } from "../ui";

interface Voix { id: string; nom: string; role: Bi }

const v = (id: string, nom: string, fr: string, en: string): Voix =>
  ({ id, nom, role: { fr, en } });

export const VOIX: Voix[] = [
  v("kira", "Yoshikage Kira", "Fait le ménage, mais seulement après mon accord.", "Cleans up, but only once I agree."),
  v("diego", "Diego Brando", "Arrête le temps : plus aucun message jusqu'à nouvel ordre.", "Stops time: no more messages until further notice."),
  v("weather-report", "Weather Report", "Le bulletin du matin, à 7 heures.", "The morning forecast, at 7 a.m."),
  v("miles", "Miles Morales", "Mes jeux et ma musique.", "My games and my music."),
  v("goku", "Son Goku", "Un boss à battre chaque semaine.", "A boss to beat every week."),
  v("rohan", "Rohan Kishibe", "La revue de presse manga, à 18 heures.", "The manga press review, at 6 p.m."),
  v("fugo", "Pannacotta Fugo", "S'énerve quand un déploiement casse.", "Loses it when a deployment breaks."),
  v("gyro", "Gyro Zeppeli", "Fait tourner les journaux avant qu'ils débordent.", "Rotates the logs before they overflow."),
  v("aigis", "Aigis", "Veille sur les mises à jour de sécurité.", "Watches over security updates."),
  v("spike", "Spike Spiegel", "Les films et les séries que j'ai vus.", "The films and series I have seen."),
  v("ringo", "Ringo Roadagain", "Remonte le temps : remet la version d'avant.", "Rewinds time: brings back the previous version."),
  v("spiderman", "Spider-Man", "Les comics et les BD.", "Comics of all kinds."),
  v("abbacchio", "Leone Abbacchio", "Rejoue l'état de la machine à un instant passé.", "Replays the state of the machine at a past moment."),
  v("koro-sensei", "Koro-sensei", "Une question de culture générale, quatre réponses.", "One trivia question, four answers."),
  v("sandman", "Sandman", "Chronomètre la connexion chaque nuit.", "Times the connection every night."),
  v("tooru", "Tooru", "Prévient quand le serveur lui-même a disparu.", "Speaks up when the server itself has vanished."),
  v("giorno", "Giorno Giovanna", "Les petits jeux.", "The mini games."),
  v("makoto", "Makoto Niijima", "Le bilan de la semaine sur GitHub.", "The week's GitHub report."),
  v("joseph", "Joseph Joestar", "Annonce les épisodes à leur sortie.", "Announces episodes as they come out."),
  v("koichi", "Koichi Hirose", "Un rappel, à l'heure dite.", "A reminder, right on time."),
  v("l", "L", "Les livres et les romans.", "Books and novels."),
  v("edward", "Edward Elric", "Mon niveau, et mon Stand.", "My level, and my Stand."),
  v("speedwagon", "Speedwagon", "Le bilan du dimanche soir.", "The Sunday evening report."),
  v("yasuho", "Yasuho Hirose", "Reçoit toutes les commandes et les transmet.", "Takes every command and passes it on."),
];

const banniere = (x: Voix, l: Langue) =>
  image(`/img/maison/anim/${x.id}.svg`, `${x.nom}. ${x.role[l]}`, 860, 200, "banniere-perso");

export function signature(l: Langue): HTMLElement {
  const scene = el("div", "maison-scene");
  const role = el("p", "maison-role");
  const mur = el("div", "maison-mur");
  let i = 0;
  let touche = false;

  function montrer(j: number): void {
    i = (j + VOIX.length) % VOIX.length;
    const b = banniere(VOIX[i], l);
    b.loading = "eager";
    scene.replaceChildren(b);
    role.textContent = VOIX[i].role[l];
    [...mur.children].forEach((n, k) => n.setAttribute("aria-pressed", String(k === i)));
  }
  VOIX.forEach((x, j) => {
    const b = bouton("", "maison-visage", () => {
      touche = true;
      montrer(j);
    });
    b.append(image(`/img/maison/visages/${x.id}.webp`, x.nom, 144, 144));
    b.title = x.nom;
    mur.append(b);
  });
  montrer(0);
  // Les personnages defilent seuls, jusqu'a ce qu'on en choisisse un.
  if (!calme()) chaque(5200, () => { if (!touche) montrer(i + 1); });

  return bloc("section", "signature maison-signature",
    el("h2", undefined, dire(l, "Choisis qui te parle", "Pick who talks to you")),
    scene, role, mur);
}

/** Deux files de bannieres qui se croisent, pour l'accueil. */
export function defile(l: Langue): HTMLElement {
  const rang = (liste: Voix[], classe: string) => {
    const piste = el("div", "defile-piste");
    for (const x of liste) piste.append(banniere(x, l));
    // Le second passage, pour boucler sans trou : muet aux lecteurs d'ecran.
    for (const x of liste) {
      const b = banniere(x, l);
      b.alt = "";
      piste.append(b);
    }
    return bloc("div", `defile-rang ${classe}`, piste);
  };
  return bloc("div", "defile", rang(VOIX.slice(0, 6), "aller"), rang(VOIX.slice(6, 12), "retour"));
}

export function galerie(l: Langue): HTMLElement {
  const etape = (t: Bi, d: Bi, classe = "") =>
    bloc("li", classe, el("strong", undefined, t[l]), el("span", undefined, d[l]));
  const flux = el("ol", "maison-flux");
  flux.append(
    etape({ fr: "Je demande", en: "I ask" }, { fr: "Une commande sur Discord, depuis n'importe où.", en: "A Discord command, from anywhere." }),
    etape({ fr: "Yasuho note", en: "Yasuho writes it down" }, { fr: "Elle dépose un billet. Elle ne touche jamais à la machine.", en: "She leaves a note. She never touches the machine." }),
    etape({ fr: "Le portier lit", en: "The doorman reads" }, { fr: "Un seul script, cinq billets connus. Le reste part à la poubelle.", en: "A single script, five known notes. The rest goes in the bin." }, "portier"),
    etape({ fr: "Ça se fait", en: "It happens" }, { fr: "Et le personnage concerné vient me le dire.", en: "And the right character comes to tell me." }));

  return bloc("section", "galerie",
    el("h2", undefined, dire(l, "Comment un bot agit sans avoir les clés", "How a bot acts without the keys")),
    flux,
    bloc("figure", "maison-grafana",
      image("/img/maison/grafana.webp", dire(l, "Tableau de bord Grafana du serveur : charge, mémoire, température", "The server's Grafana dashboard: load, memory, temperature"), 1800, 578),
      el("figcaption", undefined, dire(l,
        "Derrière les personnages, les courbes : Prometheus relève, Grafana dessine.",
        "Behind the characters, the curves: Prometheus collects, Grafana draws."))));
}
