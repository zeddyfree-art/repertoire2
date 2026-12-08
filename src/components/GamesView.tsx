import { useMemo, useState } from 'react';
import { divide, formatEval, isLearnable, JUDGMENT_NAMES, moveNo, summarize, type KeyMoment } from '../lib/analysis';
import { needsAnalysis, pauseQueue, useAnalysisQueue } from '../lib/analyzer';
import { START_KEY } from '../lib/chess';
import { gameLabel, gameLine, outcome, SPEED_NAMES, tcShort, type GameSpeed, type PlayedGame } from '../lib/games';
import { gamesOf, lichessGamesWithoutClocks, useGames } from '../lib/gamesStore';
import { fetchLichessGamesByIds } from '../lib/lichessGames';
import { toPlayedGame } from '../lib/games';
import { cardFromMoment, mistakeId } from '../lib/mistakes';
import { activeProfile, useApp } from '../lib/store';
import { keepAwakeWanted, setKeepAwake, wakeLockSupported } from '../lib/wakeLock';
import { Dialog } from './Dialog';
import { t, useLang } from '../lib/i18n';
import { GameReview } from './GameReview';
import { Icon } from './Icon';
import { fetchNewLichessGames, hasFetchedBefore, ImportGamesDialog } from './ImportGamesDialog';
import { InsightsView } from './InsightsView';
import { GameActions } from './GameActions';
import { RatingDiff } from './RatingDiff';
import { themesOf } from '../lib/themes';
import { ThemeChips } from './ThemeChips';


export function GamesView() {
  useLang();
  const openId = useApp((s) => s.openGameId);
  const game = useGames((s) => (openId ? s.data.games.find((g) => g.id === openId) : undefined));
  if (openId && game) return <GameReview key={game.id} game={game} />;
  return <GamesList />;
}

/** A moment of a game that could become a training card. */
export interface Suggestion {
  game: PlayedGame;
  moment: KeyMoment;
  /** The position already has a card. */
  carded: boolean;
}

/** Your mistakes in analysed games that are not cards yet and that you did not set aside. */
export function suggestionsFor(games: PlayedGame[], cardIds: Set<string>): Suggestion[] {
  const out: Suggestion[] = [];
  for (const game of games) {
    const a = game.analysis;
    if (!a || needsAnalysis(game)) continue;
    const line = gameLine(game.moves);
    for (const moment of a.moments) {
      if (game.dismissed?.includes(moment.ply)) continue;
      const key = moment.ply === 0 ? START_KEY : line[moment.ply - 1]?.to;
      if (!key) continue;
      const carded = cardIds.has(mistakeId(game.profileId, key));
      if (!carded) out.push({ game, moment, carded });
    }
  }
  return out;
}

