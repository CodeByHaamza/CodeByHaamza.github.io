// SocialFlow : la messagerie, et ce que la page fait derriere. Comme dans
// messages.js, elle demande du neuf toutes les 2,5 secondes, se tait quand
// on ne la regarde pas, et rattrape tout des qu'on revient.

import type { Langue } from "../contenu/donnees";
import { bloc, bouton, chaque, dire, el } from "../ui";

const CADENCE = 2500;

export function signature(l: Langue): HTMLElement {
  const REPLIQUES = l === "fr" ? [
    "Regarde, j'arrive sans que tu recharges la page.",
    "La modération est finie, on peut bloquer les relous.",
    "Essaie de regarder ailleurs, pour voir.",
    "Tu as relu ma branche ?",
    "Promis, les mots de passe sont chiffrés.",
    "On rend ça vendredi, non ?",
  ] : [
    "Look, I show up without you reloading the page.",
    "Moderation is done, we can block the trolls.",
    "Try looking away, just to see.",
    "Did you review my branch?",
    "Promise, the passwords are hashed.",
    "We hand this in on Friday, right?",
  ];
  let suivante = 0;
  /** Ce que le serveur garde tant que la page n'a rien demande. */
  const attente: string[] = [];
  let regarde = true;

  const fil = el("div", "flux-messages");
  fil.setAttribute("role", "log");
  fil.setAttribute("aria-label", dire(l, "La conversation", "The conversation"));
  const bulle = (texte: string, classe: string) => {
    fil.append(el("p", `bulle ${classe}`, texte));
    while (fil.children.length > 9) fil.firstElementChild!.remove();
    fil.scrollTop = fil.scrollHeight;
  };

  const champ = el("input", "flux-champ");
  champ.type = "text";
  champ.maxLength = 120;
  champ.placeholder = dire(l, "Écris un message", "Write a message");
  champ.setAttribute("aria-label", champ.placeholder);
  const envoi = el("button", "btn btn-plein", dire(l, "Envoyer", "Send"));
  envoi.type = "submit";
  const formulaire = bloc("form", "flux-saisie", champ, envoi);

  const reseau = el("ol", "flux-reseau");
  reseau.setAttribute("aria-hidden", "true");
  const tracer = (verbe: string, detail: string, classe: string) => {
    reseau.prepend(bloc("li", classe, el("b", undefined, verbe), el("span", undefined, detail)));
    while (reseau.children.length > 6) reseau.lastElementChild!.remove();
  };

  function demander(): void {
    const recus = attente.splice(0);
    for (const m of recus) bulle(m, "eux");
    if (recus.length) tracer("GET", dire(l, `${recus.length} nouveau${recus.length > 1 ? "x" : ""}`, `${recus.length} new`), "plein");
    else tracer("GET", dire(l, "rien de neuf", "nothing new"), "");
  }

  formulaire.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const texte = champ.value.trim();
    if (!texte) return;
    champ.value = "";
    bulle(texte, "moi");
    tracer("POST", dire(l, "message envoyé", "message sent"), "envoi");
    attente.push(REPLIQUES[suivante++ % REPLIQUES.length]);
  });

  const oeil = el("span", "flux-oeil");
  oeil.setAttribute("aria-hidden", "true");
  const etat = el("p", "flux-etat");
  etat.setAttribute("role", "status");
  const poser = () => {
    oeil.classList.toggle("ferme", !regarde);
    moniteur.classList.toggle("muet", !regarde);
    etat.textContent = regarde
      ? dire(l, "Tu regardes : elle demande du neuf toutes les 2,5 secondes.", "You are looking: it asks for news every 2.5 seconds.")
      : dire(l, "Tu ne regardes plus : elle se tait.", "You looked away: it goes quiet.");
    ailleurs.textContent = regarde ? dire(l, "Regarder ailleurs", "Look away") : dire(l, "Revenir", "Come back");
  };
  const ailleurs = bouton("", "btn", () => {
    regarde = !regarde;
    poser();
    if (regarde) demander();
  });
  const moniteur = bloc("div", "flux-moniteur",
    el("h3", undefined, dire(l, "Ce que fait la page", "What the page is doing")),
    bloc("div", "flux-regard", oeil, etat), ailleurs, reseau);

  chaque(CADENCE, () => { if (regarde) demander(); });
  chaque(7000, () => { if (attente.length < 4) attente.push(REPLIQUES[suivante++ % REPLIQUES.length]); });

  bulle(dire(l, "Vous avez pris un framework ?", "Did you use a framework?"), "eux");
  bulle(dire(l, "Non, l'architecture est de nous.", "No, the architecture is ours."), "moi");
  bulle(dire(l, "Et la messagerie ?", "And the chat?"), "eux");
  bulle(dire(l, "Essaie, elle est en dessous.", "Try it, it is right below."), "moi");
  tracer("GET", dire(l, "4 messages", "4 messages"), "plein");
  poser();

  return bloc("section", "signature flux",
    el("h2", undefined, dire(l, "Une page qui se tait quand on ne la regarde pas", "A page that goes quiet when nobody is looking")),
    bloc("div", "flux-duo", bloc("div", "flux-chat", fil, formulaire), moniteur));
}
