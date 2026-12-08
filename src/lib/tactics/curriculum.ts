// The tactics path and the calculation ladders.
//
// How the path is built, and why:
// 1. Learn — one motif at a time (blocked practice), easier than your rating so most puzzles succeed. New skills are
//    acquired fastest when practice is focused and success is high (around 85%).
// 2. Mix — the motifs of the module shuffled, theme hidden, and after each puzzle you name the motif. Interleaving is
//    harder while practising but teaches you to tell the motifs apart: in a game nobody tells you which one it is.
// 3. Combine — puzzles in which two or more motifs work together, at your own rating.
// 4. Woodpecker — the whole module again, three cycles, each faster than the last: the patterns become automatic.
// Every miss also goes into a review queue with growing intervals (spaced retrieval), as with the endgame drills.

import { t, type MessageKey } from '../i18n';

export interface Motif {
  theme: string;
  name: string;
  /** What to look for, one line. */
  lookFor: string;
  /** Only in your own course (no Lichess theme): its puzzles come from the course alone. */
  course?: boolean;
}

export interface Module {
  id: string;
  title: string;
  lead: string;
  motifs: Motif[];
}

const tx = (key: string) => t(key as MessageKey);
/** A built-in motif: its name and hint in the app's language (messages/skills.ts). */
const m = (theme: string): Motif => ({
  theme,
  get name() {
    return tx(`motif.${theme}`);
  },
  get lookFor() {
    return tx(`motif.${theme}.look`);
  },
});

export const MODULES: Module[] = [
  {
    id: 'foundations',
    get title() {
      return tx('mod.foundations');
    },
    get lead() {
      return tx('mod.foundations.lead');
    },
    motifs: [
      m('hangingPiece'),
      m('fork'),
      m('pin'),
      m('skewer'),
      m('discoveredAttack'),
      m('trappedPiece'),
    ],
  },
  {
    id: 'king',
    get title() {
      return tx('mod.king');
    },
    get lead() {
      return tx('mod.king.lead');
    },
    motifs: [
      m('backRankMate'),
      m('mateIn2'),
      m('attackingF2F7'),
      m('exposedKing'),
      m('discoveredCheck'),
      m('doubleCheck'),
      m('sacrifice'),
    ],
  },
  {
    id: 'defenders',
    get title() {
      return tx('mod.defenders');
    },
    get lead() {
      return tx('mod.defenders.lead');
    },
    motifs: [
      m('capturingDefender'),
      m('deflection'),
      m('attraction'),
      m('interference'),
      m('clearance'),
      m('xRayAttack'),
    ],
  },
  {
    id: 'subtle',
    get title() {
      return tx('mod.subtle');
    },
    get lead() {
      return tx('mod.subtle.lead');
    },
    motifs: [
      m('intermezzo'),
      m('quietMove'),
      m('defensiveMove'),
      m('advancedPawn'),
    ],
  },
];

export const ALL_MOTIFS: Motif[] = MODULES.flatMap((mod) => mod.motifs);

// Motifs from your own courses that Lichess has no theme for (windmill, blocking…), added to a module.
let merged = MODULES;
let motifIndex = new Map(ALL_MOTIFS.map((x) => [x.theme, x]));

export function setTacticsExtra(extra: Record<string, Motif[]>) {
  // Object.create keeps the module's title and lead in the app's language (a spread would copy today's words).
  merged = MODULES.map((mod) => (extra[mod.id]?.length ? Object.assign(Object.create(mod) as Module, { motifs: [...mod.motifs, ...extra[mod.id]] }) : mod));
  motifIndex = new Map(merged.flatMap((mod) => mod.motifs).map((x) => [x.theme, x]));
}

/** The modules with your own motifs in them. */
export const modules = () => merged;
export const allMotifs = () => merged.flatMap((mod) => mod.motifs);
export const motifByTheme = (theme: string) => motifIndex.get(theme);

/** Themes that count as a tactical motif when deciding whether a puzzle combines several. */
export const COMBINATION_THEMES = new Set([
  ...ALL_MOTIFS.map((x) => x.theme),
  'discoveredCheck',
  'overloading',
  'mateIn3',
  'mateIn4',
  'smotheredMate',
  'promotion',
  'underPromotion',
]);

/** Sizes and difficulty of the phases. Rating offsets are added to your tactics rating when a set is made. */
export const PHASES = {
  learn: { size: 8, pass: 7, offset: -300 },
  mix: { size: 24, pass: 0.8, offset: -150 },
  combine: { size: 16, pass: 0.7, offset: 0 },
  /** size: the collection of a round (Learn + Mix + Combine, filled up with new puzzles of the module's motifs). */
  woodpecker: { cycles: 3, pass: 0.85, speedup: 0.6, size: 200, offset: -100 },
} as const;

export type PhaseId = 'learn' | 'mix' | 'combine' | 'woodpecker';

export const PHASE_INFO: Record<PhaseId, { title: string; why: string }> = {
  learn: {
    get title() {
      return tx('tphase.learn');
    },
    get why() {
      return tx('tphase.learn.why');
    },
  },
  mix: {
    get title() {
      return tx('tphase.mix');
    },
    get why() {
      return tx('tphase.mix.why');
    },
  },
  combine: {
    get title() {
      return tx('tphase.combine');
    },
    get why() {
      return tx('tphase.combine.why');
    },
  },
  woodpecker: {
    get title() {
      return tx('tphase.woodpecker');
    },
    get why() {
      return tx('tphase.woodpecker.why');
    },
  },
};

// ---------- Calculation ----------

export interface Rung {
  theme: string;
  title: string;
  /** Your moves in the solution. */
  depth: number;
}

/** The mate ladder: the board stays still while you calculate the whole line. */
export const MATE_LADDER: Rung[] = [
  { theme: 'mateIn2', get title() { return tx('rung.mateIn2'); }, depth: 2 },
  { theme: 'mateIn3', get title() { return tx('rung.mateIn3'); }, depth: 3 },
  { theme: 'mateIn4', get title() { return tx('rung.mateIn4'); }, depth: 4 },
  { theme: 'mateIn5', get title() { return tx('rung.mateIn5'); }, depth: 5 },
];

export const MAX_GHOST_DEPTH = 10;
/** Move up a rung or a depth at 8 of the last 10 at the first try. */
export const LADDER_WINDOW = 10;
export const LADDER_PASS = 8;
/** Calculation puzzles come a little below your tactics rating: the board does not help you here. */
export const CALC_OFFSET = -250;
