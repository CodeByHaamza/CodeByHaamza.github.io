// La page contact : une lettre a remplir. Rien ne part d'ici, le bouton ouvre
// la messagerie du visiteur avec l'objet et le texte deja ecrits.

import { CV, LIENS, MAIL, type Bi, type Langue } from "../contenu/donnees";
import { bloc, bouton, calme, chaque, dire, el, lien, reveler, surSortie } from "../ui";

/* ------------------------------------------------- les modeles */

interface Modele { nom: Bi; objet: Bi; texte: Bi }

const MODELES: Modele[] = [
  {
    nom: { fr: "Je recrute", en: "I'm hiring" },
    objet: { fr: "Une proposition", en: "An offer" },
    texte: {
      fr: "Bonjour Hamza,\n\nJe suis … chez …\nOn cherche quelqu'un pour …\n\nOn peut se parler quand ?\n",
      en: "Hi Hamza,\n\nI'm … at …\nWe are looking for someone to …\n\nWhen can we talk?\n",
    },
  },
  {
    nom: { fr: "J'ai un projet", en: "I have a project" },
    objet: { fr: "Une idée de projet", en: "A project idea" },
    texte: {
      fr: "Salut Hamza,\n\nJ'ai une idée : …\nCe qui existe déjà : …\nCe qu'il me manque : …\n",
      en: "Hi Hamza,\n\nI have an idea: …\nWhat already exists: …\nWhat is missing: …\n",
    },
  },
  {
    nom: { fr: "Parler JoJo", en: "Talk JoJo" },
    objet: { fr: "Steel Ball Run, meilleure partie ?", en: "Steel Ball Run, the best part?" },
    texte: {
      fr: "Salut Hamza,\n\nTu écris que Steel Ball Run est la meilleure partie, pas de débat.\nJustement, débat :\n\n…\n",
      en: "Hi Hamza,\n\nYou wrote that Steel Ball Run is the best part, no debate.\nWell, debate:\n\n…\n",
    },
  },
  {
    nom: { fr: "Un bug sur le site", en: "A bug on the site" },
    objet: { fr: "Un bug sur ton portfolio", en: "A bug on your portfolio" },
    texte: {
      fr: "Salut Hamza,\n\nPage : …\nCe que j'ai fait : …\nCe que j'ai vu : …\n",
      en: "Hi Hamza,\n\nPage: …\nWhat I did: …\nWhat I saw: …\n",
    },
  },
];

/* --------------------------------------------------- l'heure */

const heure = new Intl.DateTimeFormat("fr-FR", { timeZone: "Europe/Paris", hour: "2-digit", minute: "2-digit" });
const jour = new Intl.DateTimeFormat("fr-FR", { timeZone: "Europe/Paris", day: "2-digit", month: "2-digit", year: "2-digit" });

/** Le cachet de la poste, a l'heure d'ici. */
function cachet(): { n: HTMLElement; maj: () => void } {
  const h = el("strong"), j = el("span");
  const n = bloc("div", "cachet", el("span", undefined, "NICE"), h, j);
  n.setAttribute("aria-hidden", "true");
  return { n, maj: () => { h.textContent = heure.format(new Date()); j.textContent = jour.format(new Date()); } };
}

function ici(l: Langue): string {
  const h = Number(heure.format(new Date()).slice(0, 2));
  const moment = h < 6 ? dire(l, "il fait nuit", "it is night")
    : h < 12 ? dire(l, "c'est le matin", "it is morning")
      : h < 18 ? dire(l, "c'est l'après-midi", "it is afternoon")
        : dire(l, "c'est le soir", "it is evening");
  return dire(l, `Ici il est ${heure.format(new Date())}, ${moment}.`, `It is ${heure.format(new Date())} here, ${moment}.`);
}

/* -------------------------------------------------- l'adresse */