function GamesList() {
  const profile = useApp(activeProfile)!;
  const mistakes = useApp((s) => s.data.mistakes);
  const all = useGames((s) => s.data);
  const queue = useAnalysisQueue();
  // Practice games against Maia have their own list under Play; they would skew what Insights says about your real games.
  const games = useMemo(() => gamesOf(all, profile.id).filter((g) => g.source !== 'practice'), [all, profile.id]);
  const [importing, setImporting] = useState(false);
  const [choosing, setChoosing] = useState(false);
  const [speed, setSpeed] = useState<GameSpeed | null>(null);
  const [limit, setLimit] = useState(60);
  const [tab, setTabState] = useState<'games' | 'insights'>(() => (localStorage.getItem('repertoire2-games-tab') === 'insights' ? 'insights' : 'games'));
  const [fetching, setFetching] = useState(false);
  const setTab = (next: 'games' | 'insights') => {
    setTabState(next);
    try {
      localStorage.setItem('repertoire2-games-tab', next);
    } catch {
      /* ignore */
    }
  };
  const showToast = useApp((s) => s.showToast);
  const fetchNew = async () => {
    setFetching(true);
    try {
      const r = await fetchNewLichessGames(profile);
      if (!r) setImporting(true);
      else showToast(r.added ? t('gv.newFromLichess', { n: r.added }) : t('gv.noNew'));
    } catch (e) {
      showToast((e as Error).message);
    } finally {
      setFetching(false);
    }
  };

  const cardIds = useMemo(() => new Set((mistakes ?? []).map((m) => m.id)), [mistakes]);
  const suggestions = useMemo(() => suggestionsFor(games, cardIds), [games, cardIds]);
  const waiting = games.filter(needsAnalysis).length;
  const speeds = [...new Set(games.map((g) => g.speed).filter(Boolean))] as GameSpeed[];
  const shown = speed ? games.filter((g) => g.speed === speed) : games;
  const current = queue.current ? all.games.find((g) => g.id === queue.current) : undefined;

  return (
    <div className="stack studio-games-layout">
      <div className="card card-pad stack studio-games-library">
        <div className="row wrap">
          <h2>{t('gv.library')}</h2>
          <span className="muted">{profile.name}</span>
          <span className="spacer" />
          {profile.lichess && hasFetchedBefore(profile.id) && (
            <button className="btn" disabled={fetching} onClick={fetchNew} title={t('gv.fetchTitle', { name: profile.lichess })}>
              <Icon name="refresh" size={16} /> {fetching ? t('gv.fetching') : t('gv.fetchNew')}
            </button>
          )}
          <button className="btn primary" onClick={() => setImporting(true)}>
            <Icon name="download" size={16} /> {t('gv.addGames')}
          </button>
        </div>
        {games.length > 0 && (
          <div className="studio-games-kpis" aria-label={t('gv.stats')}>
            <div><span>{t('gv.kImported')}</span><strong>{games.length}</strong></div>
            <div><span>{t('gv.kAnalysed')}</span><strong>{games.filter((g) => !!g.analysis && !needsAnalysis(g)).length}</strong></div>
            <div><span>{t('gv.kReady')}</span><strong>{waiting}</strong></div>
            <div><span>{t('gv.kMoments')}</span><strong>{suggestions.length}</strong></div>
          </div>
        )}
        {games.length > 0 && (
          <div className="deck-tabs view-tabs" role="tablist">
            <button role="tab" aria-selected={tab === 'games'} className={tab === 'games' ? 'on' : ''} onClick={() => setTab('games')}>
              {t('gv.tabGames')} <span className="faint">{games.length}</span>
            </button>
            <button role="tab" aria-selected={tab === 'insights'} className={tab === 'insights' ? 'on' : ''} onClick={() => setTab('insights')}>
              {t('gv.tabInsights')}
            </button>
          </div>
        )}

        {games.length === 0 ? (
          <div className="empty stack" style={{ gap: 10 }}>
            <div>{t('gv.empty1')}</div>
            <div>{t('gv.empty2')}</div>
            <div>
              <button className="btn primary" onClick={() => setImporting(true)}>
                <Icon name="download" size={16} /> {t('gv.addFirst')}
              </button>
            </div>
          </div>
        ) : (
          <>
            {(waiting > 0 || queue.error) && <AnalysisNotice waiting={waiting} current={current} />}
            <ClockUpdateNotice games={games} />
            {tab === 'games' && <GameActions games={games} profileId={profile.id} suggestions={suggestions} onChoose={() => setChoosing(true)} />}
            {tab === 'games' && speeds.length > 1 && (
              <div className="filter-row">
                <button type="button" aria-pressed={speed === null} className={`chip ${speed === null ? 'on' : ''}`} onClick={() => setSpeed(null)}>
                  {t('gv.allN', { n: games.length })}
                </button>
                {speeds.map((s) => (
                  <button type="button" key={s} aria-pressed={speed === s} className={`chip ${speed === s ? 'on' : ''}`} onClick={() => setSpeed(s)}>
                    {SPEED_NAMES[s]} ({games.filter((g) => g.speed === s).length})
                  </button>
                ))}
              </div>
            )}
            {tab === 'games' && (
              <div className="game-list">
                {shown.slice(0, limit).map((g) => (
                  <GameRow key={g.id} game={g} analysing={queue.current === g.id} />
                ))}
              </div>
            )}
            {tab === 'games' && shown.length > limit && (
              <button className="btn ghost" onClick={() => setLimit((l) => l + 100)}>
                {t('gv.more', { n: shown.length - limit })}
              </button>
            )}
          </>
        )}
      </div>
      {games.length > 0 && tab === 'insights' && (
        <InsightsView games={games} profileId={profile.id} suggestions={suggestions} onChoose={() => setChoosing(true)} />
      )}
      {importing && <ImportGamesDialog profile={profile} onClose={() => setImporting(false)} />}
      {choosing && <ChooseCardsDialog suggestions={suggestions} onClose={() => setChoosing(false)} />}
    </div>
  );
}

