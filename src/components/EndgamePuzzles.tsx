import { useEffect, useMemo, useRef, useState } from 'react';
import { Board, moveArrow, sideCircle, type Shape } from './Board';
import { Icon } from './Icon';
import { fenKey, moveFromBoard, playUci, posFromFen, uciToArrow, type Side } from '../lib/chess';
import { useKey } from '../lib/hooks';
import { useApp } from '../lib/store';
import { LEVEL_LABEL, type PuzzleTest } from '../lib/endgames/curriculum';
import { recordPuzzle, testScore } from '../lib/endgames/progress';
import { lichessPuzzleUrl, nextPuzzle, type Puzzle, type PuzzleDifficulty } from '../lib/endgames/puzzles';
import { afterFen } from '../lib/endgames/tablebase';
import { playMoveSound, playSound } from '../lib/sound';
import { coursePuzzlesFor } from '../lib/courses/courses';
import { CourseNotes } from './CourseNotes';
import { t } from '../lib/i18n';

type Phase = 'loading' | 'error' | 'play' | 'opponent' | 'solved' | 'failed';

/** A puzzle test: `count` Lichess puzzles of one theme. A puzzle counts as solved only at the first try, without
 *  hint — as on Lichess. */
export function PuzzleSession({ test, count: asked, difficulty, onExit }: { test: PuzzleTest; count: number; difficulty: PuzzleDifficulty; onExit: () => void }) {
  // Your own course positions first (shuffled), then Lichess.
  const pool = useMemo(() => [...coursePuzzlesFor(test.theme)].sort(() => Math.random() - 0.5), [test.theme]);
  const count = test.courseOnly ? Math.min(asked, pool.length) || pool.length : asked;
  const taken = useRef(0);
  const updateEndgames = useApp((s) => s.updateEndgames);
  const record = useApp((s) => s.data.profiles.find((p) => p.id === s.data.activeProfileId)?.endgames?.puzzles[test.theme]);
  const [n, setN] = useState(0);
  const [score, setScore] = useState({ solved: 0, failed: 0 });
  const [puzzle, setPuzzle] = useState<Puzzle | null>(null);
  const [phase, setPhase] = useState<Phase>('loading');
  const [error, setError] = useState<string | null>(null);
  const [fen, setFen] = useState('4k3/8/8/8/8/8/8/4K3 w - - 0 1');
  const [lastMove, setLastMove] = useState<[string, string] | null>(null);
  const [shapes, setShapes] = useState<Shape[]>([]);
  const [note, setNote] = useState<string | null>(null);
  const st = useRef({ step: 0, failed: false, recorded: false, alive: true, fen: '' });
  const side: Side = puzzle ? (puzzle.fen.split(' ')[1] === 'w' ? 'white' : 'black') : 'white';

  useEffect(() => {
    st.current.alive = true;
    return () => {
      st.current.alive = false;
    };
  }, []);

  const load = async () => {
    setPhase('loading');
    setError(null);
    setNote(null);
    setShapes([]);
    try {
      const own = pool[taken.current];
      if (own) taken.current++;
      const p = own ?? (test.courseOnly ? null : await nextPuzzle(test.theme, difficulty, undefined, test.filter));
      if (!p) throw new Error('No more positions in this test.');
      if (!st.current.alive) return;
      st.current = { ...st.current, step: 0, failed: false, recorded: false, fen: p.fen };
      setPuzzle(p);
      setFen(p.fen);
      setLastMove(p.lastMove ? uciToArrow(p.lastMove) : null);
      setPhase('play');
    } catch (e) {
      if (!st.current.alive) return;
      setError((e as Error).message);
      setPhase('error');
    }
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const apply = (uci: string) => {
    const before = st.current.fen;
    const played = playUci(fenKey(before), uci);
    const next = afterFen(before, uci);
    st.current.fen = next;
    setFen(next);
    setLastMove(uciToArrow(uci));
    if (played) playMoveSound(played);
  };

  const conclude = (solved: boolean) => {
    if (st.current.recorded) return;
    st.current.recorded = true;
    updateEndgames((p) => ({ ...p, puzzles: { ...p.puzzles, [test.theme]: recordPuzzle(p.puzzles[test.theme], solved) } }));
    setScore((s) => (solved ? { ...s, solved: s.solved + 1 } : { ...s, failed: s.failed + 1 }));
    setPhase(solved ? 'solved' : 'failed');
    playSound(solved ? 'Victory' : 'Defeat');
  };

  /** The opponent's reply (and the end of the puzzle when the solution runs out). */
  const advance = () => {
    const p = puzzle!;
    const s = st.current;
    if (s.step >= p.solution.length) return conclude(!s.failed);
    setPhase('opponent');
    setTimeout(() => {
      if (!st.current.alive) return;
      apply(p.solution[s.step]);
      s.step++;
      if (s.step >= p.solution.length) conclude(!s.failed);
      else setPhase('play');
    }, 420);
  };

  const onMove = (orig: string, dest: string) => {
    if (phase !== 'play' || !puzzle) return;
    const s = st.current;
    const m = moveFromBoard(fenKey(s.fen), orig, dest);
    if (!m) return;
    const expected = puzzle.solution[s.step];
    const right = playUci(fenKey(s.fen), expected);
    const after = afterFen(s.fen, m.uci);
    // Any mate is right, as on Lichess.
    const mates = posFromFen(after).isCheckmate();
    setShapes([]);
    if ((right && right.uci === m.uci) || mates) {
      apply(m.uci);
      s.step++;
      setNote(null);
      if (mates) return conclude(!s.failed);
      return advance();
    }
    // Wrong: the puzzle is failed; show the move and let the rest play out.
    s.failed = true;
    setNote(t('epz.notIt', { move: m.san, right: right?.san ?? expected }));
    playSound('Defeat');
    apply(expected);
    s.step++;
    advance();
  };

  const hint = () => {
    if (phase !== 'play' || !puzzle) return;
    st.current.failed = true;
    const from = puzzle.solution[st.current.step].slice(0, 2);
    setShapes([sideCircle(from, side)]);
    setNote(t('epz.hintNote'));
  };

  const showSolution = () => {
    if (phase !== 'play' || !puzzle) return;
    st.current.failed = true;
    const uci = puzzle.solution[st.current.step];
    setShapes([moveArrow(uci, side, { onTop: true })]);
    setNote(t('epz.arrow'));
  };

  const next = () => {
    if (n + 1 >= count) setN(count);
    else {
      setN((x) => x + 1);
      void load();
    }
  };

  useKey(
    (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if ((e.key === ' ' || e.key === 'Enter') && (phase === 'solved' || phase === 'failed') && (e.target as HTMLElement)?.tagName !== 'BUTTON') next();
      else if ((e.key === 'h' || e.key === 'H') && phase === 'play') hint();
      else return;
      e.preventDefault();
    },
    [phase, n],
  );

  const sc = testScore(test, record);

  if (n >= count) {
    return (
      <div style={{ maxWidth: 620, margin: '24px auto' }} className="card card-pad stack">
        <h2>{t('egr.done', { title: test.title })}</h2>
        <div className="stat-row">
          <div className="stat">
            <b style={{ color: 'var(--mine)' }}>{score.solved}</b>
            <span>{t('epz.firstTry')}</span>
          </div>
          <div className="stat">
            <b style={{ color: score.failed ? 'var(--gap)' : undefined }}>{score.failed}</b>
            <span>{t('egr.missed')}</span>
          </div>
        </div>
        <div className={`feedback ${sc.passed ? 'good' : 'info'}`}>
          {sc.passed
            ? t('epz.passed', { s: sc.solved, size: sc.size, need: sc.need })
            : sc.played < sc.size
              ? t('epz.soFar', { s: sc.solved, p: sc.played, size: sc.size, need: sc.need })
              : t('epz.keepGoing', { s: sc.solved, size: sc.size, need: sc.need })}
        </div>
        <div className="row">
          <button className="btn primary" onClick={onExit}>
            {t('egr.back')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="train eg-drill">
      <div className="board-area">
        <div className="eg-strip">
          <div className="eg-strip-row">
            <b>{test.title}</b>
            <span className="muted">{count - n} {t('pr.toGo')}</span>
            <span className="spacer" />
            {puzzle && <span className="muted">{puzzle.course ? t('pr.yourCourse') : puzzle.rating}</span>}
          </div>
          <div className="eg-strip-prompt">
            {phase === 'loading'
              ? t('epz.fetching')
              : phase === 'play' || phase === 'opponent'
                ? t('pr.toMoveFind', { side: sideToMove(side) })
                : phase === 'solved'
                  ? t('pr.solved')
                  : phase === 'failed'
                    ? t('pr.notFirst')
                    : ''}
          </div>
        </div>
        <Board position={fenKey(fen)} orientation={side} movable={phase === 'play' ? side : null} lastMove={lastMove} shapes={shapes} onMove={onMove} />
      </div>
      <div className="stack train-panel">
        <div className="card card-pad stack">
          <div className="row wrap" style={{ gap: 8 }}>
            <span className="big-count">{count - n}</span>
            <span className="muted">{t('pr.toGo')}</span>
            <span className="spacer" />
            <span className="badge mine">{t('pr.solvedN', { n: score.solved })}</span>
            <span className="badge gap">{t('pr.missedN', { n: score.failed })}</span>
          </div>
          <div className="progress">
            <div style={{ width: `${(n / count) * 100}%` }} />
          </div>
          <div className="eg-wide-only">
            <div className="small muted">
              {t('epz.test', { level: LEVEL_LABEL[test.level] })}
              {puzzle ? ' · ' + (puzzle.course ? puzzle.course.source : t('pr.rated', { n: puzzle.rating })) : ''}
            </div>
            <h2 style={{ fontSize: 20, margin: '2px 0 0' }}>{test.title}</h2>
          </div>
          <div className="muted eg-wide-only">{test.about}</div>
          {phase === 'loading' && <div className="small muted">{t('epz.fetching')}</div>}
          {phase === 'error' && (
            <div className="feedback bad stack" style={{ gap: 8 }}>
              <span>{error}</span>
              <div>
                <button className="btn sm" onClick={() => void load()}>
                  <Icon name="refresh" size={14} /> {t('egr.retry')}
                </button>
              </div>
            </div>
          )}
          {(phase === 'play' || phase === 'opponent') && (
            <div className="feedback info eg-wide-only">{t('pr.toMoveFull', { side: sideToMove(side) })}</div>
          )}
          {note && <div className={`feedback ${st.current.failed ? 'bad' : 'info'}`}>{note}</div>}
          {phase === 'solved' && <div className="feedback good">{t('epz.solvedFirst')}</div>}
          {phase === 'failed' && <div className="feedback bad">{t('epz.notSolvedFirst')}</div>}
          {puzzle?.course && (phase === 'solved' || phase === 'failed') && (
            <CourseNotes title={puzzle.course.title} source={puzzle.course.source} fen={puzzle.course.bookFen ?? puzzle.fen} sans={puzzle.course.sans} notes={puzzle.course.notes} />
          )}
          <div className="row wrap train-choices">
            {phase === 'solved' || phase === 'failed' ? (
              <button className="btn primary" onClick={next} autoFocus>
                {n + 1 >= count ? t('pr.finish') : t('epz.nextPuzzle')} <Icon name="next" size={14} />
              </button>
            ) : (
              <>
                <button className="btn" disabled={phase !== 'play'} onClick={hint} title={t('pr.hintTitle')}>
                  <Icon name="hint" size={14} /> {t('pr.hint')}
                </button>
                <button className="btn ghost" disabled={phase !== 'play'} onClick={showSolution}>
                  {t('pr.showMove')}
                </button>
              </>
            )}
            <span className="spacer" />
            <button className="btn ghost" onClick={onExit}>
              {t('pr.stop')}
            </button>
          </div>
          {puzzle && !puzzle.course && (
            <div className="small">
              <a href={lichessPuzzleUrl(puzzle.id)} target="_blank" rel="noopener noreferrer">
                <Icon name="external" size={12} /> {t('pr.onLichess')}
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const sideToMove = (s: Side) => t(s === 'white' ? 'hv.white' : 'hv.black');