function adresse(l: Langue): HTMLElement {
  const etat = el("span", "adresse-etat", dire(l, "Copier", "Copy"));
  const dit = el("span", "moi-lu");
  dit.setAttribute("role", "status");
  let minuterie = 0;
  const b = bouton("", "adresse", () => {
    void navigator.clipboard.writeText(MAIL).then(() => {
      etat.textContent = dire(l, "Copié", "Copied");
      dit.textContent = dire(l, "Adresse copiée", "Address copied");
      b.classList.remove("copie");
      void b.offsetWidth;
      b.classList.add("copie");
      window.clearTimeout(minuterie);
      minuterie = window.setTimeout(() => {
        etat.textContent = dire(l, "Copier", "Copy");
        dit.textContent = "";
        b.classList.remove("copie");
      }, 2200);
    }, () => {
      // Presse-papiers refuse : on selectionne, il reste Ctrl+C.
      window.getSelection()?.selectAllChildren(mot);
    });
  });
  const mot = el("span", "adresse-mot");
  mot.setAttribute("aria-hidden", "true");
  // Une adresse se coupe a l'arobase, jamais au milieu d'un mot.
  let i = 0;
  for (const part of MAIL.split(/(?=@)/)) {
    const m = el("b");
    for (const c of part) {
      const s = el("span", undefined, c);
      s.style.setProperty("--i", String(i++));
      m.append(s);
    }
    mot.append(m);
  }
  b.setAttribute("aria-label", dire(l, `Copier l'adresse ${MAIL}`, `Copy the address ${MAIL}`));
  b.append(mot, etat);
  surSortie(() => window.clearTimeout(minuterie));
  return bloc("div", "adresse-cadre", b, dit);
}

/* --------------------------------------------------- la lettre */

function lettre(l: Langue, timbre: HTMLElement): HTMLElement {
  let frappe = 0, depart = 0;
  let modele = -1;

  const objet = el("input", "lettre-objet");
  objet.id = "objet";
  objet.type = "text";
  objet.maxLength = 120;
  const texte = el("textarea", "lettre-texte");
  texte.id = "texte";
  texte.rows = 9;
  texte.maxLength = 1500;
  const champ = (id: string, nom: string, n: HTMLElement) => {
    const e = el("label", "lettre-nom", nom);
    e.htmlFor = id;
    return bloc("div", "lettre-champ", e, n);
  };

  const choix = el("div", "lettre-choix");
  choix.setAttribute("role", "group");
  choix.setAttribute("aria-label", dire(l, "Le sujet", "The subject"));

  /** Remplit la lettre, comme si quelqu'un l'ecrivait. */
  function choisir(k: number, vite = false): void {
    window.clearInterval(frappe);
    modele = k;
    [...choix.children].forEach((b, i) => b.setAttribute("aria-pressed", String(i === k)));
    const m = MODELES[k];
    objet.value = m.objet[l];
    const but = m.texte[l];
    if (vite || calme()) { texte.value = but; return; }
    let n = 0;
    texte.value = "";
    frappe = window.setInterval(() => {
      n += 2;
      texte.value = but.slice(0, n);
      if (n >= but.length) window.clearInterval(frappe);
    }, 18);
  }
  MODELES.forEach((m, i) => choix.append(bouton(m.nom[l], "lettre-modele", () => choisir(i))));
  // Des qu'on ecrit soi-meme, la frappe automatique s'arrete.
  for (const n of [objet, texte]) {
    n.addEventListener("focus", () => {
      if (frappe && modele >= 0 && texte.value !== MODELES[modele].texte[l]) texte.value = MODELES[modele].texte[l];
      window.clearInterval(frappe);
      frappe = 0;
    });
  }

  const envoi = el("button", "btn lettre-envoi", dire(l, "Ouvrir dans ma messagerie", "Open in my mail app"));
  envoi.type = "submit";
  const papier = bloc("form", "lettre-papier",
    bloc("div", "lettre-haut", champ("objet", dire(l, "Objet", "Subject"), objet), timbre),
    champ("texte", "Message", texte), envoi);

  const rabat = el("span", "enveloppe-rabat"), devant = el("span", "enveloppe-devant");
  const enveloppe = bloc("div", "enveloppe", el("span", "enveloppe-dos"), rabat, devant);
  enveloppe.setAttribute("aria-hidden", "true");
  const zone = bloc("div", "lettre-zone", papier, enveloppe);

  papier.addEventListener("submit", (e) => {
    e.preventDefault();
    window.clearTimeout(depart);
    // Le texte final, meme si la frappe n'avait pas fini.
    if (frappe && modele >= 0 && MODELES[modele].texte[l].startsWith(texte.value)) texte.value = MODELES[modele].texte[l];
    window.clearInterval(frappe);
    const url = `mailto:${MAIL}?subject=${encodeURIComponent(objet.value)}&body=${encodeURIComponent(texte.value.replace(/\n/g, "\r\n"))}`;
    if (calme()) { location.href = url; return; }
    zone.classList.remove("part");
    void zone.offsetWidth;
    zone.classList.add("part");
    depart = window.setTimeout(() => {
      location.href = url;
      depart = window.setTimeout(() => zone.classList.remove("part"), 1500);
    }, 1250);
  });
  surSortie(() => { window.clearInterval(frappe); window.clearTimeout(depart); });
  choisir(1, true);

  return bloc("div", "lettre",
    el("h2", undefined, dire(l, "Une lettre déjà commencée", "A letter, already started")), choix, zone,
    el("p", "note", dire(l,
      "Rien ne part d'ici : le bouton ouvre ta messagerie, avec la lettre déjà écrite.",
      "Nothing is sent from here: the button opens your mail app, with the letter already written.")));
}

