// La page contact : l'adresse a copier, une discussion qui prepare le mail,
// et les autres liens.

import { CV, LIENS, MAIL, type Bi, type Langue } from "../contenu/donnees";
import { bloc, bouton, chaque, dire, el, lien, reveler, surSortie } from "../ui";
import { discussion } from "./contact-discussion";

/* --------------------------------------------------- l'heure */

const heure = new Intl.DateTimeFormat("fr-FR", { timeZone: "Europe/Paris", hour: "2-digit", minute: "2-digit" });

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
  const la = el("p", "contact-ici", ici(l));
  chaque(5000, () => { la.textContent = ici(l); });
  const cv = lien(CV[l], dire(l, "Mon CV en PDF", "My CV as a PDF"), "btn");
  cv.target = "_blank";

  return bloc("section", "section page-simple contact-page",
    bloc("div", "contact-haut",
      el("h1", "titre-page", "Contact"),
      bloc("div", "", el("p", "intro", dire(l,
        "Le plus simple reste le mail. Clique sur l'adresse, elle est copiée.",
        "Email is the simplest. Click the address to copy it.")), la)),
    adresse(l),
    bloc("div", "contact-duo", discussion(l),
      bloc("div", "contact-cote",
        el("h2", undefined, dire(l, "Ailleurs", "Elsewhere")), ailleurs(l),
        bloc("div", "contact-presse",
          el("p", undefined, dire(l, "Tu recrutes et tu es pressé ?", "Hiring, and in a hurry?")),
          bloc("div", "actions",
            lien("/recruteur", dire(l, "Moi en 30 secondes", "Me in 30 seconds"), "btn btn-plein"), cv)))));
}
