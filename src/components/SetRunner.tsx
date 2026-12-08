import { useEffect, useState } from 'react';
import { Icon } from './Icon';
import { t } from '../lib/i18n';
import { PuzzleRun, type RunOptions, type RunResult } from './PuzzleRun';
import type { TPuzzle } from '../lib/tactics/lichess';
import { useApp } from '../lib/store';

export interface RunSpec extends RunOptions {
  title: string;
  subtitle?: string;
  /** Finds or makes the puzzles (may fetch from Lichess). */
  build: () => Promise<TPuzzle[]>;
  /** Saved after every puzzle, so stopping halfway keeps what was done. */
  onResult?: (r: RunResult, p: TPuzzle) => void;
  /** Saved when the whole set was played. Returns lines for the summary. */
  onComplete?: (results: RunResult[]) => string[] | void;
  /** A scored set you can leave halfway: on this device it goes on where you stopped, with the results so far. */
  resumeKey?: string;
}

interface Saved {
  ids: string[];
  results: RunResult[];
}
/** Kept in the player's tactics progress (synced), so a set stopped on one device goes on on another. */
function readSaved(k: string): Saved | null {
  const { data } = useApp.getState();
  const v = data.profiles.find((p) => p.id === data.activeProfileId)?.tactics?.partial?.[k];
  return v && Array.isArray(v.ids) && Array.isArray(v.results) ? (v as Saved) : null;
}
function writeSaved(k: string, v: Saved | null) {
  useApp.getState().updateTactics((p) => {
    const partial = { ...p!.partial };
    if (v) partial[k] = v;
    else delete partial[k];
    return { ...p!, partial };
  });
}

export function SetRunner({ spec, onExit }: { spec: RunSpec; onExit: () => void }) {
  const [puzzles, setPuzzles] = useState<TPuzzle[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [summary, setSummary] = useState<{ results: RunResult[]; lines: string[] } | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [resumed, setResumed] = useState<RunResult[]>([]);

  useEffect(() => {
    let alive = true;
    setError(null);
    spec
      .build()
      .then((ps) => {
        if (!alive) return;
        if (!ps.length) return setError(t('sr.noPuzzles'));
        // The same set, stopped halfway: same order, the results so far.
        const saved = spec.resumeKey ? readSaved(spec.resumeKey) : null;
        const same = saved && saved.ids.length === ps.length && saved.results.length < ps.length && ps.every((p) => saved.ids.includes(p.id));
        if (saved && same) {
          const byId = new Map(ps.map((p) => [p.id, p]));
          setResumed(saved.results);
          setPuzzles(saved.ids.map((id) => byId.get(id)!));
        } else {
          if (spec.resumeKey) writeSaved(spec.resumeKey, null);
          setResumed([]);
          setPuzzles(ps);
        }
      })
      .catch((e: Error) => alive && setError(e.message));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempt]);

  if (summary) {
    const solved = summary.results.filter((r) => r.solved).length;
    const ms = summary.results.reduce((s, r) => s + r.ms, 0);
    const motifs = summary.results.filter((r) => r.motifOk !== undefined);
    return (
      <div style={{ maxWidth: 620, margin: '24px auto' }} className="card card-pad stack">
        <h2>{t('sr.done', { title: spec.title })}</h2>
        <div className="stat-row">
          <div className="stat">
            <b style={{ color: 'var(--mine)' }}>{solved}</b>
            <span>{t('sr.firstTry')}</span>
          </div>
          <div className="stat">
            <b style={{ color: summary.results.length - solved ? 'var(--gap)' : undefined }}>{summary.results.length - solved}</b>
            <span>{t('sr.missed')}</span>
          </div>
          <div className="stat">
            <b>{fmt(ms)}</b>
            <span>{t('sr.time')}</span>
          </div>
          {motifs.length > 0 && (
            <div className="stat">
              <b>
                {motifs.filter((r) => r.motifOk).length}/{motifs.length}
              </b>
              <span>{t('sr.motifs')}</span>
            </div>
          )}
        </div>
        {summary.lines.map((l, i) => (
          <div key={i} className="feedback info">
            {l}
          </div>
        ))}
        <div className="row">
          <button className="btn primary" onClick={onExit} autoFocus>
            {t('sr.back')}
          </button>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ maxWidth: 560, margin: '24px auto' }} className="card card-pad stack">
        <h2>{spec.title}</h2>
        <div className="feedback bad">{error}</div>
        <div className="row">
          <button className="btn primary" onClick={() => setAttempt((a) => a + 1)}>
            <Icon name="refresh" size={14} /> {t('pv.tryAgain')}
          </button>
          <button className="btn ghost" onClick={onExit}>
            {t('sr.back')}
          </button>
        </div>
      </div>
    );
  }

  if (!puzzles) {
    return (
      <div style={{ maxWidth: 560, margin: '24px auto' }} className="card card-pad stack">
        <h2>{spec.title}</h2>
        <div className="muted">{t('sr.fetching')}</div>
        <div className="progress tc-indeterminate">
          <div />
        </div>
        <div className="row">
          <button className="btn ghost" onClick={onExit}>
            {t('tr.cancel')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <PuzzleRun
      {...spec}
      puzzles={puzzles}
      initialResults={resumed}
      onResult={(r, p) => {
        spec.onResult?.(r, p);
        if (spec.resumeKey) {
          const prev = readSaved(spec.resumeKey);
          const base = prev && prev.ids.join() === puzzles.map((x) => x.id).join() ? prev.results : resumed;
          writeSaved(spec.resumeKey, { ids: puzzles.map((x) => x.id), results: [...base.filter((x) => x.id !== r.id), r] });
        }
      }}
      onDone={(results) => {
        if (spec.resumeKey) writeSaved(spec.resumeKey, null);
        setSummary({ results, lines: spec.onComplete?.(results) || [] });
      }}
      onExit={onExit}
    />
  );
}

function fmt(ms: number): string {
  const s = Math.round(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
