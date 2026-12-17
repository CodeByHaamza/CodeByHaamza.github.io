// Le contact en discussion : trois questions, et le mail s'ecrit tout seul.
// Rien ne part d'ici : a la fin, le visiteur ouvre sa messagerie.

import { MAIL, type Bi, type Langue } from "../contenu/donnees";
import { bloc, bouton, calme, dire, el, image, surSortie } from "../ui";

/* ------------------------------------------------- le scenario */

interface Sujet {
  nom: Bi; objet: Bi;
  /** Ce que Hamza repond, et l'exemple dans le champ. */
  question: Bi[]; exemple: Bi;
  /** Le mail, avec ce que le visiteur a ecrit. */
  mail: (x: string) => Bi;
}

const SUJETS: Sujet[] = [
  {
    nom: { fr: "Je recrute", en: "I'm hiring" },
    objet: { fr: "Une proposition", en: "An offer" },
    question: [{ fr: "Ah, ça m'intéresse.", en: "Oh, I'm listening." }, { fr: "Tu es chez qui, et c'est pour faire quoi ?", en: "Who do you work for, and what is the job?" }],
    exemple: { fr: "Je suis chez… on cherche quelqu'un pour…", en: "I'm at… we need someone to…" },
    mail: (x) => ({ fr: `Bonjour Hamza,\n\n${x}\n\nOn peut se parler quand ?`, en: `Hi Hamza,\n\n${x}\n\nWhen can we talk?` }),
  },
  {
    nom: { fr: "J'ai un projet", en: "I have a project" },
    objet: { fr: "Une idée de projet", en: "A project idea" },
    question: [{ fr: "Vas-y, raconte.", en: "Go on, tell me." }, { fr: "C'est quoi, et il en est où ?", en: "What is it, and how far along?" }],
    exemple: { fr: "L'idée, c'est… pour l'instant j'ai…", en: "The idea is… so far I have…" },
    mail: (x) => ({ fr: `Salut Hamza,\n\nJ'ai un projet :\n${x}\n\nÇa te parle ?`, en: `Hi Hamza,\n\nI have a project:\n${x}\n\nInterested?` }),
  },
  {
    nom: { fr: "Parler JoJo", en: "Talk JoJo" },
    objet: { fr: "Steel Ball Run, meilleure partie ?", en: "Steel Ball Run, the best part?" },
    question: [{ fr: "Attention à ta réponse.", en: "Careful with this one." }, { fr: "Ta partie préférée ?", en: "Your favourite part?" }],
    exemple: { fr: "", en: "" },
    mail: (x) => ({ fr: `Salut Hamza,\n\n${x}\n\nOn en parle ?`, en: `Hi Hamza,\n\n${x}\n\nLet's talk about it?` }),
  },
  {
    nom: { fr: "Un bug sur le site", en: "A bug on the site" },
    objet: { fr: "Un bug sur ton portfolio", en: "A bug on your portfolio" },
    question: [{ fr: "Aïe.", en: "Ouch." }, { fr: "Sur quelle page, et tu as vu quoi ?", en: "Which page, and what did you see?" }],
    exemple: { fr: "Sur la page… quand je clique sur…", en: "On the page… when I click on…" },
    mail: (x) => ({ fr: `Salut Hamza,\n\nJ'ai trouvé un bug sur ton site :\n${x}`, en: `Hi Hamza,\n\nI found a bug on your site:\n${x}` }),
  },
];
const JOJO = 2;

/** Les parties, et ce que j'en pense. */
const PARTIES: { nom: string; avis: Bi }[] = [
  { nom: "Phantom Blood", avis: { fr: "Un classique. J'ai les cinq tomes.", en: "A classic. I own all five volumes." } },
  { nom: "Battle Tendency", avis: { fr: "Joseph, forcément.", en: "Joseph, of course." } },
  { nom: "Stardust Crusaders", avis: { fr: "Ora ora. Les seize tomes sont sur mon étagère.", en: "Ora ora. All sixteen volumes are on my shelf." } },
  { nom: "Diamond is Unbreakable", avis: { fr: "Pour Kira, je comprends.", en: "Because of Kira, I get it." } },
  { nom: "Golden Wind", avis: { fr: "Toi aussi tu as un rêve.", en: "So you have a dream too." } },
  { nom: "Stone Ocean", avis: { fr: "Cette fin. On en parle quand tu veux.", en: "That ending. Any time you want." } },
  { nom: "Steel Ball Run", avis: { fr: "Voilà. On va bien s'entendre.", en: "There we go. We'll get along." } },
  { nom: "JoJolion", avis: { fr: "Courageux. Je respecte.", en: "Brave. I respect that." } },
  { nom: "The JOJOLands", avis: { fr: "Pas encore finie, et déjà ta préférée ?", en: "Not even finished, and already your favourite?" } },
];

/* ---------------------------------------------- les messageries */

