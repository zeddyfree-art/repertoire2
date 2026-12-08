import { useEffect, useRef, useState } from 'react';
import { formatLine } from '../lib/chess';
import { engineCheck, findGaps, LOCAL_GAP_SHARE, lossLabel } from '../lib/audit';
import { engineChanged, gapFilters, gapsChanged, savedEngine, savedGaps } from '../lib/checkResults';
import { StatusMark, toggleKeep, tourItems, trimBranch, type TourItem } from './CheckTour';
import { toMoves } from '../lib/repertoire';
import { rareId } from '../lib/checkResults';
import type { CheckTour } from '../lib/store';
import { AuthRequiredError, getToken, startLogin } from '../lib/lichess';
import { activeProfile, activeRep, useApp } from '../lib/store';
import { formatPct } from './ExplorerPanel';
import { Icon } from './Icon';
import { rich, t, useLang } from '../lib/i18n';

export function AuditView() {
  useLang();
  const rep = useApp(activeRep)!;
  const profile = useApp(activeProfile)!;
  const { goToSans, updateRep, setView } = useApp.getState();

  // 2% by default: a reply you meet in one of every fifty games with this colour. Your last choice is remembered.
  const [gapOpts, setGapOptsState] = useState(() => ({ minReach: Number(localStorage.getItem('repertoire2-gap-min-reach')) || 0.02, maxPly: 20 }));
  const setGapOpts = (fn: (o: typeof gapOpts) => typeof gapOpts) =>
    setGapOptsState((o) => {
      const next = fn(o);
      try {
        localStorage.setItem('repertoire2-gap-min-reach', String(next.minReach));
      } catch {
        /* ignore */
      }
      return next;
    });
  // Also the replies common in a position you reach often (≥5% there): the rule of the red boxes in Tree and Build.
  const [localRule, setLocalRuleState] = useState(() => localStorage.getItem('repertoire2-gap-local') !== '0');
  const setLocalRule = (v: boolean) => {
    setLocalRuleState(v);
    try {
      localStorage.setItem('repertoire2-gap-local', v ? '1' : '0');
    } catch {
      /* ignore */
    }
  };
  const [gapRun, setGapRun] = useState<{ done: number; line: string[]; lookups: number } | null>(null);
  const [gapError, setGapError] = useState<Error | null>(null);
  // The last results stay (synced with your data) until you run the check again: work through them one by one.
  const saved = useApp((s) => s.data.checks?.[rep.id]);
  const saveChecks = useApp((s) => s.saveChecks);
  const gaps = saved?.gaps?.report ?? null;
  const issues = saved?.engine?.issues ?? null;
  const [hideDone, setHideDone] = useState(() => localStorage.getItem('repertoire2-check-hide-done') === '1');
  const toggleHideDone = (v: boolean) => {
    setHideDone(v);
    try {
      localStorage.setItem('repertoire2-check-hide-done', v ? '1' : '0');
    } catch {
      /* ignore */
    }
  };

  const [engOpts, setEngOpts] = useState(() => ({
    threshold: saved?.engine?.threshold ?? 50,
    maxPly: 24,
    localDepth: saved?.engine?.depth ?? 16,
  }));
  const [evaluateAll, setEvaluateAll] = useState(false);
  const [engRun, setEngRun] = useState<{ done: number; total: number; line: string[] } | null>(null);
  const [engError, setEngError] = useState<Error | null>(null);

  const abort = useRef<AbortController | null>(null);
  // Leaving the page stops a running check (it would otherwise keep the engine busy).
  useEffect(() => () => abort.current?.abort(), []);

  const runGaps = async () => {
    abort.current?.abort();
    const ctrl = new AbortController();
    abort.current = ctrl;
    setGapError(null);
    setGapRun({ done: 0, line: [], lookups: 0 });
    try {
      const report = await findGaps(
        rep,
        { ratings: profile.ratings, speeds: profile.speeds, ...gapOpts, localShare: localRule ? LOCAL_GAP_SHARE : undefined },
        (done, line, lookups) => setGapRun({ done, line, lookups }),
        ctrl.signal,
      );
      saveChecks(rep.id, { gaps: savedGaps(rep, report, gapOpts.minReach, filters, localRule ? LOCAL_GAP_SHARE : undefined) });
    } catch (e) {
      if ((e as Error).name !== 'AbortError') setGapError(e as Error);
    } finally {
      setGapRun(null);
    }
  };

  const runEngine = async () => {
    abort.current?.abort();
    const ctrl = new AbortController();
    abort.current = ctrl;
    setEngError(null);
    setEngRun({ done: 0, total: 0, line: [] });
    try {
      const { flags, issues, evaluated, reused } = await engineCheck(
        rep,
        engOpts,
        (done, total, line) => setEngRun({ done, total, line }),
        ctrl.signal,
        evaluateAll ? undefined : rep.engine,
      );
      updateRep(rep.id, (r) => ({ ...r, engine: { ...r.engine, ...flags } }), 'engine check', { undoable: false });
      saveChecks(rep.id, { engine: { ...savedEngine(rep, issues, engOpts.threshold, engOpts.localDepth), evaluated, reused } });
      setEvaluateAll(false);
    } catch (e) {
      if ((e as Error).name !== 'AbortError') setEngError(e as Error);
    } finally {
      setEngRun(null);
    }
  };

  const stop = () => abort.current?.abort();

  const tourTo = useApp((s) => s.tourTo);
  /** Opens an item on the build board and remembers the list, so Build can go on to the next one. */
  const open = (kind: CheckTour['kind'], items: TourItem[], item: TourItem) => {
    const ids = items.map((x) => x.id);
    tourTo({ repId: rep.id, kind, ids, index: ids.indexOf(item.id) });
    goToSans(item.line);
  };
  const filters = gapFilters({ ratings: profile.ratings, speeds: profile.speeds, maxPly: gapOpts.maxPly });
  const gapChange = saved?.gaps ? gapsChanged(rep, saved.gaps, filters) : null;
  // A higher threshold than the search used is a filter on its results; a lower one needs a new search.
  const shownMin = Math.max(gapOpts.minReach, saved?.gaps?.minReach ?? 0);
  const needsLower = !!saved?.gaps && gapOpts.minReach < saved.gaps.minReach;
  // The rule of common replies: shown when on, and found only by a search that used it.
  const localShown = localRule && saved?.gaps?.localShare !== undefined;
  const needsLocal = !!saved?.gaps && localRule && saved.gaps.localShare === undefined;
  const engChange = saved?.engine ? engineChanged(rep, saved.engine) : null;
  const engSettings =
    !!saved?.engine && (engOpts.threshold !== saved.engine.threshold || (saved.engine.depth !== undefined && engOpts.localDepth !== saved.engine.depth));
  const gapItems = tourItems(rep, saved, 'gaps').filter((it) => (it.reach ?? 1) >= shownMin || (localShown && (it.share ?? 0) >= LOCAL_GAP_SHARE));
  const endItems = tourItems(rep, saved, 'ends');
  const trimItems = tourItems(rep, saved, 'trim');
  const engineItems = tourItems(rep, saved, 'engine');
  // A reply you added since the check moves its games inside your preparation (at least until that line ends).
  const coverage = gaps
    ? Math.min(1, gaps.coverage + gapItems.reduce((a, it) => a + (it.status.state !== 'open' ? (it.reach ?? 0) : 0), 0))
    : 0;
  const doneCount = (items: TourItem[]) => items.filter((x) => x.status.state === 'done').length;
  const visible = (items: TourItem[]) => (hideDone ? items.filter((x) => x.status.state !== 'done') : items);

  // Engine flags saved from an earlier run, so results survive a reload.
  const storedIssues = Object.values(rep.engine).filter((f) => f.loss >= engOpts.threshold).length;

  return (
    <div className="audit-grid studio-audit-grid">
      <section className="studio-audit-summary" aria-label={t('au.aria')}>
        <div className="studio-audit-fact"><span>{t('au.gapsFound')}</span><strong>{gaps ? gapItems.length : '—'}</strong><small>{gaps ? t('au.lastLichess') : t('au.notYet')}</small></div>
        <div className="studio-audit-fact"><span>{t('au.engineIssues')}</span><strong>{saved?.engine ? engineItems.length : '—'}</strong><small>{saved?.engine ? t('au.savedEval') : t('au.notYet')}</small></div>
        <div className="studio-audit-fact"><span>{t('au.lineEnds')}</span><strong>{gaps ? endItems.length : '—'}</strong><small>{t('au.prepared')}</small></div>
      </section>
      <div className="card">
        <div className="section stack" style={{ gap: 8 }}>
          <div className="row">
            <Icon name="target" />
            <h2>{t('au.gapsTitle')}</h2>
          </div>
          <div className="help">
            {rich('au.help1', { name: profile.name })}
          </div>
          <div className="help">
            {rich('au.help2', { side: t(rep.side === 'white' ? 'side.white' : 'side.black') })}
          </div>
          <div className="row wrap">
            <span className="muted small">{t('au.ignore')}</span>
            {[0.005, 0.01, 0.02, 0.05].map((v) => (
              <span key={v} className={`chip ${gapOpts.minReach === v ? 'on' : ''}`} onClick={() => setGapOpts((o) => ({ ...o, minReach: v }))}>
                {formatPct(v)}
              </span>
            ))}
            <span className="muted small">{t('au.ofGames')}</span>
          </div>
          <label className="row small" style={{ alignItems: 'flex-start', cursor: 'pointer', fontWeight: 400 }}>
            <input type="checkbox" checked={localRule} onChange={(e) => setLocalRule(e.target.checked)} style={{ marginTop: 3 }} />
            <span>
              {rich('au.local', { share: formatPct(LOCAL_GAP_SHARE), min: formatPct(gapOpts.minReach) })}
            </span>
          </label>
          <div className="row">
            {gapRun ? (
              <>
                <button className="btn" onClick={stop}>
                  {t('au.stop')}
                </button>
                <span className="small muted">
                  {t('au.checked', { n: gapRun.done })}{gapRun.lookups ? t('au.asked', { n: gapRun.lookups }) : ''}…{' '}
                  {formatLine(gapRun.line.slice(-6), Math.max(0, gapRun.line.length - 6))}
                </span>
              </>
            ) : (
              <button className={`btn ${!gaps || gapChange || needsLower || needsLocal ? 'primary' : ''}`} onClick={runGaps}>
                {gaps ? t('au.findAgain') : t('au.find')}
              </button>
            )}
          </div>
          {saved?.gaps && !gapRun && (
            <StaleNote
              stale={
                gapChange === 'repertoire'
                  ? t('au.staleRep')
                  : gapChange === 'unknown'
                    ? t('au.staleUnknown')
                  : gapChange === 'filters'
                    ? t('au.staleFilters', { name: profile.name })
                    : needsLower
                      ? t('au.staleLower', { a: formatPct(saved.gaps.minReach), b: formatPct(gapOpts.minReach) })
                      : needsLocal
                        ? t('au.staleLocal', { share: formatPct(LOCAL_GAP_SHARE) })
                        : null
              }
              fresh={t('au.freshGaps')}
              how={t('au.howGaps')}
            />
          )}
          {!getToken() && (
            <div className="notice small">
              {t('au.needsLogin')}{' '}
              <button className="btn sm" onClick={() => startLogin()}>
                {t('au.loginBtn')}
              </button>
            </div>
          )}
          {gapError && (
            <div className="notice error">
              {gapError.message}{' '}
              {gapError instanceof AuthRequiredError && (
                <button className="btn sm" onClick={() => setView('settings')}>
                  {t('au.settings')}
                </button>
              )}
            </div>
          )}
        </div>
        {gaps && (
          <>
            <div className="section">
              <div className="coverage-ring">
                <span className="big-count">{Math.round(coverage * 100)}%</span>
                <span className="muted">
                  {t('au.coverage', { n: gaps.positions })}
                  {coverage > gaps.coverage && t('au.atCheck', { n: Math.round(gaps.coverage * 100) })}
                </span>
              </div>
              <div className="progress" style={{ marginTop: 8 }}>
                <div style={{ width: `${coverage * 100}%`, background: 'var(--mine)' }} />
              </div>
            </div>
            <div className="section">
              <div className="row wrap" style={{ marginBottom: 6 }}>
                <h3>
                  {t('au.missing', { n: gapItems.length, done: doneCount(gapItems) ? t('au.doneN', { n: doneCount(gapItems) }) : '' })}
                </h3>
                <span className="spacer" />
                <label className="row small muted" style={{ gap: 4, cursor: 'pointer' }}>
                  <input type="checkbox" checked={hideDone} onChange={(e) => toggleHideDone(e.target.checked)} /> hide done
                </label>
              </div>
              {saved?.gaps && (
                <div className="small faint" style={{ marginBottom: 6 }}>
                  {t('au.found', { ago: timeAgo(saved.gaps.at), p: formatPct(shownMin), lookups: gaps.lookups !== undefined ? t('au.lookups', { n: gaps.positions, k: gaps.lookups }) : '' })}
                </div>
              )}
              {gapItems.length === 0 && <div className="empty">{t('au.noGaps')}</div>}
              <div className="result-list">
                {visible(gapItems).map((it) => {
                  const g = gaps.gaps.find((x) => `${x.key}|${x.san}` === it.id)!;
                  return (
                    <div key={it.id} className={`result-item ${it.status.state}`} onClick={() => open('gaps', visible(gapItems), it)} title={t('au.openGapTitle')}>
                      <span
                        className={`badge gap num ${g.reach < shownMin ? 'local' : ''}`}
                        title={
                          g.reach < shownMin
                            ? t('au.localTitle', { p: formatPct(g.reach), share: formatPct(g.share), reach: formatPct(g.reach / g.share) })
                            : t('ck.ofGames', { p: formatPct(g.reach) })
                        }
                      >
                        {formatPct(g.reach)}
                      </span>
                      <LineWithLast line={g.line} last={g.san} />
                      <span className="faint small num">
                        {t('au.here', { p: formatPct(g.share) })}{g.routes > 1 ? t('au.orders', { n: g.routes }) : ''}
                      </span>
                      <StatusMark status={it.status} />
                    </div>
                  );
                })}
              </div>
            </div>
            {gaps.lineEnds.length > 0 && (
              <div className="section">
                <h3 style={{ marginBottom: 6 }}>
                  {t('au.endsTitle')}{doneCount(endItems) ? t('au.extendedN', { n: doneCount(endItems) }) : ''}
                </h3>
                <div className="help" style={{ marginBottom: 6 }}>
                  {t('au.endsHelp')}
                </div>
                <div className="result-list">
                  {visible(endItems)
                    .slice(0, 15)
                    .map((it) => {
                      const g = gaps.lineEnds.find((x) => x.key === it.id)!;
                      return (
                        <div key={it.id} className={`result-item ${it.status.state}`} onClick={() => open('ends', visible(endItems).slice(0, 15), it)}>
                          <span className="badge num">{formatPct(g.reach)}</span>
                          <span className="result-line">
                            {formatLine(g.line)} → {g.topMoves.map((m) => `${m.san} ${formatPct(m.share)}`).join(', ')}
                          </span>
                          <StatusMark status={it.status} />
                        </div>
                      );
                    })}
                </div>
              </div>
            )}
            <div className="section">
              <div className="row wrap" style={{ marginBottom: 6 }}>
                <h3>
                  {t('au.trimTitle')}{gaps.rare ? ` (${trimItems.length}${doneCount(trimItems) ? t('au.doneN', { n: doneCount(trimItems) }) : ''})` : ''}
                </h3>
              </div>
              <div className="help" style={{ marginBottom: 6 }}>
                {rich('au.trimHelp', { p: formatPct(saved?.gaps?.minReach ?? gapOpts.minReach) })}
              </div>
              {!gaps.rare ? (
                <div className="empty">{t('au.trimOld')}</div>
              ) : trimItems.length === 0 ? (
                <div className="empty">{t('au.lean')}</div>
              ) : (
                <div className="result-list">
                  {visible(trimItems).map((it) => {
                    const b = gaps.rare!.find((x) => rareId(x) === it.id)!;
                    const moves = toMoves(b.plies);
                    const gone = it.status.note === 'deleted';
                    const kept = it.status.note === 'kept';
                    return (
                      <div
                        key={it.id}
                        className={`result-item ${it.status.state}`}
                        onClick={() => !gone && open('trim', visible(trimItems).filter((x) => x.status.note !== 'deleted'), it)}
                        title={gone ? t('au.deletedTitle') : t('au.openLine')}
                      >
                        <span className="badge num" title={b.reach ? t('ck.ofGames', { p: formatPct(b.reach) }) : t('au.notListed')}>
                          {b.reach ? formatPct(b.reach) : '—'}
                        </span>
                        <LineWithLast line={b.line.slice(0, -1)} last={b.san} />
                        <span className="faint small num">
                          {t('ck.moves', { n: moves })}
                          {b.routes > 1 ? t('au.orders', { n: b.routes }) : ''}
                        </span>
                        {!gone && (
                          <span className="row" style={{ gap: 4 }} onClick={(e) => e.stopPropagation()}>
                            <button className="btn sm ghost" aria-pressed={kept} onClick={() => toggleKeep(rep, it.id)} title={t('au.rareTitle')}>
                              {kept ? t('ck.kept') : t('au.keep')}
                            </button>
                            {!kept && (
                              <button className="btn sm ghost danger" onClick={() => trimBranch(rep, b)} title={t('au.deleteTitle', { move: b.san })}>
                                <Icon name="trash" size={14} /> {t('au.delete')}
                              </button>
                            )}
                          </span>
                        )}
                        <StatusMark status={it.status} />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
            {gaps.errors.length > 0 && <div className="section notice error small">{gaps.errors.slice(0, 3).join(' · ')}</div>}
          </>
        )}
      </div>

      <div className="card">
        <div className="section stack" style={{ gap: 8 }}>
          <div className="row">
            <Icon name="audit" />
            <h2>{t('au.engineTitle')}</h2>
          </div>
          <div className="help">
            {rich('au.engineHelp')}
          </div>
          <details className="advanced">
            <summary className="small muted">
              {t('au.advanced', { p: (engOpts.threshold / 100).toFixed(1), d: engOpts.localDepth })}
            </summary>
            <div className="stack" style={{ gap: 8, marginTop: 8 }}>
              <div className="row wrap">
                <span className="muted small">{t('au.flagFrom')}</span>
                {[30, 50, 100].map((v) => (
                  <span key={v} className={`chip ${engOpts.threshold === v ? 'on' : ''}`} onClick={() => setEngOpts((o) => ({ ...o, threshold: v }))}>
                    {t('au.pawn', { p: (v / 100).toFixed(1) })}
                  </span>
                ))}
              </div>
              <div className="row wrap">
                <span className="muted small">{t('au.depth')}</span>
                {[12, 16, 20].map((v) => (
                  <span key={v} className={`chip ${engOpts.localDepth === v ? 'on' : ''}`} onClick={() => setEngOpts((o) => ({ ...o, localDepth: v }))}>
                    {v}
                  </span>
                ))}
              </div>
              {issues && (
                <label className="row small muted" style={{ gap: 4, cursor: 'pointer' }} title={t('au.evalAllTitle')}>
                  <input type="checkbox" checked={evaluateAll} onChange={(e) => setEvaluateAll(e.target.checked)} /> {t('au.evalAll')}
                </label>
              )}
              <div className="help">
                {t('au.defaults')}
              </div>
            </div>
          </details>
          <div className="row">
            {engRun ? (
              <>
                <button className="btn" onClick={stop}>
                  {t('au.stop')}
                </button>
                <span className="small muted num">
                  {engRun.done}/{engRun.total} · {formatLine(engRun.line.slice(-4), Math.max(0, engRun.line.length - 4))}
                </span>
              </>
            ) : (
              <>
                <button className={`btn ${!issues || engChange || engSettings ? 'primary' : ''}`} onClick={runEngine}>
                  {issues ? t('au.checkAgain') : t('au.checkMine')}
                </button>
              </>
            )}
          </div>
          {saved?.engine && !engRun && (
            <StaleNote
              stale={
                engChange === 'repertoire'
                  ? t('au.engStaleRep')
                  : engChange === 'unknown'
                    ? t('au.engStaleUnknown')
                  : engSettings
                    ? t('au.engStaleSettings', { p: (saved.engine.threshold / 100).toFixed(1), depth: saved.engine.depth ? t('au.depthN', { n: saved.engine.depth }) : '' })
                    : null
              }
              fresh={t('au.engFresh')}
              how={t('au.engHow')}
            />
          )}
          {engRun && engRun.total > 0 && (
            <div className="progress">
              <div style={{ width: `${(engRun.done / engRun.total) * 100}%` }} />
            </div>
          )}
          {engError && <div className="notice error">{engError.message}</div>}
          {!issues && storedIssues > 0 && (
            <div className="help">
              {t('au.earlier', { n: storedIssues })}
            </div>
          )}
        </div>
        {issues && (
          <div className="section">
            <div className="row wrap" style={{ marginBottom: 6 }}>
              <h3>
                {t('au.dubious', { n: issues.length, done: doneCount(engineItems) ? t('au.doneN', { n: doneCount(engineItems) }) : '' })}
              </h3>
              <span className="spacer" />
              <label className="row small muted" style={{ gap: 4, cursor: 'pointer' }}>
                <input type="checkbox" checked={hideDone} onChange={(e) => toggleHideDone(e.target.checked)} /> hide done
              </label>
            </div>
            {saved?.engine && (
              <div className="small faint" style={{ marginBottom: 6 }}>
                {t('au.checkedAt', {
                  ago: timeAgo(saved.engine.at),
                  p: (saved.engine.threshold / 100).toFixed(1),
                  counts: saved.engine.evaluated !== undefined ? t('au.counts', { a: saved.engine.evaluated, b: saved.engine.reused ?? 0 }) : '',
                })}
              </div>
            )}
            {issues.length === 0 && <div className="empty">{t('au.allFine')}</div>}
            <div className="result-list">
              {visible(engineItems).map((item) => {
                const it = issues.find((x) => x.id === item.id)!;
                const l = lossLabel(it.flag.loss);
                return (
                  <div key={it.id} className={`result-item ${item.status.state}`} onClick={() => open('engine', visible(engineItems), item)}>
                    <span className="badge gap num">−{(it.flag.loss / 100).toFixed(1)}</span>
                    <LineWithLast line={it.line} last={it.san} suffix={l.symbol} />
                    <span className="small">
                      {rich('au.better', { move: it.flag.bestSan })}
                    </span>
                    <StatusMark status={item.status} />
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/** Under a check's button: whether its saved results still describe the repertoire. */
function StaleNote({ stale, fresh, how }: { stale: string | null; fresh: string; how: string }) {
  if (!stale)
    return (
      <div className="small muted row" style={{ gap: 6 }}>
        <span className="status-mark done">
          <Icon name="check" size={14} />
        </span>
        {fresh}
      </div>
    );
  return (
    <div className="notice small stale-note">
      <b>{stale}</b> <span className="muted">{how}</span>
    </div>
  );
}

function timeAgo(at: number): string {
  const min = (Date.now() - at) / 60000;
  if (min < 1) return t('ago.now');
  if (min < 60) return t('ago.min', { n: Math.round(min) });
  if (min < 1440) return t('ago.h', { n: Math.round(min / 60) });
  const d = Math.round(min / 1440);
  return d === 1 ? t('ago.yesterday') : t('ago.days', { n: d });
}

/** "1. e4 e5 2. Nf3 **Nc6**" – the whole line with the move in question in bold. */
function LineWithLast({ line, last, suffix = '' }: { line: string[]; last: string; suffix?: string }) {
  const prefix = formatLine(line);
  const full = formatLine([...line, last]);
  return (
    <span className="result-line">
      {prefix}
      <b>
        {full.slice(prefix.length)}
        {suffix}
      </b>
    </span>
  );
}
