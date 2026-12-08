// What changed, shown once after an update ("What's new"), and in full on the About page.
//
// When a version people will notice is published: raise "version" in package.json and add an entry at the top, in
// plain words about what a player sees (not how it was built). A build without a new entry shows nothing.

export const APP_VERSION = __APP_VERSION__;

export interface ChangelogEntry {
  version: string;
  /** YYYY-MM-DD */
  date: string;
  items: string[];
}

/** Newest first. */
export const CHANGELOG: ChangelogEntry[] = [
  {
    version: '1.8.1',
    date: '2026-12-08',
    items: [
      'The whole app is now in Español and Nederlands too: Build, Tree, Check, Play, Games, Skills (tactics, calculation, endgames, your own material), Settings and About. Only chess opening names (as Lichess has them) and these release notes stay in English.',
      'A translation that reads oddly? Send feedback (at the bottom of every screen) with the screen and the text: it helps to get it right.',
    ],
  },
  {
    version: '1.8.0',
    date: '2026-12-08',
    items: [
      'Language: Español, Nederlands, English (US) or English (UK), in Settings → Language. The app starts in your browser’s language when it is one of these. Menus, page headings and the settings are translated first; the rest of the app follows step by step.',
      'Want another language? Settings → Language → Request another language opens an e-mail to ask for it.',
    ],
  },
  {
    version: '1.7.0',
    date: '2026-12-02',
    items: [
      'Practise frequent mistakes: right three times in a row, and the app asks whether to take the move off the list. Its reviews go on as scheduled; it comes back on the list only after as many misses again.',
      'One way to learn new moves everywhere: on a repertoire’s own tab now Review (only what is due) and Learn new moves (three at a time, until you stop), as on Today. The old “new moves per session” numbers are gone.',
      'Mistake cards the same way: Review and Learn new, instead of a number of new cards per session.',
    ],
  },
  {
    version: '1.6.0',
    date: '2026-12-01',
    items: [
      'Tactics path: only Lichess puzzles, made around your rating. Your courses are bonus practice in their own section (“Your courses”), with their own reviews and no effect on the rating.',
      'Rounds: when a module is done, start its next round — new sets at your rating of that moment. Each module grows on its own; the earlier rounds are listed on the card.',
      'Woodpecker: the collection is filled up to 200 puzzles of the module’s motifs before the first cycle.',
      'Learn: after two runs below the aim, the next try has the puzzles you missed plus new ones.',
    ],
  },
  {
    version: '1.5.2',
    date: '2026-12-01',
    items: [
      'Sync: training progress from two devices is now merged piece by piece (tactics steps, woodpecker, course chapters, reviews, endgames). Before, the device that saved last replaced the other one’s progress.',
    ],
  },
  {
    version: '1.5.1',
    date: '2026-11-30',
    items: [
      'A set stopped halfway is kept with your progress (and synced): another device goes on where you stopped.',
      'Courses imported with an older version are flagged in Tactics and Your material, with a button to import the file again. Until then, games from the first move are no longer asked as puzzles.',
    ],
  },
  {
    version: '1.5.0',
    date: '2026-11-30',
    items: [
      'Learn, Mix, Combine and the tests from your courses go on where you stopped (on this device), with the results so far.',
      'Course positions that start with the opponent’s mistake (“1… Nxe3? 2. Bd2”) now start after it, so you play the punishing move instead of the mistake.',
      'Course lines stop after your third move (mates are played to the mate); the whole book line is shown afterwards. A game from the first move is a page to read, not a puzzle.',
      'Importing the same course again replaces it and keeps your chapters and scores. Courses keep their file, so later improvements apply by themselves.',
      'Fixed: the last puzzle of a set that moves on by itself could be left out of the score.',
    ],
  },
  {
    version: '1.4.1',
    date: '2026-11-29',
    items: ['Playing a chapter of your course in order now goes on where you stopped (the button shows how far you are, e.g. Fork · 15/96); after the last position a new pass starts.'],
  },
  {
    version: '1.4.0',
    date: '2026-11-29',
    items: [
      'Tactics from your own courses: each chapter joins its motif. Learn starts with the course’s examples, Mix with its test positions, and all of them are in the woodpecker cycles. The author’s line and text follow each position.',
      'Chapters Lichess has no theme for (windmill, blocking…) become motifs of their own in the fitting module; mixed chapters become tests where the motif is not named.',
      'New motif in “Attacking the king”: discovered check.',
      'With Google Drive connected, your courses are kept in your Drive too, so your other devices get them.',
    ],
  },
  {
    version: '1.3.0',
    date: '2026-11-29',
    items: [
      'Skills · Your material: import a course you own as a PGN file. It stays on this device and joins the same training track.',
      'Endgame positions from a course go into the endgame section that fits their material and are judged by the tablebase; the course’s tests become a test stage. After a position you see the book line and the author’s text.',
      'Mates from a course go into the pattern tests, your positions before the Lichess ones; patterns without a Lichess theme get a test of their own.',
      'You see where every chapter goes and can change it, or leave a chapter out.',
    ],
  },
  {
    version: '1.2.0',
    date: '2026-11-27',
    items: [
      'Skills: tactics, calculation and endgames together, on one screen with tabs. Endgames moved here.',
      'Tactics: a path of four modules (foundations, attacking the king, removing the defender, subtle moves). Each module goes Learn (one motif at a time, named) → Mix (shuffled; you name the motif afterwards) → Combine (several motifs at once) → three woodpecker cycles, each faster than the last.',
      'Your own tactics rating: you set where you start, then it moves with every new puzzle. Sets are made around it. Missed puzzles come back after a night, then after 3, 7 and 14 days.',
      'Own sets, as on Tacticspecker: pick motifs, a rating, a size and the number of cycles.',
      'Calculation: the mate ladder (mate in 2 to 5) and ghost puzzles (the last moves play only as arrows, up to ten deep), both with a board that stays still while you calculate.',
    ],
  },
  {
    version: '1.1.0',
    date: '2026-11-27',
    items: [
      'Endgames: a study path from the basic mates through pawn, rook and minor-piece endings — 54 drills in 21 sections, each played out against perfect defence (the Lichess tablebase, or Stockfish without a connection). A move that throws the result away is taken back at once.',
      'Every drill gets stars, and three passes in a row make it mastered; mastered drills come back for upkeep after a week, two weeks, a month. The basic mates have a time target, so they become automatic.',
      'Puzzle tests from Lichess by theme: the named mates and pawn, rook, bishop, knight and queen endings. A test is passed when 80% of your last 20 or 30 puzzles were right at the first try.',
      '“Still to train” lists the drills and tests that went wrong lately. Endgames is on Home and in the menu.',
    ],
  },
  {
    version: '1.0.0',
    date: '2026-11-07',
    items: [
      'Install it as an app (Settings → App and storage): its own icon and window, and it starts without a network.',
      'Training: after a mistake you play the move again at once, from memory, before going on — and the card comes back at the end of the session.',
      'Practice all lines: every line of a repertoire or a branch to its end, the most played first, without adding cards. A line with a mistake comes again.',
      'Each repertoire keeps its own settings: new moves per session, whole lines, and how deep you train.',
      'Play: practise the sidelines from any position (untick the main move and meet each other one in turn), let Maia aim at your weak spots, see your prepared move when you pick up a piece, and get each move coloured as you play.',
      'Check: rare lines to trim — the branches you meet too rarely to be worth training, to delete or keep.',
      'Thirteen boards, among them Lichess’ wood, maple and marble, and a second sound set, Wood (Settings → Sound and display).',
      'Send feedback straight from the app: at the bottom of every screen.',
    ],
  },
];

const SEEN_KEY = 'repertoire2-seen-version';

function seenVersion(): string | null {
  try {
    return localStorage.getItem(SEEN_KEY);
  } catch {
    return null;
  }
}

export function markVersionSeen() {
  try {
    localStorage.setItem(SEEN_KEY, APP_VERSION);
  } catch {
    /* ignore */
  }
}

/** What to show once after an update, or null: nothing new, already seen, or a new player (who has seen nothing older).
 *  A new player is marked as up to date at once. */
export function newsToShow(isNewPlayer: boolean): ChangelogEntry | null {
  const seen = seenVersion();
  if (seen === APP_VERSION) return null;
  if (isNewPlayer) {
    markVersionSeen();
    return null;
  }
  return CHANGELOG.find((c) => c.version === APP_VERSION) ?? null;
}

/** The feedback e-mail, with the version and device filled in so a report says what it is about. */
export function feedbackHref(app = 'Repertoire 2'): string {
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  const body = `\n\n\n—\n${app} ${APP_VERSION} (${__APP_COMMIT__}, ${__BUILD_DATE__})\n${ua}`;
  return `mailto:zeddyfree@gmail.com?subject=${encodeURIComponent(`${app} feedback`)}&body=${encodeURIComponent(body)}`;
}
