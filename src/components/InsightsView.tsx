import { useEffect, useMemo, useRef, useState } from 'react';
import { PHASES, PHASE_NAMES as NAMES, type Phase } from '../lib/analysis';
import { formatDate, gameLabel, SPEED_NAMES, type GameSpeed, type PlayedGame } from '../lib/games';
import {
  analysedFacts,
  computeInsights,
  filterGames,
  prepSummary,
  weakestPhase,
  type InsightFilter,
  type Insights,
  type Period,
  type PrepSummary,
} from '../lib/insights';
import { inPlay, type Repertoire } from '../lib/repertoire';
import { ALL_IN_PLAY, scopedRepsBoth, useRepScope, useScopeOf } from '../lib/repScope';
import { RepScopePicker } from './RepScopePicker';
import { GameActions } from './GameActions';
import type { Suggestion } from './GamesView';
import { THEME_ADVICE, THEME_NAMES } from '../lib/themes';
import { mistakeCounts } from '../lib/mistakes';
import { useApp } from '../lib/store';
import { Icon } from './Icon';
import { rich, t, useLang, type MessageKey } from '../lib/i18n';

const PERIODS: { id: Period; label: MessageKey }[] = [
  { id: 'week', label: 'ig.week' },
  { id: 'month', label: 'ig.month' },
  { id: 'quarter', label: 'in.quarter' },
  { id: 'year', label: 'ig.year' },
  { id: 'all', label: 'ig.all' },
];

const PHASE_NAMES: Record<Phase | 'gradual', string> = {
  get opening() { return NAMES.opening; },
  get middlegame() { return NAMES.middlegame; },
  get endgame() { return NAMES.endgame; },
  get gradual() { return t('in.gradual'); },
};

const pct = (x: number | null, digits = 0) => (x === null ? '–' : `${x.toFixed(digits)}%`);

function readFilter(profileId: string): InsightFilter {
  try {
    const f = JSON.parse(localStorage.getItem(`repertoire2-insights-${profileId}`) ?? 'null');
    if (f) return f;
  } catch {
    /* ignore */
  }
  return { period: 'all', speeds: [], color: 'both' };
}

