import { useEffect, useMemo, useState } from 'react';
import {
  divide,
  explainMoment,
  formatEval,
  JUDGMENT_NAMES,
  PHASE_NAMES,
  JUDGMENT_SYMBOLS,
  moveNo,
  PHASES,
  summarize,
  verdicts,
  type KeyMoment,
  type MoveVerdict,
} from '../lib/analysis';
import { needsAnalysis, pauseQueue, useAnalysisQueue } from '../lib/analyzer';
import { lichessAnalysisUrl, moveFromBoard, playSan, playUci, sanToUci, START_KEY, uciToArrow, type Side } from '../lib/chess';
import { formatClock, formatDate, gameLabel, terminationName, gameLine, moveTime, opponentOf, SPEED_NAMES, type PlayedGame } from '../lib/games';
import { useGames, useRatings } from '../lib/gamesStore';
import { CATEGORY_NAMES, showRating } from '../lib/rating';
import { useKey, useScrollToTop } from '../lib/hooks';
import { cardFromMoment, mistakeId } from '../lib/mistakes';
import { useApp } from '../lib/store';
import { positionKeys, prepCheck } from '../lib/insights';
import { movesAt } from '../lib/repertoire';
import { scopedReps, useScopeOf } from '../lib/repScope';
import { RepScopePicker } from './RepScopePicker';
import { rich, t, useLang } from '../lib/i18n';
import { DeviationButtons } from './GameActions';
import { useGames as useGamesStore } from '../lib/gamesStore';
import { THEME_HINT, themesOf } from '../lib/themes';
import { isGoodToo } from '../lib/checkMove';
import { OpeningLabel } from './OpeningLabel';
import { ThemeChips } from './ThemeChips';
import { Board, moveArrow, sideCircle, type Shape } from './Board';
import { EvalGraph, EvalGraphLegend } from './EvalGraph';
import { Icon } from './Icon';
import { RatingDiff } from './RatingDiff';

interface Retry {
  moment: KeyMoment;
  board: string;
  lastMove: [string, string] | null;
  state: 'try' | 'checking' | 'wrong' | 'solved' | 'revealed';
  /** Hints taken: 1 the piece, 2 the idea. */
  hints: number;
  tried?: string;
  /** Not one of the stored good moves, but the engine rates it as good. */
  goodToo?: boolean;
}

const engineArrow = (uci: string): Shape => {
  const [orig, dest] = uciToArrow(uci);
  return { orig, dest, brush: 'engine' } as Shape;
};

