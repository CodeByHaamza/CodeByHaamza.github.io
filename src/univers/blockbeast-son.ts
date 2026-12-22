// Les bruitages de BlockBeast, sortis des memes formules que dans
// client/.../Sound.java : aucun fichier audio. `t` est en secondes.

const note = (f: number, t: number): number => Math.sin(2 * Math.PI * f * t);
const chute = (t: number, v: number): number => Math.exp(-v * t);
const bruit = (): number => Math.random() * 2 - 1;
const cloche = (f: number, t: number, debut: number): number => {
  const u = t - debut;
  return u < 0 ? 0 : (note(f, u) + 0.4 * note(f * 2.01, u) + 0.2 * note(f * 3.02, u)) * 0.5 * chute(u, 6);
};
const arpege = (t: number, ...notes: number[]): number =>
  notes.reduce((s, f, i) => s + cloche(f, t, i * 0.11), 0);

const SONS = {
  secousse: [0.35, (t) => bruit() * 0.35 * Math.abs(Math.sin(t * 60)) * chute(t, 6) + note(70, t) * 0.5 * chute(t, 6)],
  dechire: [0.55, (t) => bruit() * (t < 0.28 ? t * 3 : chute(t - 0.28, 14)) + note(90 + 900 * t, t) * 0.3 * chute(t, 5)],
  carte: [0.5, (t) => cloche(523, t, 0) + cloche(659, t, 0.07)],
  rare: [0.9, (t) => arpege(t * 1.3, 523, 659, 784, 1047)],
  epique: [1.6, (t) => arpege(t, 392, 494, 587, 784, 988) + note(98, t) * 0.35 * chute(t, 3)],
  coup: [0.16, (t) => bruit() * 0.55 * chute(t, 30) + note(150 - 400 * t, t) * 0.8 * chute(t, 20)],
  critique: [0.35, (t) => bruit() * 0.8 * chute(t, 18) + note(110 - 150 * t, t) * chute(t, 9)],
  victoire: [1.8, (t) => arpege(t, 523, 523, 659, 784, 659, 784, 1047) + note(131, t) * 0.25 * chute(t, 2)],
  defaite: [1.4, (t) => cloche(392, t, 0) + cloche(370, t, 0.22) + cloche(349, t, 0.44) + cloche(262, t, 0.66)],
  casse: [0.5, (t) => bruit() * 0.5 * chute(t, 9) + Math.sign(note(98, t)) * 0.25 * chute(t, 8)],
  forge: [0.7, (t) => cloche(1760, t, 0) * 0.7 + cloche(1760, t, 0.25) * 0.7],
} satisfies Record<string, [secondes: number, onde: (t: number) => number]>;
export type Son = keyof typeof SONS;

/** Muet au depart : `basculer` ouvre le son, au clic du visiteur. */
export function bruitages(): { jouer(s: Son): void; basculer(): boolean; fermer(): void } {
  let ctx: AudioContext | null = null;
  let ouvert = false;
  const prets = new Map<Son, AudioBuffer>();

  const preparer = (c: AudioContext, s: Son): AudioBuffer => {
    const [secondes, onde] = SONS[s];
    const b = c.createBuffer(1, Math.ceil(secondes * c.sampleRate), c.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) {
      const fin = Math.min(1, (d.length - i) / (c.sampleRate * 0.01));
      d[i] = Math.tanh(onde(i / c.sampleRate)) * fin * 0.28;
    }
    prets.set(s, b);
    return b;
  };
  return {
    jouer(s) {
      if (!ouvert || !ctx) return;
      const n = ctx.createBufferSource();
      n.buffer = prets.get(s) ?? preparer(ctx, s);
      n.connect(ctx.destination);
      n.start();
    },
    basculer() {
      ouvert = !ouvert;
      if (ouvert) {
        ctx ??= new AudioContext();
        void ctx.resume();
      }
      return ouvert;
    },
    fermer: () => void ctx?.close(),
  };
}