/** What your analysed games say together: where you lose points, and what to work on. */
export function InsightsView({ games, profileId, suggestions: allSuggestions, onChoose }: { games: PlayedGame[]; profileId: string; suggestions: Suggestion[]; onChoose: () => void }) {
  useLang();
  const allReps = useApp((s) => s.data.repertoires);
  const reps = useMemo(() => allReps.filter((r) => r.profileId === profileId), [allReps, profileId]);
  const mistakes = useApp((s) => s.data.mistakes);
  const [filter, setFilter] = useState<InsightFilter>(() => readFilter(profileId));
  useEffect(() => {
    try {
      localStorage.setItem(`repertoire2-insights-${profileId}`, JSON.stringify(filter));
    } catch {
      /* ignore */
    }
  }, [filter, profileId]);

  const shown = useMemo(() => filterGames(games, filter), [games, filter]);
  // The mistakes waiting for your choice, in the games of this selection.
  const suggestionList = useMemo(() => {
    const ids = new Set(shown.map((g) => g.id));
    return allSuggestions.filter((s) => ids.has(s.game.id));
  }, [shown, allSuggestions]);
  const suggestions = suggestionList.length;
  // Your games are checked against the repertoires you play now, or the one you picked (also a study repertoire).
  const scope = useScopeOf(profileId);
  const checked = useMemo(() => scopedRepsBoth(reps, profileId, scope), [reps, profileId, scope]);
  const i = useMemo(() => computeInsights(shown, checked), [shown, checked]);
  const speeds = [...new Set(games.map((g) => g.speed).filter(Boolean))] as GameSpeed[];
  const cards = mistakeCounts((mistakes ?? []).filter((m) => m.profileId === profileId));
  const toggleSpeed = (s: GameSpeed) => setFilter((f) => ({ ...f, speeds: f.speeds.includes(s) ? f.speeds.filter((x) => x !== s) : [...f.speeds, s] }));

  return (
    <div className="stack insights">
      <div className="filter-row insights-filters">
        {PERIODS.map((p) => (
          <span key={p.id} className={`chip ${filter.period === p.id ? 'on' : ''}`} onClick={() => setFilter((f) => ({ ...f, period: p.id }))}>
            {t(p.label)}
          </span>
        ))}
        <span className="filter-sep" />
        {speeds.length > 1 &&
          speeds.map((s) => (
            <span key={s} className={`chip ${filter.speeds.includes(s) ? 'on' : ''}`} onClick={() => toggleSpeed(s)}>
              {SPEED_NAMES[s]}
            </span>
          ))}
        {speeds.length > 1 && <span className="filter-sep" />}
        {(['both', 'white', 'black'] as const).map((c) => (
          <span key={c} className={`chip ${filter.color === c ? 'on' : ''}`} onClick={() => setFilter((f) => ({ ...f, color: c }))}>
            {c === 'both' ? t('in.both') : c === 'white' ? `♔ ${t('hv.white')}` : `♚ ${t('hv.black')}`}
          </span>
        ))}
        {reps.length > 0 && profileId && (
          <>
            <span className="filter-sep" />
            <RepScopePicker profileId={profileId} label={t('in.rep')} />
          </>
        )}
      </div>

      <div className="small muted">
        {i.analysed === 0
          ? shown.length
            ? t('in.noAnalysed')
            : t('in.noGames')
          : t('in.basedOn', { n: i.analysed, rest: i.total > i.analysed ? t('in.toAnalyse', { n: i.total - i.analysed }) : '' })}
        {i.analysed > 0 && i.analysed < 10 && t('in.few')}
      </div>

      {/* What you can do first: your repertoire against your games, then the mistake cards; the statistics after. */}
      <GameActions
        games={shown}
        profileId={profileId}
        suggestions={suggestionList}
        onChoose={onChoose}
        empty={shown.length > 0 && <div className="small muted">{t('in.nothing')}</div>}
      />
      {i.analysed > 0 && reps.length > 0 && <RepertoireCard games={shown} reps={reps} />}

      <div className="card card-pad row wrap">
        <Icon name="train" size={18} />
        <span style={{ flex: 1 }}>
          {rich('in.myMistakes', { n: cards.total })}
          {cards.due ? t('in.due', { n: cards.due }) : ''}
          {suggestions ? t('in.waitingChoice', { n: suggestions }) : ''}
        </span>
        {suggestions > 0 && (
          <button className="btn sm" onClick={onChoose}>
            {t('in.chooseCards')}
          </button>
        )}
        <TrainButton />
      </div>

      {i.analysed > 0 && (
        <>
          <h3 className="insights-heading">{t('in.stats')}</h3>
          <Tiles i={i} />
          <div className="insights-grid">
            <div className="stack insights-col">
              <PhaseCard i={i} />
              <DecidedCard i={i} />
            </div>
            <div className="stack insights-col">
              <MistakesCard i={i} />
              <ThemesCard i={i} />
              <TimeCard i={i} />
              <TrendCard i={i} games={shown} />
              <OpeningsCard i={i} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function TrainButton() {
  const { setTrainDeck, setView } = useApp.getState();
  return (
    <button
      className="btn sm primary"
      onClick={() => {
        setTrainDeck('mistakes');
        setView('train');
      }}
    >
      {t('in.train')}
    </button>
  );
}

function Tiles({ i }: { i: Insights }) {
  const n = i.results.win + i.results.draw + i.results.loss;
  const score = n ? ((i.results.win + i.results.draw / 2) / n) * 100 : null;
  return (
    <div className="tiles">
      <div className="tile">
        <span className="tile-label">{t('in.score')}</span>
        <span className="tile-value">{pct(score)}</span>
        <span className="tile-sub">
          {t('in.wdl', { w: i.results.win, d: i.results.draw, l: i.results.loss })}
        </span>
      </div>
      <div className="tile">
        <span className="tile-label">{t('in.yourAcc')}</span>
        <span className="tile-value">{pct(i.accuracy.mine)}</span>
        <span className="tile-sub">{t('in.oppAcc', { p: pct(i.accuracy.theirs) })}</span>
      </div>
      <div className="tile">
        <span className="tile-label">{t('in.bigPerGame')}</span>
        <span className="tile-value">{i.blundersPerGame === null ? '–' : i.blundersPerGame.toFixed(1)}</span>
        <span className="tile-sub">{t('in.bm')}</span>
      </div>
      <div className="tile">
        <span className="tile-label">{t('in.converted')}</span>
        <span className="tile-value">{i.winning.games ? t('in.xOfY', { a: i.winning.won, b: i.winning.games }) : '–'}</span>
        <span className="tile-sub">{t('in.convertedSub')}</span>
      </div>
    </div>
  );
}

/** Where on the 50–100% scale of the phase dot plot a value sits. */
const onScale = (v: number) => `${Math.max(0, Math.min(100, ((v - 50) / 50) * 100))}%`;

function PhaseCard({ i }: { i: Insights }) {
  const weak = weakestPhase(i);
  return (
    <div className="card card-pad stack">
      <h3>{t('in.byPhase')}</h3>
      <div className="phase-rows">
        <div className="phase-row head small faint">
          <span />
          <span className="scale">
            <span>50%</span>
            <span>75%</span>
            <span>100%</span>
          </span>
          <span className="phase-val">{t('in.you')}</span>
          <span className="phase-err" title={t('in.per10Title')}>
            /10
          </span>
        </div>
        {PHASES.map((p) => {
          const x = i.phases[p];
          return (
            <div key={p} className="phase-row">
              <span className="phase-name">
                {PHASE_NAMES[p]}
                <span className="small faint">{t('in.games', { n: x.games })}</span>
              </span>
              <div className="dotplot" title={t('in.dotTitle', { mine: pct(x.mine, 1), theirs: pct(x.theirs, 1) })}>
                <div className="dp-track" />
                {x.theirs !== null && <div className="dp-dot theirs" style={{ left: onScale(x.theirs) }} />}
                {x.mine !== null && <div className="dp-dot mine" style={{ left: onScale(x.mine) }} />}
              </div>
              <span className="num phase-val">
                <b>{pct(x.mine)}</b>
              </span>
              <span className="num small muted phase-err" title={t('in.per10Title')}>
                {x.errorsPer10 === null ? '–' : x.errorsPer10.toFixed(1)}
              </span>
            </div>
          );
        })}
      </div>
      <div className="legend small muted">
        <span>
          <i className="key-dot mine" /> {t('in.yourAccKey')}
        </span>
        <span>
          <i className="key-dot theirs" /> {t('in.oppsKey')}
        </span>
        <span>{t('in.per10Key')}</span>
      </div>
      <div className="takeaway">
        {weak
          ? t('in.weakest', { phase: PHASE_NAMES[weak].toLowerCase() })
          : t('in.noWeak')}
      </div>
    </div>
  );
}

function CountBars({ counts, order }: { counts: Record<string, number>; order: string[] }) {
  const max = Math.max(1, ...order.map((k) => counts[k]));
  return (
    <div className="count-bars">
      {order.map((k) => (
        <div key={k} className="count-row">
          <span className="count-name">{PHASE_NAMES[k as Phase]}</span>
          <div className="hbar plain">{counts[k] > 0 && <div className="hbar-fill" style={{ width: `${(counts[k] / max) * 100}%` }} />}</div>
          <span className="num count-val">{counts[k]}</span>
        </div>
      ))}
    </div>
  );
}

function DecidedCard({ i }: { i: Insights }) {
  const order = ['opening', 'middlegame', 'endgame', 'gradual'];
  const losses = i.results.loss;
  const top = losses ? (order.slice(0, 3) as Phase[]).sort((a, b) => i.lossesDecided[b] - i.lossesDecided[a])[0] : null;
  const notConverted = i.winning.games - i.winning.won;
  return (
    <div className="card card-pad stack">
      <h3>{t('in.turned')}</h3>
      <div className="small muted">{t('in.lostSub')}</div>
      {losses ? <CountBars counts={i.lossesDecided} order={order} /> : <div className="small faint">{t('in.noLosses')}</div>}
      <div className="small muted">{t('in.wonSub')}</div>
      {i.results.win ? <CountBars counts={i.winsDecided} order={order} /> : <div className="small faint">{t('in.noWins')}</div>}
      <div className="takeaway">
        {top && i.lossesDecided[top] > 0 ? t('in.mostLosses', { phase: PHASE_NAMES[top].toLowerCase() }) : ''}
        {notConverted > 0
          ? t('in.notConverted', { n: i.winning.games, k: notConverted })
          : i.winning.games
            ? t('in.allConverted')
            : ''}
        {i.losing.games > 0 ? t('in.saved', { k: i.losing.saved, n: i.losing.games }) : ''}
      </div>
    </div>
  );
}

function MistakesCard({ i }: { i: Insights }) {
  const e = i.errors;
  const mv = i.missedMoveTypes;
  const types = mv.capture + mv.check + mv.quiet;
  const share = (x: number) => (types ? Math.round((x / types) * 100) : 0);
  let advice = '';
  if (e.total >= 3) {
    if (e.threats / e.total >= 0.35) advice = t('in.adThreat');
    else if (e.misses / e.total >= 0.35) advice = t('in.adMiss');
    else if (share(mv.capture) + share(mv.check) >= 60) advice = t('in.adForcing');
    else if (share(mv.quiet) >= 60) advice = t('in.adQuiet');
  }
  return (
    <div className="card card-pad stack">
      <h3>{t('in.yourMistakes')}</h3>
      <div className="mistake-kinds">
        <div>
          <b className="num">{e.misses}</b>
          <span>{t('in.missed')}</span>
          <span className="small faint">{t('in.missedSub')}</span>
        </div>
        <div>
          <b className="num">{e.threats}</b>
          <span>{t('in.threats')}</span>
          <span className="small faint">{t('in.threatsSub')}</span>
        </div>
        <div>
          <b className="num">{e.other}</b>
          <span>{t('in.other')}</span>
          <span className="small faint">{t('in.otherSub')}</span>
        </div>
      </div>
      {types > 0 && (
        <>
          <div className="small muted">{t('in.betterWas')}</div>
          <div className="split-bar" role="img" aria-label={t('in.splitAria', { a: share(mv.capture), b: share(mv.check), c: share(mv.quiet) })}>
            {mv.capture > 0 && <div className="seg s1" style={{ flex: mv.capture }} />}
            {mv.check > 0 && <div className="seg s2" style={{ flex: mv.check }} />}
            {mv.quiet > 0 && <div className="seg s3" style={{ flex: mv.quiet }} />}
          </div>
          <div className="legend small muted">
            <span>
              <i className="key s1" /> {t('in.capture', { n: share(mv.capture) })}
            </span>
            <span>
              <i className="key s2" /> {t('in.check', { n: share(mv.check) })}
            </span>
            <span>
              <i className="key s3" /> {t('in.quiet', { n: share(mv.quiet) })}
            </span>
          </div>
        </>
      )}
      <div className="takeaway">{advice || (e.total ? t('in.noPattern') : t('in.noMistakes'))}</div>
    </div>
  );
}

function ThemesCard({ i }: { i: Insights }) {
  const rows = i.themes.slice(0, 8);
  const max = Math.max(1, ...rows.map((r) => r.count));
  const top = rows[0];
  return (
    <div className="card card-pad stack">
      <h3>{t('in.themes')}</h3>
      {!rows.length ? (
        <div className="small faint">{t('in.noTheme')}</div>
      ) : (
        <>
          <div className="count-bars">
            {rows.map((r) => (
              <div key={r.theme} className="count-row">
                <span className="count-name">{THEME_NAMES[r.theme]}</span>
                <div className="hbar plain">
                  <div className="hbar-fill" style={{ width: `${(r.count / max) * 100}%` }} />
                </div>
                <span className="num count-val">{r.count}</span>
              </div>
            ))}
          </div>
          <div className="small muted">{t('in.themeHelp')}</div>
          {top && top.count >= 2 && <div className="takeaway">{THEME_ADVICE[top.theme]}</div>}
        </>
      )}
    </div>
  );
}

const secs = (x: number | null) => (x === null ? '–' : x < 60 ? `${Math.round(x)} s` : `${Math.floor(x / 60)}:${String(Math.round(x % 60)).padStart(2, '0')}`);

function TimeCard({ i }: { i: Insights }) {
  const tm = i.time;
  if (!tm.games) {
    return (
      <div className="card card-pad stack">
        <h3>{t('in.clock')}</h3>
        <div className="small faint">{t('in.noClock')}</div>
      </div>
    );
  }
  const troubleShare = tm.mistakes ? tm.inTrouble / tm.mistakes : 0;
  let advice = t('in.notClock');
  if (tm.mistakes >= 3 && troubleShare >= 0.3 && troubleShare > tm.movesInTrouble * 1.5)
    advice = t('in.trouble', { n: Math.round(troubleShare * 100) });
  else if (tm.mistakes >= 3 && tm.medianMistake !== null && tm.medianMove !== null && tm.medianMistake < tm.medianMove * 0.6)
    advice = t('in.quick');
  return (
    <div className="card card-pad stack">
      <h3>{t('in.clock')}</h3>
      <div className="mistake-kinds">
        <div>
          <b className="num">{secs(tm.medianMove)}</b>
          <span>{t('in.perMove')}</span>
          <span className="small faint">{t('in.perMoveSub')}</span>
        </div>
        <div>
          <b className="num">{secs(tm.medianMistake)}</b>
          <span>{t('in.onBig')}</span>
          <span className="small faint">{t('in.onBigSub')}</span>
        </div>
        <div>
          <b className="num">
            {t('in.xOfY', { a: tm.inTrouble, b: tm.mistakes })}
          </b>
          <span>{t('in.inTrouble')}</span>
          <span className="small faint">{t('in.inTroubleSub')}</span>
        </div>
      </div>
      <div className="small muted">
        {t('in.fromClocks', { n: tm.games, lost: tm.lostOnTime ? t('in.lostOnTime', { n: tm.lostOnTime }) : '' })}
      </div>
      <div className="takeaway">{advice}</div>
    </div>
  );
}

function TrendCard({ i, games }: { i: Insights; games: PlayedGame[] }) {
  const openGame = useApp((s) => s.openGame);
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(500);
  const [hover, setHover] = useState<number | null>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(Math.max(220, Math.round(e.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const pts = i.trend;
  const byId = useMemo(() => new Map(games.map((g) => [g.id, g])), [games]);
  if (pts.length < 2) {
    return (
      <div className="card card-pad stack">
        <h3>{t('in.trend')}</h3>
        <div className="small faint">{t('in.needsTwo')}</div>
      </div>
    );
  }
  const H = 150;
  const L = 30;
  const R = 8;
  const T = 8;
  const B = 18;
  const lo = Math.max(0, Math.floor(Math.min(...pts.map((p) => p.accuracy)) / 10) * 10);
  const x = (k: number) => L + (pts.length === 1 ? 0 : (k / (pts.length - 1)) * (width - L - R));
  const y = (v: number) => T + (1 - (v - lo) / (100 - lo)) * (H - T - B);
  const win = Math.min(10, pts.length);
  const avg = pts.map((_, k) => {
    const s = pts.slice(Math.max(0, k - win + 1), k + 1);
    return s.reduce((a, p) => a + p.accuracy, 0) / s.length;
  });
  const ticks = [];
  for (let v = lo; v <= 100; v += lo >= 60 ? 10 : 20) ticks.push(v);
  const near = (clientX: number) => {
    const r = box.current!.getBoundingClientRect();
    const k = Math.round(((clientX - r.left - L) / (width - L - R)) * (pts.length - 1));
    return Math.max(0, Math.min(pts.length - 1, k));
  };
  const h = hover !== null ? pts[hover] : null;
  const hg = h ? byId.get(h.id) : undefined;
  return (
    <div className="card card-pad stack">
      <h3>{t('in.trend')}</h3>
      <div
        ref={box}
        className="trend"
        onPointerMove={(e) => setHover(near(e.clientX))}
        onPointerLeave={() => setHover(null)}
        onClick={(e) => openGame(pts[near(e.clientX)].id)}
      >
        <svg width={width} height={H}>
          {ticks.map((v) => (
            <g key={v}>
              <line x1={L} x2={width - R} y1={y(v)} y2={y(v)} className="grid" />
              <text x={L - 6} y={y(v) + 3} className="axis" textAnchor="end">
                {v}
              </text>
            </g>
          ))}
          {hover !== null && <line x1={x(hover)} x2={x(hover)} y1={T} y2={H - B} className="crosshair" />}
          {pts.map((p, k) => (
            <circle key={p.id} cx={x(k)} cy={y(p.accuracy)} r={hover === k ? 5 : 4} className="dot" />
          ))}
          <path d={`M${avg.map((v, k) => `${x(k).toFixed(1)},${y(v).toFixed(1)}`).join(' L')}`} className="avg" />
          <text x={L} y={H - 4} className="axis">
            {formatDate(pts[0].at)}
          </text>
          <text x={width - R} y={H - 4} className="axis" textAnchor="end">
            {formatDate(pts[pts.length - 1].at)}
          </text>
        </svg>
        {h && (
          <div className="trend-tip" style={{ left: Math.min(width - 190, Math.max(0, x(hover!) - 90)) }}>
            <b>{Math.round(h.accuracy)}%</b> <span className="muted">{t('in.avg', { n: Math.round(avg[hover!]) })}</span>
            <div className="small muted">{hg ? gameLabel(hg) : ''}</div>
          </div>
        )}
      </div>
      <div className="legend small muted">
        <span>
          <i className="key-dot" /> {t('in.oneGame')}
        </span>
        <span>
          <i className="key-line" /> {t('in.lastN', { n: win })}
        </span>
      </div>
    </div>
  );
}

function OpeningsCard({ i }: { i: Insights }) {
  const rows = i.openings.slice(0, 12);
  return (
    <div className="card card-pad stack">
      <h3>{t('in.openings')}</h3>
      <table className="acc-table">
        <thead>
          <tr>
            <th>{t('in.opening')}</th>
            <th>{t('in.gamesCol')}</th>
            <th>{t('in.score')}</th>
            <th title={t('in.accOpenTitle')}>{t('in.accuracy')}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((o) => (
            <tr key={`${o.color}${o.name}`}>
              <td>
                {o.color === 'white' ? '♔' : '♚'} {o.name}
              </td>
              <td className="num">{o.games}</td>
              <td className="num">{Math.round(o.score * 100)}%</td>
              <td className="num">{pct(o.accuracy)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {i.openings.length > rows.length && <div className="small faint">{t('in.andMore', { n: i.openings.length - rows.length })}</div>}
      <div className="help">{t('in.openHelp')}</div>
    </div>
  );
}

function RepertoireCard({ games, reps }: { games: PlayedGame[]; reps: Repertoire[] }) {
  // The same choice as everywhere else (repScope.ts).
  const profileId = useApp((s) => s.data.activeProfileId);
  const scope = useScopeOf(profileId);
  const setScope = useRepScope((s) => s.set);
  const picked = scope === ALL_IN_PLAY || reps.some((r) => r.id === scope) ? scope : ALL_IN_PLAY;
  const done = useMemo(() => analysedFacts(games), [games]);
  const rows = useMemo(
    () => [...reps].sort((a, b) => Number(!!a.study) - Number(!!b.study) || a.side.localeCompare(b.side) || a.name.localeCompare(b.name)).map((r) => ({ rep: r, sum: prepSummary(done, [r]) })),
    [reps, done],
  );
  const playing = reps.filter(inPlay);
  const allInPlay = useMemo(() => prepSummary(done, playing), [done, reps]); // eslint-disable-line react-hooks/exhaustive-deps
  const selected = picked === 'in-play' ? null : rows.find((r) => r.rep.id === picked);
  const p: PrepSummary = selected ? selected.sum : allInPlay;
  const choose = (id: string) => profileId && setScope(profileId, id);

  return (
    <div className="card card-pad stack span-2">
      <h3>{t('in.repTitle')}</h3>
      {!reps.length ? (
        <div className="small muted">{t('in.buildRep')}</div>
      ) : (
        <>
          <div className="small muted">
            {rich('in.repHelp')}
          </div>
          <div className="table-scroll">
          <table className="acc-table rep-compare">
            <thead>
              <tr>
                <th>{t('in.rep')}</th>
                <th title={t('in.colGamesTitle')}>{t('in.gamesCol')}</th>
                <th title={t('in.followedTitle')}>{t('in.followed')}</th>
                <th title={t('in.unpreparedTitle')}>{t('in.unprepared')}</th>
                <th title={t('in.youLeftTitle')}>{t('in.youLeft')}</th>
              </tr>
            </thead>
            <tbody>
              {playing.length > 0 && (
                <tr className={picked === 'in-play' ? 'on' : ''} onClick={() => choose('in-play')}>
                  <td>
                    <input type="radio" readOnly checked={picked === 'in-play'} /> {t('in.allInPlay', { n: playing.length })}
                  </td>
                  <td className="num">{allInPlay.games}</td>
                  <td className="num">{allInPlay.bookMoves === null ? '–' : allInPlay.bookMoves.toFixed(1)}</td>
                  <td className="num">{allInPlay.unprepared.length}</td>
                  <td className="num">{allInPlay.youLeft.length}</td>
                </tr>
              )}
              {rows.map(({ rep, sum }) => (
                <tr key={rep.id} className={picked === rep.id ? 'on' : ''} onClick={() => choose(rep.id)}>
                  <td>
                    <input type="radio" readOnly checked={picked === rep.id} /> {rep.side === 'white' ? '♔' : '♚'} {rep.name}{' '}
                    {rep.study && <span className="badge">{t('in.study')}</span>}
                  </td>
                  <td className="num">{sum.games}</td>
                  <td className="num">{sum.bookMoves === null ? '–' : sum.bookMoves.toFixed(1)}</td>
                  <td className="num">{sum.unprepared.length}</td>
                  <td className="num">{sum.youLeft.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
          {!playing.length && picked === 'in-play' ? (
            <div className="small muted">{t('in.noneInPlay')}</div>
          ) : (
            <PrepDetails p={p} name={selected ? selected.rep.name : t('in.inPlayName')} />
          )}
        </>
      )}
    </div>
  );
}

function PrepDetails({ p, name }: { p: PrepSummary; name: string }) {
  if (!p.games) return <div className="small muted">{t('in.noneStarted', { name })}</div>;
  return (
    <div className="small">
      {rich('in.covered', { n: p.games, name, avg: p.bookMoves?.toFixed(1) })}
      {p.unprepared.length + p.youLeft.length > 0 && t('in.rest')}
    </div>
  );
}

