import { useState } from 'react';
import { turnOfKey, type Side } from '../lib/chess';
import type { Async } from '../lib/hooks';
import {
  AuthRequiredError,
  RATING_BUCKETS,
  ratingLabel,
  SPEED_LABELS,
  SPEEDS,
  startLogin,
  totalGames,
  type ExplorerDb,
  type ExplorerMove,
  type ExplorerResult,
} from '../lib/lichess';
import type { RepMove } from '../lib/repertoire';
import { useApp, type Profile } from '../lib/store';
import { Icon } from './Icon';
import { lang, rich, t, useLang } from '../lib/i18n';

interface Props {
  positionKey: string;
  result: Async<ExplorerResult>;
  db: ExplorerDb;
  profile: Profile;
  repSide: Side;
  repMoves: RepMove[];
  /** Opponent moves above this share that are missing from the repertoire are marked as gaps. */
  gapShare: number;
  /** About how often you reach this position in your games with this colour (along the line on the board), if known. */
  reach?: number | null;
  onPlay: (san: string) => void;
  onAdd: (san: string) => void;
  onHover: (uci: string | null) => void;
}

/** Whether a database move is a gap: the opponent's move, played in at least `gapShare` of the games, where you have
 *  prepared other replies but not this one. (The same rule for the explorer's "gap" badge and Build's red arrows.) */
export function isGapMove(m: ExplorerMove, total: number, ctx: { oppToMove: boolean; repMoves: RepMove[]; gapShare: number }): boolean {
  const share = total ? totalGames(m) / total : 0;
  return ctx.oppToMove && ctx.repMoves.length > 0 && !ctx.repMoves.some((r) => r.san === m.san) && share >= ctx.gapShare;
}