/** Why these Lichess games have no clock times: fetched before the app kept them, or added from a PGN file without them. */
function clockReason(games: readonly PlayedGame[]): string {
  const fromFile = games.filter((g) => g.source === 'pgn').length;
  if (!fromFile) return t('gv.reasonFetched');
  if (fromFile === games.length) return games.length === 1 ? t('gv.reasonFile1') : t('gv.reasonFileN');
  return t('gv.reasonBoth');
}

/** Lichess games without clock times (fetched before the app kept them, or from a PGN file without them): fetch them
 *  from Lichess to add the times (nothing else changes). */
function ClockUpdateNotice({ games }: { games: PlayedGame[] }) {
  const missing = useMemo(() => lichessGamesWithoutClocks(games), [games]);
  const [busy, setBusy] = useState(false);
  const [count, setCount] = useState(0);
  const showToast = useApp((s) => s.showToast);
  if (!missing.length) return null;
  const update = async () => {
    setBusy(true);
    setCount(0);
    try {
      const byId = new Map(missing.map((g) => [g.id.split('|lichess:')[1], g]));
      const fetched = await fetchLichessGamesByIds([...byId.keys()], setCount);
      const again = fetched.flatMap((f) => {
        const old = byId.get(f.sourceId.replace('lichess:', ''));
        return old ? [toPlayedGame(f, old.profileId, old.myColor, 'lichess')] : [];
      });
      const { updated } = useGames.getState().addGames(again);
      showToast(updated ? t('gv.clocksAdded', { n: updated }) : t('gv.noClocks'));
    } catch (e) {
      showToast((e as Error).message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="notice small row wrap">
      <Icon name="refresh" size={16} />
      <span style={{ flex: 1 }}>
        {t('gv.clockNotice', { n: missing.length, reason: clockReason(missing) })}
      </span>
      <button className="btn sm" disabled={busy} onClick={update}>
        {busy ? t('gv.fetchingN', { n: count || '' }) : t('gv.addClocks')}
      </button>
    </div>
  );
}

/** How the analysis is doing, and what happens if you leave. */
function AnalysisNotice({ waiting, current }: { waiting: number; current?: PlayedGame }) {
  const queue = useAnalysisQueue();
  const [awake, setAwake] = useState(keepAwakeWanted);
  return (
    <div className="notice small stack" style={{ gap: 6 }}>
      <div className="row wrap">
        {queue.error ? (
          <span style={{ flex: 1 }}>{queue.error}</span>
        ) : (
          <span style={{ flex: 1 }}>
            {queue.paused
              ? t('gv.paused', { n: waiting })
              : queue.held
                ? t('gv.held', { n: waiting })
                : current
                  ? t('gv.analysing', { game: gameLabel(current), pct: Math.round(queue.progress * 100), n: waiting })
                  : t('gv.waiting', { n: waiting })}
          </span>
        )}
        <button className="btn sm" onClick={() => pauseQueue(!queue.paused)}>
          {queue.paused || queue.error ? t('gv.resume') : t('gv.pause')}
        </button>
      </div>
      {!queue.paused && !queue.error && (
        <div className="muted">
          {t('gv.runsHelp')}
        </div>
      )}
      {wakeLockSupported && queue.running && (
        <label className="row" style={{ gap: 6, cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={awake}
            onChange={(e) => {
              setAwake(e.target.checked);
              setKeepAwake(e.target.checked);
            }}
          />
          {t('gv.awake')}
        </label>
      )}
    </div>
  );
}

/** In the top bar while games are being analysed (elsewhere than in Games): how many are left. */
export function AnalysisPill() {
  const queue = useAnalysisQueue();
  const view = useApp((s) => s.view);
  const setView = useApp((s) => s.setView);
  const waiting = useGames((s) => s.data.games.filter(needsAnalysis).length);
  if (view === 'games' || !waiting || !(queue.running || queue.held)) return null;
  return (
    <button
      className="btn sm ghost analysis-pill"
      onClick={() => setView('games')}
      title={queue.held ? t('gv.pillHeld', { n: waiting }) : t('gv.pillRun', { n: waiting })}
    >
      <Icon name="games" size={14} />
      <span className="num">{waiting}</span>
    </button>
  );
}

const RESULT_CLASS = { win: 'mine', loss: 'gap', draw: '' } as const;
const OUTCOME_KEY = { win: 'gv.win', loss: 'gv.loss', draw: 'gv.draw' } as const;

export function GameRow({ game, analysing, rating }: { game: PlayedGame; analysing: boolean; rating?: { before: number; after: number } }) {
  const openGame = useApp((s) => s.openGame);
  const o = outcome(game);
  const cls = o ? RESULT_CLASS[o] : '';
  const letter = o === 'win' ? t('gv.badgeW') : o === 'loss' ? t('gv.badgeL') : o === 'draw' ? '½' : '·';
  const a = !needsAnalysis(game) ? game.analysis : undefined;
  const summary = useMemo(() => {
    if (!a) return null;
    const keys = [START_KEY, ...gameLine(game.moves).map((m) => m.to)];
    return summarize(a.evals, divide(keys), game.myColor);
  }, [a, game.moves, game.myColor]);

  return (
    <button className="game-row" onClick={() => openGame(game.id)}>
      <span className={`badge result ${cls}`} title={t(o ? OUTCOME_KEY[o] : 'gv.unfinished')}>
        {letter}
      </span>
      <span className="game-main">
        <b>{gameLabel(game)}</b>
        <span className="small muted">
          {game.myColor === 'white' ? `♔ ${t('hv.white')}` : `♚ ${t('hv.black')}`}
          {game.source === 'practice' ? ` · ${tcShort(game.timeControl) ?? t('pv.noClock')}` : game.speed ? ` · ${SPEED_NAMES[game.speed]}` : ''}
          {game.source === 'pawnquest' && <> · <span className="badge accent">Pawnquest</span></>}
          {rating && (
            <>
              {t('gv.rated')}
              <RatingDiff before={rating.before} after={rating.after} />
            </>
          )}
          {game.opening ? ` · ${game.opening}` : ''}
          {t('gv.moves', { n: Math.ceil(game.moves.length / 2) })}
        </span>
      </span>
      <span className="game-stats small">
        {summary ? (
          <>
            <span title={t('gv.accuracy')}>
              <b>{Math.round(summary.accuracy ?? 0)}%</b>
            </span>
            {summary.blunders + summary.misses > 0 && <span className="sym bad">{summary.blunders + summary.misses}×??</span>}
            {summary.mistakes > 0 && <span className="sym mistake">{summary.mistakes}×?</span>}
          </>
        ) : (
          <span className="faint">{analysing ? t('gv.analysingShort') : t('gv.waitingShort')}</span>
        )}
      </span>
    </button>
  );
}

/** Pick which mistakes become cards. The learnable ones are ticked; what you leave unticked is not suggested again. */
export function ChooseCardsDialog({ suggestions, onClose }: { suggestions: Suggestion[]; onClose: () => void }) {
  const addMistakes = useApp((s) => s.addMistakes);
  const showToast = useApp((s) => s.showToast);
  const profiles = useApp((s) => s.data.profiles);
  const [ticked, setTicked] = useState(() => new Set(suggestions.filter((s) => isLearnable(s.moment)).map((s) => `${s.game.id}#${s.moment.ply}`)));
  const id = (s: Suggestion) => `${s.game.id}#${s.moment.ply}`;
  const byGame = useMemo(() => {
    const m = new Map<string, Suggestion[]>();
    for (const s of suggestions) m.set(s.game.id, [...(m.get(s.game.id) ?? []), s]);
    return [...m.values()];
  }, [suggestions]);

  const apply = (dismissRest: boolean) => {
    const chosen = suggestions.filter((s) => ticked.has(id(s)));
    const cards = chosen.map((s) => {
      const p = profiles.find((x) => x.id === s.game.profileId);
      return cardFromMoment(s.game, s.moment, s.game.analysis?.maiaRating ?? p?.rating);
    });
    const added = cards.length ? addMistakes(cards) : 0;
    if (dismissRest) {
      const { updateGame } = useGames.getState();
      for (const group of byGame) {
        const rest = group.filter((s) => !ticked.has(id(s))).map((s) => s.moment.ply);
        if (rest.length) updateGame(group[0].game.id, (g) => ({ ...g, dismissed: [...new Set([...(g.dismissed ?? []), ...rest])] }));
      }
    }
    if (added) showToast(t('ga.added', { n: added }));
    onClose();
  };

  const toggle = (s: Suggestion) =>
    setTicked((t) => {
      const n = new Set(t);
      if (n.has(id(s))) n.delete(id(s));
      else n.add(id(s));
      return n;
    });

  return (
    <Dialog title={t('gv.chooseTitle')} onClose={onClose}>
      <div className="small muted">
        {t('gv.chooseHelp')}
      </div>
      <div className="choose-list">
        {byGame.map((group) => (
          <div key={group[0].game.id} className="stack" style={{ gap: 4 }}>
            <div className="small faint">{gameLabel(group[0].game)}</div>
            {group.map((s) => {
              const m = s.moment;
              const line = gameLine(s.game.moves);
              return (
                <label key={id(s)} className="choose-row">
                  <input type="checkbox" checked={ticked.has(id(s))} onChange={() => toggle(s)} />
                  <span>
                    <b>
                      {moveNo(m.ply)}
                      {line[m.ply]?.san}
                    </b>{' '}
                    <span className={`badge kind-${m.kind}`}>{JUDGMENT_NAMES[m.kind]}</span> → {m.best[0]}{' '}
                    <span className="muted small">
                      ({formatEval(m.bestEval)} → {formatEval(m.playedEval)})
                      {m.maia ? t('gv.findIt', { n: Math.round(m.maia.best * 100) }) : ''}
                    </span>{' '}
                    <ThemeChips
                      themes={themesOf({
                        key: m.ply === 0 ? line[0].from : line[m.ply - 1].to,
                        side: s.game.myColor,
                        played: line[m.ply].san,
                        line: m.line,
                        reply: m.reply,
                        threat: m.threat,
                        bestEval: m.bestEval,
                      })}
                    />
                  </span>
                </label>
              );
            })}
          </div>
        ))}
      </div>
      <div className="row wrap" style={{ justifyContent: 'flex-end' }}>
        <button className="btn ghost" onClick={onClose} title={t('gv.laterTitle')}>
          {t('banner.later')}
        </button>
        <button className="btn primary" disabled={!ticked.size && !suggestions.length} onClick={() => apply(true)}>
          {ticked.size ? t('gv.addCards', { n: ticked.size }) : t('gv.addNone')}
        </button>
      </div>
      <div className="help">{t('gv.unticked')}</div>
    </Dialog>
  );
}