/* ----------------------------------------------- les autres liens */

const AILLEURS: Record<string, { c: string; mot: Bi }> = {
  GitHub: { c: "#f0f3f6", mot: { fr: "Mon code, et celui que j'écris avec d'autres.", en: "My code, and the code I write with others." } },
  LinkedIn: { c: "#0a66c2", mot: { fr: "Le parcours, version cravate.", en: "The same path, with a tie on." } },
  Discord: { c: "#5865f2", mot: { fr: "Pour parler Persona, JoJo ou serveurs.", en: "To talk Persona, JoJo or servers." } },
  Steam: { c: "#66c0f4", mot: { fr: "Elden Ring, Persona 5 Royal, et le reste.", en: "Elden Ring, Persona 5 Royal, and the rest." } },
};

function ailleurs(l: Langue): HTMLElement {
  const g = el("div", "ailleurs");
  LIENS.filter((x) => AILLEURS[x.nom]).forEach((x, i) => {
    const { c, mot } = AILLEURS[x.nom];
    const a = lien(x.url, "", "ailleurs-carte");
    a.style.setProperty("--c", c);
    a.dataset.nom = x.nom;
    const logo = el("span", "ailleurs-logo");
    logo.style.setProperty("--logo", `url("/img/logos/${x.nom.toLowerCase()}-plein.svg")`);
    a.append(logo, el("strong", undefined, x.nom), el("span", "ailleurs-mot", mot[l]));
    g.append(reveler(a, i));
  });
  return g;
}

/* ------------------------------------------------------ la page */

export function pageContact(l: Langue): HTMLElement {
  const { n: timbre, maj } = cachet();
  const la = el("p", "contact-ici", ici(l));
  maj();
  chaque(5000, () => { maj(); la.textContent = ici(l); });
  const cv = lien(CV[l], dire(l, "Mon CV en PDF", "My CV as a PDF"), "btn");
  cv.target = "_blank";

  return bloc("section", "section page-simple contact-page",
    bloc("div", "contact-haut",
      el("h1", "titre-page", "Contact"),
      bloc("div", "", el("p", "intro", dire(l,
        "Le plus simple reste le mail. Clique sur l'adresse, elle est copiée.",
        "Email is the simplest. Click the address to copy it.")), la)),
    adresse(l),
    bloc("div", "contact-duo", lettre(l, timbre),
      bloc("div", "contact-cote",
        el("h2", undefined, dire(l, "Ailleurs", "Elsewhere")), ailleurs(l),
        bloc("div", "contact-presse",
          el("p", undefined, dire(l, "Tu recrutes et tu es pressé ?", "Hiring, and in a hurry?")),
          bloc("div", "actions",
            lien("/recruteur", dire(l, "Moi en 30 secondes", "Me in 30 seconds"), "btn btn-plein"), cv)))));
}