export function GameReview({ game }: { game: PlayedGame }) {
  const { openGame, openLine, playFrom, addMistakes, deleteMistakes, restoreMistakes, showToast } = useApp.getState();
  useLang();
  useScrollToTop();
  const mistakes = useApp((s) => s.data.mistakes);
  const hasRep = useApp((s) => s.data.repertoires.some((r) => r.profileId === game.profileId));
  const profile = useApp((s) => s.data.profiles.find((p) => p.id === game.profileId));
  const queue = useAnalysisQueue();
  const waitingBefore = useGames((s) => s.data.games.filter(needsAnalysis).length);

  const line = useMemo(() => gameLine(game.moves), [game.moves]);
  const keys = useMemo(() => [START_KEY, ...line.map((m) => m.to)], [line]);
  const n = line.length;
  const side = game.myColor;
  const a = needsAnalysis(game) ? undefined : game.analysis;
  const moments = useMemo(() => a?.moments ?? [], [a]);
  const phases = useMemo(() => divide(keys), [keys]);
  const v: MoveVerdict[] = useMemo(() => (a ? verdicts(a.evals) : []), [a]);
  const mine = useMemo(() => (a ? summarize(a.evals, phases, side) : null), [a, phases, side]);
  const theirs = useMemo(() => (a ? summarize(a.evals, phases, side === 'white' ? 'black' : 'white') : null), [a, phases, side]);

  const [pos, setPos] = useState(() => game.analysis?.moments?.[0]?.ply ?? 0);
  const [orientation, setOrientation] = useState<Side>(side);
  // On a phone the graph starts folded, so the task sits right under the board.
  const [graphOpen, setGraphOpen] = useState(() => typeof matchMedia === 'undefined' || !matchMedia('(max-width: 900px)').matches);
  const [retry, setRetry] = useState<Retry | null>(null);
  // The moments whose answer you have seen (found it, or asked for it). The others open without it: first try yourself.
  const [shown, setShown] = useState<ReadonlySet<number>>(() => new Set());
  const show = (ply: number) => setShown((s) => (s.has(ply) ? s : new Set([...s, ply])));
  const moment = moments.find((m) => m.ply === pos);
  const open = !!moment && shown.has(moment.ply);
  const cardIds = useMemo(() => new Set((mistakes ?? []).map((m) => m.id)), [mistakes]);
  const rating = a?.maiaRating ?? profile?.rating;

  const go = (p: number) => {
    setRetry(null);
    setPos(Math.max(0, Math.min(n, p)));
  };

  useKey(
    (e) => {
      if (retry) {
        if ((e.key === 'h' || e.key === 'H') && !e.ctrlKey && !e.metaKey) {
          takeHint();
          e.preventDefault();
        }
        return;
      }
      if (e.key === 'ArrowLeft') go(pos - 1);
      else if (e.key === 'ArrowRight') go(pos + 1);
      else if (e.key === 'Home') go(0);
      else if (e.key === 'End') go(n);
      else return;
      e.preventDefault();
    },
    [pos, n, retry],
  );

  const takeHint = () => setRetry((r) => (r && (r.state === 'try' || r.state === 'wrong') ? { ...r, hints: Math.min(2, r.hints + 1) } : r));

  // Arrived at a new game, or the analysis came in: start at the first moment.
  useEffect(() => {
    if (moments.length && pos === 0) setPos(moments[0].ply);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moments]);

  const bestUci = (m: KeyMoment) => sanToUci(keys[m.ply], m.best[0]);

  let boardKey = keys[pos];
  let lastMove: [string, string] | null = pos > 0 ? uciToArrow(line[pos - 1].uci) : null;
  let shapes: Shape[] = [];
  if (retry) {
    boardKey = retry.board;
    lastMove = retry.lastMove;
    const best = bestUci(retry.moment);
    if ((retry.state === 'solved' || retry.state === 'revealed') && best) shapes = [engineArrow(best)];
    else if (retry.hints && best && boardKey === keys[retry.moment.ply]) shapes = [sideCircle(uciToArrow(best)[0], side)];
  } else if (moment) {
    // Your move; the engine's only once you have seen the answer.
    const best = open ? bestUci(moment) : null;
    shapes = [moveArrow(line[pos].uci, side, { soft: true }), ...(best ? [engineArrow(best)] : [])];
  }

  const startRetry = (m: KeyMoment) => {
    setPos(m.ply);
    setRetry({ moment: m, board: keys[m.ply], lastMove: m.ply > 0 ? uciToArrow(line[m.ply - 1].uci) : null, state: 'try', hints: 0 });
  };

  const onMove = (orig: string, dest: string) => {
    if (!retry || (retry.state !== 'try' && retry.state !== 'wrong')) return;
    const m = moveFromBoard(keys[retry.moment.ply], orig, dest);
    if (!m) return;
    const back = () =>
      setTimeout(
        () => setRetry((r) => (r && r.state === 'wrong' ? { ...r, board: keys[r.moment.ply], lastMove: r.moment.ply > 0 ? uciToArrow(line[r.moment.ply - 1].uci) : null } : r)),
        900,
      );
    const base = { ...retry, board: m.to, lastMove: uciToArrow(m.uci), tried: m.san, goodToo: false };
    if (retry.moment.best.includes(m.san)) {
      show(retry.moment.ply);
      return setRetry({ ...base, state: 'solved' });
    }
    if (m.san === line[retry.moment.ply].san) {
      setRetry({ ...base, state: 'wrong' });
      return back();
    }
    // Another move: is it good too? A short engine check decides.
    setRetry({ ...base, state: 'checking' });
    isGoodToo(m.to, side, retry.moment.bestEval)
      .then((r) => {
        setRetry((cur) => (cur && cur.state === 'checking' && cur.tried === m.san ? { ...cur, state: r?.good ? 'solved' : 'wrong', goodToo: !!r?.good } : cur));
        if (r?.good) show(retry.moment.ply);
        else back();
      })
      .catch(() => {
        setRetry((cur) => (cur && cur.state === 'checking' ? { ...cur, state: 'wrong' } : cur));
        back();
      });
  };

  const toggleCard = (m: KeyMoment) => {
    const id = mistakeId(game.profileId, keys[m.ply]);
    const existing = (mistakes ?? []).find((c) => c.id === id);
    if (existing) {
      deleteMistakes([id]);
      showToast(t('gr.removed'), { label: t('tr.undo'), run: () => restoreMistakes([existing]) });
    } else {
      addMistakes([cardFromMoment(game, m, rating)]);
      if (game.dismissed?.includes(m.ply)) useGames.getState().updateGame(game.id, (g) => ({ ...g, dismissed: g.dismissed?.filter((p) => p !== m.ply) }));
      showToast(t('gr.added'));
    }
  };

  const playFromHere = (p: number, after?: string) => {
    const start = line.slice(0, p);
    let label = t('gr.before', { game: gameLabel(game), move: moveNo(p) });
    if (after) {
      const m = playSan(keys[p], after);
      if (m) start.push(m);
      label = t('gr.after', { game: gameLabel(game), move: `${moveNo(p)}${after}` });
    }
    playFrom(start, { color: side, label, level: opponentOf(game).elo });
  };

  const deleteGame = () => {
    useGames.getState().deleteGames([game.id]);
    openGame(null);
    showToast(t('gr.deleted'), { label: t('tr.undo'), run: () => useGames.getState().restoreGames([game]) });
  };

  // A rated practice game: what it did to your rating. It stays (your rating is made of these games).
  const ratingStep = useRatings(game.profileId).byGame.get(game.id);
  // The ratings in the title; in a rated game against Maia yours is your rating against Maia (before the game).
  const elo = (c: 'white' | 'black') => {
    if (ratingStep && c === game.myColor) return ` (${showRating({ rating: ratingStep.before, provisional: ratingStep.provisionalBefore })})`;
    const e = c === 'white' ? game.whiteElo : game.blackElo;
    return e ? ` (${e})` : '';
  };

  const clockLine = (m: KeyMoment) => {
    const time = game.speed !== 'correspondence' ? moveTime(game, m.ply) : null;
    return time ? (
      <div className="small muted">
        {t('gr.took', { spent: formatClock(time.spent), left: formatClock(time.left) })}
      </div>
    ) : null;
  };
  const momentNav = (m: KeyMoment) => (
    <div className="row">
      <button className="btn sm ghost" disabled={moments.indexOf(m) === 0} onClick={() => go(moments[moments.indexOf(m) - 1].ply)}>
        <Icon name="prev" size={14} /> {t('gr.prevMoment')}
      </button>
      <span className="spacer" />
      <button className="btn sm ghost" disabled={moments.indexOf(m) === moments.length - 1} onClick={() => go(moments[moments.indexOf(m) + 1].ply)}>
        {t('gr.nextMoment')} <Icon name="next" size={14} />
      </button>
    </div>
  );
  // The second hint: the idea (a theme of the mistake), else how good the best move is.
  const ideaHint = (m: KeyMoment) => {
    const themes = themesOf({ key: keys[m.ply], side, played: line[m.ply].san, line: m.line, reply: m.reply, threat: m.threat, bestEval: m.bestEval });
    return themes.length ? THEME_HINT[themes[0]] : t('gr.bestIs', { eval: formatEval(m.bestEval) });
  };

  const opp = opponentOf(game);
  const sym = (i: number) => {
    const x = v[i];
    if (!x) return null;
    if (x.miss) return <span className="sym bad" title={JUDGMENT_NAMES.miss}>✕</span>;
    if (!x.judgment) return null;
    return (
      <span className={`sym ${x.judgment === 'blunder' ? 'bad' : x.judgment}`} title={JUDGMENT_NAMES[x.judgment]}>
        {JUDGMENT_SYMBOLS[x.judgment]}
      </span>
    );
  };

  return (
    <div className="review">
    <div className="card card-pad stack review-head" style={{ gap: 8 }}>
        <div className="row wrap">
          <button className="btn sm ghost" onClick={() => openGame(null)}>
            <Icon name="prev" size={14} /> {t('gr.allGames')}
          </button>
          <span className="spacer" />
          {game.url && (
            <a className="btn sm ghost" href={game.url} target="_blank" rel="noreferrer">
              <Icon name="external" size={14} /> {game.url.includes('lichess.org') ? t('gr.onLichess') : game.url.includes('chess.com') ? t('gr.onChesscom') : t('gr.original')}
            </a>
          )}
          {!ratingStep && (
            <button className="btn sm icon ghost danger" onClick={deleteGame} title={t('gr.deleteTitle')}>
              <Icon name="trash" size={15} />
            </button>
          )}
        </div>
        <div>
          <h2 className="review-title">
            {game.white}
            {elo('white')} – {game.black}
            {elo('black')}
          </h2>
          <div className="small muted">
            {game.result}
            {game.termination ? ` · ${terminationName(game.termination)}` : ''} · {formatDate(game.playedAt)}
            {game.speed ? ` · ${SPEED_NAMES[game.speed]}` : ''}
            {game.opening ? ` · ${game.opening}` : ''}
            {t('gr.youPlayed', { side: t(side === 'white' ? 'side.white' : 'side.black') })}
          </div>
          {ratingStep && (
            <div className="small row wrap rating-result">
              <span className="muted">{t('gr.rated', { cat: CATEGORY_NAMES[ratingStep.category] })}</span>
              <span className="num">{Math.round(ratingStep.before)}</span>→
              <b className="num">{showRating({ rating: ratingStep.after, provisional: ratingStep.provisional })}</b>
              <RatingDiff before={ratingStep.before} after={ratingStep.after} />
            </div>
          )}
          {!game.opening && <OpeningLabel keys={keys} />}
        </div>
        <OpeningCheck game={game} />
      </div>

      <div className="review-board stack">
        <Board
          position={boardKey}
          orientation={orientation}
          movable={retry && (retry.state === 'try' || retry.state === 'wrong') ? side : null}
          lastMove={lastMove}
          shapes={shapes}
          onMove={onMove}
        />
        <div className="row review-nav">
          <button className="btn icon" onClick={() => go(0)} disabled={!!retry || pos === 0} title={t('gr.startTitle')}>
            <Icon name="first" />
          </button>
          <button className="btn icon" onClick={() => go(pos - 1)} disabled={!!retry || pos === 0} title={t('gr.backTitle')}>
            <Icon name="prev" />
          </button>
          <span className="num small muted review-ply">{pos === 0 ? t('gr.start') : `${moveNo(pos - 1)}${line[pos - 1].san}`}</span>
          <button className="btn icon" onClick={() => go(pos + 1)} disabled={!!retry || pos === n} title={t('gr.fwdTitle')}>
            <Icon name="next" />
          </button>
          <button className="btn icon" onClick={() => go(n)} disabled={!!retry || pos === n} title={t('gr.endTitle')}>
            <Icon name="last" />
          </button>
          <span className="spacer" />
          <button className="btn icon" onClick={() => setOrientation((o) => (o === 'white' ? 'black' : 'white'))} title={t('gr.flip')}>
            <Icon name="flip" />
          </button>
        </div>
        {a && (
          <details className="graph-fold" open={graphOpen} onToggle={(e) => setGraphOpen((e.target as HTMLDetailsElement).open)}>
            <summary className="small muted">{t('gr.graph')}</summary>
            <EvalGraph evals={a.evals} current={pos} moves={game.moves} moments={moments} phases={phases} onSelect={go} />
            <EvalGraphLegend />
          </details>
        )}
      </div>

      <div className="stack review-side">
        {!a ? (
          <div className="card card-pad stack">
            {queue.current === game.id ? (
              <>
                <div>{t('gr.analysing', { n: Math.round(queue.progress * 100) })}</div>
                <div className="progress">
                  <div style={{ width: `${queue.progress * 100}%` }} />
                </div>
              </>
            ) : (
              <div className="row wrap">
                <span style={{ flex: 1 }}>
                  {queue.paused ? t('gr.paused') : queue.held ? t('gr.held') : t('gr.waiting', { n: waitingBefore })}
                </span>
                {queue.paused && (
                  <button className="btn sm" onClick={() => pauseQueue(false)}>
                    {t('gv.resume')}
                  </button>
                )}
              </div>
            )}
            <div className="help">{t('gr.meanwhile')}</div>
          </div>
        ) : retry ? (
          <RetryPanel
            retry={retry}
            played={line[retry.moment.ply].san}
            idea={ideaHint(retry.moment)}
            onHint={takeHint}
            onReveal={() => {
              const best = playSan(keys[retry.moment.ply], retry.moment.best[0]);
              show(retry.moment.ply);
              setRetry({ ...retry, state: 'revealed', board: best?.to ?? retry.board, lastMove: best ? uciToArrow(best.uci) : retry.lastMove });
            }}
            onAgain={() => startRetry(retry.moment)}
            onStop={() => setRetry(null)}
            onPlay={() => playFromHere(retry.moment.ply, retry.tried && retry.moment.best.includes(retry.tried) ? retry.tried : retry.moment.best[0])}
            carded={cardIds.has(mistakeId(game.profileId, keys[retry.moment.ply]))}
            onCard={() => toggleCard(retry.moment)}
          />
        ) : moment && !open ? (
          <div className="card card-pad stack moment-card">
            <div className="row wrap">
              <b className="moment-move">
                {moveNo(moment.ply)}
                {line[moment.ply].san}
              </b>
              <span className={`badge kind-${moment.kind}`}>{JUDGMENT_NAMES[moment.kind]}</span>
              <span className="muted small num">
                {formatEval(moment.bestEval)} → {formatEval(moment.playedEval)}
              </span>
              <span className="spacer" />
              <span className="small faint">
                {t('gr.of', { i: moments.indexOf(moment) + 1, n: moments.length })}
              </span>
            </div>
            <div>{t('gr.findQ', { move: `${moveNo(moment.ply)}${line[moment.ply].san}` })}</div>
            {clockLine(moment)}
            <div className="row wrap">
              <button className="btn primary" onClick={() => startRetry(moment)}>
                <Icon name="target" size={16} /> {t('gr.findBtn')}
              </button>
              <button className="btn" onClick={() => show(moment.ply)}>
                <Icon name="eye" size={16} /> {t('gr.showAnswer')}
              </button>
            </div>
            {momentNav(moment)}
          </div>
        ) : moment ? (
          <div className="card card-pad stack moment-card">
            <div className="row wrap">
              <b className="moment-move">
                {moveNo(moment.ply)}
                {line[moment.ply].san}
              </b>
              <span className={`badge kind-${moment.kind}`}>{JUDGMENT_NAMES[moment.kind]}</span>
              <span className="muted small num">
                {formatEval(moment.bestEval)} → {formatEval(moment.playedEval)}
              </span>
              <span className="spacer" />
              <span className="small faint">
                {t('gr.of', { i: moments.indexOf(moment) + 1, n: moments.length })}
              </span>
            </div>
            <ThemeChips
              themes={themesOf({ key: keys[moment.ply], side, played: line[moment.ply].san, line: moment.line, reply: moment.reply, threat: moment.threat, bestEval: moment.bestEval })}
            />
            {explainMoment(moment, { played: line[moment.ply].san, previous: line[moment.ply - 1]?.san, rating }).map((text, i) => (
              <div key={i} className="small">
                {text}
              </div>
            ))}
            {clockLine(moment)}
            <div className="small muted">
              {rich('gr.boardKey', { arrow: <span className="key-white">{t('gr.arrow')}</span>, violet: <span className="key-engine">{t('gr.violet')}</span> })}
            </div>
            <div className="row wrap">
              <button className="btn" onClick={() => startRetry(moment)}>
                <Icon name="target" size={16} /> {t('gr.tryIt')}
              </button>
              <button className={`btn ${cardIds.has(mistakeId(game.profileId, keys[moment.ply])) ? 'mine' : ''}`} onClick={() => toggleCard(moment)}>
                <Icon name={cardIds.has(mistakeId(game.profileId, keys[moment.ply])) ? 'check' : 'plus'} size={16} />{' '}
                {cardIds.has(mistakeId(game.profileId, keys[moment.ply])) ? t('gr.inMistakes') : t('gr.trainThis')}
              </button>
            </div>
            <div className="row wrap" style={{ gap: 6 }}>
              <button className="btn sm ghost" onClick={() => playFromHere(moment.ply, moment.best[0])} title={t('gr.playBetterTitle')}>
                <Icon name="play" size={14} /> {t('gr.playBetter', { move: moment.best[0] })}
              </button>
              <button className="btn sm ghost" onClick={() => playFromHere(moment.ply)} title={t('gr.playHereTitle')}>
                <Icon name="play" size={14} /> {t('gr.playHere')}
              </button>
              {hasRep && (
                <button className="btn sm ghost" onClick={() => openLine(line.slice(0, moment.ply))}>
                  <Icon name="board" size={14} /> {t('gr.openBuild')}
                </button>
              )}
              <a className="btn sm ghost" href={lichessAnalysisUrl(keys[moment.ply], side, moment.ply)} target="_blank" rel="noreferrer">
                <Icon name="external" size={14} /> {t('tr.lichess')}
              </a>
            </div>
            {momentNav(moment)}
          </div>
        ) : (
          <PositionCard
            pos={pos}
            line={line}
            a={a}
            verdict={pos > 0 ? v[pos - 1] : undefined}
            keys={keys}
            side={side}
            justPlayed={moments.find((m) => m.ply === pos - 1)}
            nextMoment={moments.find((m) => m.ply >= pos)}
            onGo={go}
            onPlay={() => playFromHere(pos)}
            onBuild={hasRep ? () => openLine(line.slice(0, pos)) : undefined}
          />
        )}

        {a && mine && theirs && (
          <details className="card card-pad stack acc-fold" style={{ gap: 8 }}>
            <summary>
              <b>{t('gr.accuracy')}</b>{' '}
              <span className="muted small">
                {t('gr.accSummary', { mine: pctOf(mine.accuracy), name: opp.name, theirs: pctOf(theirs.accuracy) })}
              </span>
            </summary>
            <table className="acc-table">
              <thead>
                <tr>
                  <th />
                  <th>{t('gr.you')}</th>
                  <th>{opp.name}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{t('gr.whole')}</td>
                  <td className="num">
                    <b>{pctOf(mine.accuracy)}</b>
                  </td>
                  <td className="num">{pctOf(theirs.accuracy)}</td>
                </tr>
                {PHASES.map((p) => (
                  <tr key={p}>
                    <td className="muted">{PHASE_NAMES[p]}</td>
                    <td className="num">{pctOf(mine.byPhase[p])}</td>
                    <td className="num">{pctOf(theirs.byPhase[p])}</td>
                  </tr>
                ))}
                <tr>
                  <td className="muted">{t('gr.inacc')}</td>
                  <td className="num">{mine.inaccuracies}</td>
                  <td className="num">{theirs.inaccuracies}</td>
                </tr>
                <tr>
                  <td className="muted">{t('gr.mist')}</td>
                  <td className="num">{mine.mistakes}</td>
                  <td className="num">{theirs.mistakes}</td>
                </tr>
                <tr>
                  <td className="muted">{t('gr.blund')}</td>
                  <td className="num">{mine.blunders}</td>
                  <td className="num">{theirs.blunders}</td>
                </tr>
                <tr>
                  <td className="muted" title={t('gr.missTitle')}>
                    {t('gr.misses')}
                  </td>
                  <td className="num">{mine.misses}</td>
                  <td className="num">{theirs.misses}</td>
                </tr>
              </tbody>
            </table>
            <div className="help">
              {t('gr.method', { by: t(a.from === 'lichess' ? 'gr.byLichess' : 'gr.byDevice'), maia: a.maiaRating ? t('gr.maia', { n: a.maiaRating }) : '' })}
            </div>
          </details>
        )}

        <div className="card card-pad">
          <div className="review-moves">
            {line.map((m, i) => (
              <span key={i} className={`rm ${pos === i + 1 ? 'on' : ''} ${moments.some((x) => x.ply === i) ? 'moment' : ''}`} onClick={() => go(i + 1)}>
                {i % 2 === 0 && <span className="faint">{i / 2 + 1}.</span>}
                {m.san}
                {sym(i)}
              </span>
            ))}
            <span className="faint small"> {game.result}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** How the game went against your repertoire (like Chess.com's course check, with your own repertoire). */
function OpeningCheck({ game }: { game: PlayedGame }) {
  const allReps = useApp((s) => s.data.repertoires);
  const { openLine, setActiveRep } = useApp.getState();
  // Checked against the repertoires in play for the colour you had, or the one you picked.
  const scope = useScopeOf(game.profileId);
  const reps = useMemo(() => scopedReps(allReps, game.profileId, game.myColor, scope), [allReps, game.profileId, game.myColor, scope]);
  const anyOfColour = allReps.some((r) => r.profileId === game.profileId && r.side === game.myColor);
  const keys = useMemo(() => positionKeys(game.moves), [game.moves]);
  const check = useMemo(() => prepCheck(game.moves, keys, reps, game.myColor), [game.moves, keys, game.myColor, reps]);
  if (!anyOfColour) return null;
  const picker = <RepScopePicker profileId={game.profileId} side={game.myColor} />;
  if (!reps.length || check.kind === 'none')
    return (
      <div className="opening-verdict stack">
        <div className="small">
          <b>{t('oc.rep')}</b>{' '}
          <span className="muted">{reps.length ? t('oc.notStarted') : t('oc.noRep', { side: t(game.myColor === 'white' ? 'side.white' : 'side.black') })}</span>
        </div>
        {picker}
      </div>
    );
  const line = gameLine(game.moves);
  const owner = (ply: number) => reps.find((r) => movesAt(r, keys[Math.min(ply, keys.length - 1)]).length > 0) ?? reps[0];
  const build = (plies: number, label: string, at: number) => (
    <button
      className="btn sm ghost"
      onClick={() => {
        setActiveRep(owner(at).id);
        openLine(line.slice(0, plies));
      }}
    >
      <Icon name="board" size={14} /> {label}
    </button>
  );
  let text: React.ReactNode;
  let action: React.ReactNode = null;
  if (check.kind === 'you-left') {
    text = (
      <>
        {rich('oc.youLeft', { move: `${moveNo(check.ply)}${check.played}`, moves: check.expected.map((m) => `${moveNo(check.ply)}${m}`).join(t('ga.or')) })}
      </>
    );
    const d = { game, ply: check.ply, key: keys[check.ply], line: game.moves.slice(0, check.ply), played: check.played, expected: check.expected, repId: owner(check.ply).id };
    const decided = game.prepChoice?.ply === check.ply ? game.prepChoice : undefined;
    action = decided ? (
      <div className="small muted row wrap" style={{ gap: 6 }}>
        <span>
          {decided.choice === 'forgot' ? t('oc.forgotten', { moves: check.expected.join(' / ') }) : t('oc.onPurpose')}
        </span>
        <button className="btn sm ghost" onClick={() => useGamesStore.getState().updateGame(game.id, (g) => ({ ...g, prepChoice: undefined }))}>
          {t('oc.change')}
        </button>
        {build(check.ply, t('gr.openBuild'), check.ply)}
      </div>
    ) : (
      <div className="stack" style={{ gap: 4 }}>
        <span className="small muted">{t('oc.forgetQ')}</span>
        <DeviationButtons d={d} />
      </div>
    );
  } else if (check.kind === 'opponent-left') {
    text = (
      <>
        {rich('oc.oppLeft', { move: `${moveNo(check.ply)}${check.played}` })}
      </>
    );
    action = build(check.ply + 1, t('oc.prepare'), check.ply);
  } else if (check.ply >= game.moves.length) {
    text = <>{t('oc.whole')}</>;
  } else {
    text = (
      <>
        {t('oc.followed', { move: `${moveNo(check.ply - 1)}${game.moves[check.ply - 1]}` })}
      </>
    );
    action = build(check.ply, t('oc.extend'), check.ply - 1);
  }
  return (
    <div className="opening-verdict stack">
      <div className="small">
        <b>{reps.length === 1 ? t('oc.repNamed', { name: reps[0].name }) : t('oc.rep')}</b> {text}
      </div>
      <div className="row wrap" style={{ gap: 8 }}>
        {action}
        {picker}
      </div>
    </div>
  );
}

const pctOf = (x: number | null) => (x === null ? '–' : `${Math.round(x)}%`);

function PositionCard({
  pos,
  line,
  a,
  verdict,
  keys,
  side,
  justPlayed,
  nextMoment,
  onGo,
  onPlay,
  onBuild,
}: {
  pos: number;
  line: ReturnType<typeof gameLine>;
  a: NonNullable<PlayedGame['analysis']>;
  verdict?: MoveVerdict;
  keys: string[];
  side: Side;
  justPlayed?: KeyMoment;
  nextMoment?: KeyMoment;
  onGo: (p: number) => void;
  onPlay: () => void;
  onBuild?: () => void;
}) {
  const prev = pos > 0 ? line[pos - 1] : null;
  const bestBefore = pos > 0 ? a.best[pos - 1] : null;
  const bestSan = bestBefore && prev && bestBefore !== prev.uci ? playUci(keys[pos - 1], bestBefore)?.san : null;
  const label = verdict?.miss ? JUDGMENT_NAMES.miss : verdict?.judgment ? JUDGMENT_NAMES[verdict.judgment] : null;
  return (
    <div className="card card-pad stack">
      <div className="row wrap">
        <b>{prev ? `${moveNo(pos - 1)}${prev.san}` : t('tr.start')}</b>
        {label && <span className={`badge kind-${verdict?.miss ? 'miss' : verdict?.judgment}`}>{label}</span>}
        <span className="spacer" />
        <span className="num muted">{formatEval(a.evals[pos])}</span>
      </div>
      {label && bestSan && <div className="small">{t('gr.preferred', { move: `${moveNo(pos - 1)}${bestSan}` })}</div>}
      {justPlayed && (
        <div>
          <button className="btn sm primary" onClick={() => onGo(justPlayed.ply)}>
            <Icon name="target" size={14} /> {t('gr.reviewMistake')}
          </button>
        </div>
      )}
      {nextMoment && !justPlayed && (
        <div className="small muted">
          {t('gr.nextMistake')}{' '}
          <a href="#" onClick={(e) => (e.preventDefault(), onGo(nextMoment.ply))}>
            {moveNo(nextMoment.ply)}
            {line[nextMoment.ply].san}
          </a>
        </div>
      )}
      <div className="row wrap" style={{ gap: 6 }}>
        <button className="btn sm ghost" onClick={onPlay}>
          <Icon name="play" size={14} /> {t('gr.playHereVs')}
        </button>
        {onBuild && (
          <button className="btn sm ghost" onClick={onBuild}>
            <Icon name="board" size={14} /> {t('gr.openBuild')}
          </button>
        )}
        <a className="btn sm ghost" href={lichessAnalysisUrl(keys[pos], side, pos)} target="_blank" rel="noreferrer">
          <Icon name="external" size={14} /> {t('tr.lichess')}
        </a>
      </div>
    </div>
  );
}

function RetryPanel({
  retry,
  played,
  idea,
  onHint,
  onReveal,
  onAgain,
  onStop,
  onPlay,
  carded,
  onCard,
}: {
  retry: Retry;
  played: string;
  idea: string;
  onHint: () => void;
  onReveal: () => void;
  onAgain: () => void;
  onStop: () => void;
  onPlay: () => void;
  carded: boolean;
  onCard: () => void;
}) {
  const m = retry.moment;
  const no = moveNo(m.ply);
  const finished = retry.state === 'solved' || retry.state === 'revealed';
  let feedback: React.ReactNode;
  let cls = 'info';
  if (retry.state === 'try') feedback = <>{t('gr.tryFind', { move: `${no}${played}` })}</>;
  else if (retry.state === 'checking') feedback = <>{t('mt.checking', { move: retry.tried ?? '' })}</>;
  else if (retry.state === 'wrong')
    feedback = retry.tried === played ? <>{t('gr.thatPlayed')}</> : <>{t('gr.notGood', { move: retry.tried ?? '' })}</>;
  else if (retry.state === 'solved') {
    cls = 'good';
    feedback = (
      <>
        {retry.tried}!{' '}
        {retry.tried === m.best[0]
          ? t('gr.best')
          : retry.goodToo
            ? t('mt.asStrong', { best: m.best[0] })
            : t('mt.goodToo', { best: m.best[0] })}
      </>
    );
  } else feedback = <>{t('mt.wasMove', { move: `${no}${m.best[0]}` })}</>;
  if (retry.state === 'wrong') cls = 'bad';
  return (
    <div className="card card-pad stack">
      <div className={`feedback ${cls}`}>{feedback}</div>
      {!finished && retry.hints > 0 && (
        <div className="small stack" style={{ gap: 2 }}>
          <div>
            <span className="muted">{t('gr.hint')}</span> {t('gr.circled')}
          </div>
          {retry.hints > 1 && (
            <div>
              <span className="muted">{t('gr.hint')}</span> {idea}
            </div>
          )}
        </div>
      )}
      {finished && (
        <div className="small">
          <span className="muted">{t('gr.engineLine')}</span>
          {no} {m.line.join(' ')}
        </div>
      )}
      {finished && m.threat && <div className="small muted">{t('gr.threatened', { move: m.threat[0] })}</div>}
      <div className="row wrap">
        {!finished && (
          <>
            <button className="btn" onClick={onHint} disabled={retry.hints >= 2 || retry.state === 'checking'} title={t('gr.hintTitle')}>
              <Icon name="hint" size={16} /> {retry.hints ? t('gr.anotherHint') : t('gr.hintBtn')}
            </button>
            <button className="btn ghost" onClick={onReveal}>
              <Icon name="eye" size={16} /> {t('gr.showMove')}
            </button>
          </>
        )}
        {finished && (
          <>
            <button className="btn primary" onClick={onPlay}>
              <Icon name="play" size={16} /> {t('gr.playOut')}
            </button>
            <button className={`btn ${carded ? 'mine' : ''}`} onClick={onCard}>
              <Icon name={carded ? 'check' : 'plus'} size={16} /> {carded ? t('gr.inMistakes') : t('gr.trainThis')}
            </button>
            <button className="btn ghost" onClick={onAgain}>
              {t('gr.again')}
            </button>
          </>
        )}
        <span className="spacer" />
        <button className="btn ghost" onClick={onStop}>
          {t('gr.done')}
        </button>
      </div>
    </div>
  );
}