const enc = encodeURIComponent;
const PORTES: { nom: Bi; url: (o: string, t: string) => string }[] = [
  { nom: pareil("Gmail"), url: (o, t) => `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(MAIL)}&su=${enc(o)}&body=${enc(t)}` },
  { nom: pareil("Outlook"), url: (o, t) => `https://outlook.live.com/mail/0/deeplink/compose?to=${enc(MAIL)}&subject=${enc(o)}&body=${enc(t)}` },
  { nom: { fr: "Mon appli de mail", en: "My mail app" }, url: (o, t) => `mailto:${MAIL}?subject=${enc(o)}&body=${enc(t.replace(/\n/g, "\r\n"))}` },
];
function pareil(x: string): Bi { return { fr: x, en: x }; }

/* ------------------------------------------------ la discussion */

export function discussion(l: Langue): HTMLElement {
  const fil = el("div", "fil");
  fil.setAttribute("role", "log");
  fil.setAttribute("aria-label", dire(l, "La discussion", "The conversation"));
  fil.tabIndex = 0;
  const reponse = el("div", "fil-reponse");
  const cadre = bloc("div", "discussion", fil, reponse);

  // Une partie = une discussion. Recommencer en ouvre une autre, et tout ce
  // qui attendait encore dans l'ancienne est ignore.
  let partie = 0;
  const minuteries = new Set<number>();
  const attendre = (ms: number): Promise<void> => new Promise((ok) => {
    if (calme()) { ok(); return; }
    const id = window.setTimeout(() => { minuteries.delete(id); ok(); }, ms);
    minuteries.add(id);
  });
  surSortie(() => { partie++; minuteries.forEach((x) => window.clearTimeout(x)); });

  const descendre = () => fil.scrollTo({ top: fil.scrollHeight, behavior: calme() ? "auto" : "smooth" });

  function bulle(texte: string, deMoi: boolean): HTMLElement {
    const qui = el("span", "moi-lu", deMoi ? "Hamza : " : dire(l, "Toi : ", "You: "));
    const b = bloc("div", "replique", el("p", undefined, texte));
    b.prepend(qui);
    const n = bloc("div", deMoi ? "dit" : "dit toi", deMoi ? bloc("span", "dit-tete", image("/img/moi/studio-2.webp", "", 864, 1152)) : null, b);
    fil.append(n);
    descendre();
    return n;
  }

  /** Hamza ecrit, puis parle. Faux si la discussion a recommence entre-temps. */
  async function parler(textes: string[]): Promise<boolean> {
    const p = partie;
    for (const t of textes) {
      if (!calme()) {
        const points = bloc("div", "dit ecrit", bloc("span", "dit-tete", image("/img/moi/studio-2.webp", "", 864, 1152)),
          bloc("div", "replique", el("i"), el("i"), el("i")));
        points.setAttribute("aria-hidden", "true");
        fil.append(points);
        descendre();
        await attendre(420 + Math.min(t.length * 16, 800));
        points.remove();
      }
      if (p !== partie) return false;
      bulle(t, true);
      await attendre(180);
      if (p !== partie) return false;
    }
    return true;
  }

  /** Change la zone de reponse ; le clavier suit si le visiteur y etait deja. */
  function proposer(...quoi: HTMLElement[]): void {
    const dedans = engage;
    reponse.replaceChildren(...quoi);
    descendre();
    if (dedans) reponse.querySelector<HTMLElement>("textarea, input, button, a")?.focus({ preventScroll: true });
  }
  let engage = false;

  function choix(noms: string[], nom: string, au: (i: number) => void, classe = ""): HTMLElement {
    const g = bloc("div", `fil-choix ${classe}`.trim(), ...noms.map((x, i) => {
      const b = bouton(x, "fil-bouton", () => { engage = true; reponse.replaceChildren(); au(i); });
      b.style.setProperty("--i", String(i));
      return b;
    }));
    g.setAttribute("role", "group");
    g.setAttribute("aria-label", nom);
    return g;
  }

  function saisie(nom: string, exemple: string, long: boolean, au: (x: string) => void): HTMLElement {
    const champ = long ? el("textarea", "fil-champ") : el("input", "fil-champ");
    champ.placeholder = exemple;
    champ.maxLength = long ? 900 : 60;
    champ.setAttribute("aria-label", nom);
    if (champ instanceof HTMLTextAreaElement) champ.rows = 2;
    else champ.autocomplete = "given-name";
    const ok = el("button", "fil-envoi", dire(l, "Répondre", "Reply"));
    ok.type = "submit";
    const f = bloc("form", "fil-saisie", champ, ok);
    const partir = () => {
      const x = champ.value.trim();
      if (!x) { champ.focus(); return; }
      engage = true;
      reponse.replaceChildren();
      au(x);
    };
    f.addEventListener("submit", (e) => { e.preventDefault(); partir(); });
    // Entree envoie, Maj + Entree va a la ligne, comme dans une messagerie.
    champ.addEventListener("keydown", (e) => {
      const k = e as KeyboardEvent;
      if (k.key === "Enter" && !k.shiftKey && !k.isComposing) { k.preventDefault(); partir(); }
    });
    return f;
  }

  /* ---- les etapes */

  async function debut(): Promise<void> {
    if (!(await parler([dire(l, "Salut !", "Hi!"), dire(l, "Tu viens pour quoi ?", "What brings you here?")]))) return;
    proposer(choix(SUJETS.map((s) => s.nom[l]), dire(l, "Le sujet", "The subject"), (i) => void question(i)));
  }

  async function question(i: number): Promise<void> {
    const s = SUJETS[i];
    bulle(s.nom[l], false);
    await attendre(250);
    if (!(await parler(s.question.map((q) => q[l])))) return;
    if (i === JOJO) {
      proposer(choix(PARTIES.map((p, k) => `${k + 1}. ${p.nom}`), dire(l, "Ta partie préférée", "Your favourite part"), (k) => {
        const p = PARTIES[k];
        bulle(p.nom, false);
        void prenom(s, dire(l, `Pour moi, la meilleure partie c'est ${p.nom}.`, `To me, the best part is ${p.nom}.`), p.avis[l]);
      }, "serre"));
      return;
    }
    proposer(saisie(s.question[1][l], s.exemple[l], true, (x) => { bulle(x, false); void prenom(s, x); }));
  }

  async function prenom(s: Sujet, x: string, avis?: string): Promise<void> {
    await attendre(250);
    if (!(await parler([avis ?? dire(l, "Noté.", "Got it."), dire(l, "Et toi, c'est quoi ton prénom ?", "And what's your name?")]))) return;
    proposer(saisie(dire(l, "Ton prénom", "Your first name"), dire(l, "Ton prénom", "Your first name"), false, (nom) => {
      bulle(nom, false);
      void fin(s, x, nom);
    }));
  }

  async function fin(s: Sujet, x: string, nom: string): Promise<void> {
    await attendre(250);
    if (!(await parler([dire(l, `Merci ${nom}. Ton mail est prêt, tu peux encore le changer.`, `Thanks ${nom}. Your email is ready, you can still edit it.`)]))) return;
    const objet = s.objet[l];
    const texte = el("textarea", "courrier-texte");
    texte.value = `${s.mail(x)[l]}\n\n${nom}`;
    texte.maxLength = 1500;
    texte.setAttribute("aria-label", dire(l, "Le texte du mail", "The text of the email"));
    const carte = bloc("div", "courrier",
      bloc("p", "courrier-objet", el("span", undefined, dire(l, "Objet", "Subject")), el("strong", undefined, objet)), texte);
    fil.append(carte);
    const taille = () => { texte.style.height = "auto"; texte.style.height = `${texte.scrollHeight}px`; };
    taille();

    const liens = PORTES.map((p, i) => {
      const a = el("a", "fil-bouton", p.nom[l]);
      a.style.setProperty("--i", String(i));
      const maj = () => { a.href = p.url(objet, texte.value); };
      maj();
      texte.addEventListener("input", maj);
      if (!p.url("", "").startsWith("mailto")) { a.target = "_blank"; a.rel = "noopener"; }
      return a;
    });
    // Sur un telephone, l'appli de mail vient en premier.
    if (window.matchMedia("(pointer: coarse)").matches) liens.unshift(liens.pop()!);
    texte.addEventListener("input", taille);
    const copier = bouton(dire(l, "Copier le texte", "Copy the text"), "fil-bouton", () => {
      void navigator.clipboard.writeText(texte.value).then(
        () => { copier.textContent = dire(l, "Copié", "Copied"); },
        () => { texte.focus(); texte.select(); });
    });
    copier.style.setProperty("--i", "3");
    const g = bloc("div", "fil-choix", ...liens, copier);
    g.setAttribute("role", "group");
    g.setAttribute("aria-label", dire(l, "Envoyer avec", "Send with"));
    proposer(g, bouton(dire(l, "Recommencer", "Start again"), "fil-encore", () => { engage = true; ouvrir(); }));
  }

  function ouvrir(): void {
    partie++;
    minuteries.forEach((x) => window.clearTimeout(x));
    minuteries.clear();
    fil.replaceChildren();
    reponse.replaceChildren();
    void debut();
  }

  // Ca commence quand on la voit, pas avant.
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    ouvrir();
  }, { threshold: 0.2 });
  io.observe(cadre);
  surSortie(() => io.disconnect());

  return bloc("div", "discussion-cadre",
    el("h2", undefined, dire(l, "Trois questions et ton mail est prêt", "Three questions and your email is ready")), cadre,
    el("p", "note", dire(l,
      "Les réponses sont automatiques. Rien ne part d'ici : c'est toi qui envoies, depuis ta messagerie.",
      "The replies are automatic. Nothing is sent from here: you send it, from your own mailbox.")));
}