export function ExplorerPanel({ positionKey, result, db, profile, repSide, repMoves, gapShare, reach, onPlay, onAdd, onHover }: Props) {
  useLang();
  const updateProfile = useApp((s) => s.updateProfile);
  const setView = useApp((s) => s.setView);
  const [showFilters, setShowFilters] = useState(false);
  const { data, error, loading } = result;
  const oppToMove = turnOfKey(positionKey) !== repSide;

  const toggle = (list: number[] | string[], v: number | string) =>
    (list as (number | string)[]).includes(v) ? (list as (number | string)[]).filter((x) => x !== v) : [...list, v];

  const filterSummary =
    db === 'masters'
      ? t('xp.masters')
      : `${profile.ratings.length ? summarizeRatings(profile.ratings) : t('xp.allRatings')} · ${
          profile.speeds.length ? profile.speeds.map((s) => SPEED_LABELS[s as keyof typeof SPEED_LABELS]).join(', ') : t('xp.allSpeeds')
        }`;
  const side = t(repSide === 'white' ? 'side.white' : 'side.black');

  if (error instanceof AuthRequiredError) {
    return (
      <div className="notice stack">
        <div>
          {rich('xp.connect')}
        </div>
        <div className="row">
          <button className="btn primary" onClick={() => startLogin()}>
            {t('st.login')}
          </button>
          <button className="btn ghost" onClick={() => setView('settings')}>
            {t('xp.orToken')}
          </button>
        </div>
      </div>
    );
  }

  const total = data ? totalGames(data) : 0;

  return (
    <div className="stack" style={{ gap: 8 }}>
      <div className="row">
        <button className="btn sm ghost" onClick={() => setShowFilters((v) => !v)} title={t('xp.filters')}>
          <Icon name="settings" size={14} />
          <span className="muted">{filterSummary}</span>
        </button>
        <span className="spacer" />
        {loading && <span className="faint small">{t('xp.loading')}</span>}
        {data && <span className="faint small num">{t('xp.games', { n: total.toLocaleString(lang()) })}</span>}
      </div>

      {showFilters && db === 'lichess' && (
        <div className="stack" style={{ gap: 6 }}>
          <div className="filter-row">
            {RATING_BUCKETS.map((r) => (
              <span
                key={r}
                className={`chip ${profile.ratings.includes(r) ? 'on' : ''}`}
                onClick={() => updateProfile(profile.id, { ratings: (toggle(profile.ratings, r) as number[]).sort((a, b) => a - b) })}
              >
                {ratingLabel(r)}
              </span>
            ))}
          </div>
          <div className="filter-row">
            {SPEEDS.map((s) => (
              <span
                key={s}
                className={`chip ${profile.speeds.includes(s) ? 'on' : ''}`}
                onClick={() => updateProfile(profile.id, { speeds: toggle(profile.speeds, s) as string[] })}
              >
                {SPEED_LABELS[s]}
              </span>
            ))}
          </div>
          <div className="help">
            {rich('xp.filterHelp', { name: profile.name })}
          </div>
        </div>
      )}

      {error && <div className="notice error">{error.message}</div>}

      {data && !data.moves.length && <div className="empty">{t('xp.none')}</div>}

      {data && data.moves.length > 0 && (
        <table className="explorer-table">
          <thead>
            <tr>
              <th>{t('xp.move')}</th>
              <th>{t('xp.played')}</th>
              <th className="col-games" style={{ textAlign: 'right' }}>
                {t('xp.gamesCol')}
              </th>
              <th>{t('xp.wdl')}</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {data.moves.map((m) => {
              const share = total ? totalGames(m) / total : 0;
              const inRep = repMoves.some((r) => r.san === m.san);
              const isGap = isGapMove(m, total, { oppToMove, repMoves, gapShare });
              return (
                <tr
                  key={m.uci}
                  className={`clickable ${inRep ? 'in-rep' : ''} ${isGap ? 'is-gap' : ''}`}
                  onClick={() => onPlay(m.san)}
                  onMouseEnter={() => onHover(m.uci)}
                  onMouseLeave={() => onHover(null)}
                >
                  <td className="san">{m.san}</td>
                  <td style={{ width: '28%' }}>
                    <div className="pop-bar">
                      <div style={{ width: `${Math.max(2, share * 100)}%` }} />
                      <span className="num">{formatPct(share)}</span>
                    </div>
                  </td>
                  <td className="num muted col-games" style={{ textAlign: 'right' }}>
                    {compact(totalGames(m))}
                  </td>
                  <td style={{ width: '32%' }}>
                    <Wdl m={m} />
                  </td>
                  <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                    {inRep ? (
                      <span className="badge mine" title={t('xp.inRep')}>
                        <Icon name="check" size={12} />
                      </span>
                    ) : (
                      <>
                        {isGap && (
                          <span
                            className="badge gap"
                            title={`${t('xp.playedIn', { pct: formatPct(share) })}${reach ? t('xp.playedReach', { pct: formatPct(reach * share), side }) : ''}`}
                          >
                            {t('xp.gap')}
                          </span>
                        )}{' '}
                        <button
                          className="btn sm icon ghost"
                          title={t('xp.add')}
                          onClick={(e) => {
                            e.stopPropagation();
                            onAdd(m.san);
                          }}
                        >
                          <Icon name="plus" size={14} />
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
      {data && data.moves.length > 0 && oppToMove && reach !== undefined && reach !== null && db === 'lichess' && (
        <div className="small faint">
          {rich('xp.reach', { reach: formatPct(reach), side, share: formatPct(gapShare), part: formatPct(reach * gapShare) })}
        </div>
      )}
    </div>
  );
}

function Wdl({ m }: { m: ExplorerMove }) {
  const all = totalGames(m) || 1;
  const w = (m.white / all) * 100;
  const d = (m.draws / all) * 100;
  const b = (m.black / all) * 100;
  return (
    <div className="wdl num" title={t('xp.wdlTitle', { w: w.toFixed(0), d: d.toFixed(0), b: b.toFixed(0) })}>
      <div className="w" style={{ width: `${w}%` }}>
        {w >= 14 ? `${w.toFixed(0)}%` : ''}
      </div>
      <div className="d" style={{ width: `${d}%` }}>
        {d >= 14 ? `${d.toFixed(0)}%` : ''}
      </div>
      <div className="b" style={{ width: `${b}%` }}>
        {b >= 14 ? `${b.toFixed(0)}%` : ''}
      </div>
    </div>
  );
}

export function formatPct(x: number): string {
  const p = x * 100;
  if (p >= 10) return `${p.toFixed(0)}%`;
  if (p >= 1) return `${p.toFixed(1)}%`;
  return `${p.toFixed(2)}%`;
}

function compact(n: number): string {
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e4) return `${Math.round(n / 1e3)}k`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)}k`;
  return String(n);
}

function summarizeRatings(ratings: number[]): string {
  const sorted = [...ratings].sort((a, b) => a - b);
  const contiguous = sorted.every((r, i) => i === 0 || RATING_BUCKETS.indexOf(r as never) === RATING_BUCKETS.indexOf(sorted[i - 1] as never) + 1);
  if (contiguous && sorted.length > 1) {
    const last = RATING_BUCKETS[RATING_BUCKETS.indexOf(sorted.at(-1) as never) + 1];
    return `${sorted[0] || '<1000'}–${last ? last - 1 : '+'}`;
  }
  return sorted.map(ratingLabel).join(', ');
}
