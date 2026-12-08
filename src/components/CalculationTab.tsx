import { Icon } from './Icon';
import { rich, t, useLang } from '../lib/i18n';
import type { RunSpec } from './SetRunner';
import { useApp } from '../lib/store';
import { CALC_OFFSET, LADDER_PASS, LADDER_WINDOW, MATE_LADDER, MAX_GHOST_DEPTH } from '../lib/tactics/curriculum';
import { pickPuzzles } from '../lib/tactics/lichess';
import { addMisses, climb, ladderPush, ladderScore, MAX_MATE_RUNG, pickGhostDepth, type TacticsProgress } from '../lib/tactics/progress';

const SESSION = 10;

export function CalculationTab({ progress, onRun }: { progress: TacticsProgress; onRun: (spec: RunSpec) => void }) {
  useLang();
  const update = useApp((s) => s.updateTactics);
  const calc = progress.calc;

  const runMate = (rung: number) => {
    const r = MATE_LADDER[rung];
    onRun({
      title: t('ca.still', { title: r.title }),
      subtitle: t('ca.ladder'),
      frozen: true,
      build: () => pickPuzzles({ theme: r.theme, rating: progress.rating + CALC_OFFSET, count: SESSION, spread: 250 }),
      onResult: (res) =>
        update((p) => {
          const results = ladderPush(p!.calc.mate[r.theme], res.solved);
          return {
            ...p!,
            reviews: res.solved ? p!.reviews : addMisses(p!.reviews, [res.id]),
            calc: { ...p!.calc, mate: { ...p!.calc.mate, [r.theme]: results }, mateRung: climb(p!.calc.mateRung, rung, results, MAX_MATE_RUNG) },
          };
        }),
      onComplete: () => [t('ca.nextRung', { pass: LADDER_PASS, win: LADDER_WINDOW })],
    });
  };

  const runGhost = () => {
    const level = calc.ghostDepth;
    const depths = new Map<string, number>();
    onRun({
      title: t('ca.ghostTitle', { n: level }),
      subtitle: t('ca.visual'),
      frozen: true,
      ghostDepth: (p) => {
        if (!depths.has(p.id)) depths.set(p.id, pickGhostDepth(level));
        return depths.get(p.id)!;
      },
      build: () => pickPuzzles({ theme: 'mix', rating: progress.rating + CALC_OFFSET, count: SESSION, spread: 250 }),
      onResult: (res) =>
        update((p) => {
          const d = depths.get(res.id) ?? level;
          const results = ladderPush(p!.calc.ghost[d], res.solved);
          return {
            ...p!,
            calc: { ...p!.calc, ghost: { ...p!.calc.ghost, [d]: results }, ghostDepth: climb(p!.calc.ghostDepth, d, results, MAX_GHOST_DEPTH) },
          };
        }),
      onComplete: () => [t('ca.depthOpens', { next: Math.min(MAX_GHOST_DEPTH, level + 1), pass: LADDER_PASS, win: LADDER_WINDOW, n: level })],
    });
  };

  const ghostScore = ladderScore(calc.ghost[calc.ghostDepth]);

  return (
    <div className="stack" style={{ gap: 22 }}>
      <section className="card card-pad stack">
        <div className="studio-overline">{t('ca.why')}</div>
        <div className="small" style={{ lineHeight: 1.55 }}>
          {rich('ca.whyText', { off: Math.abs(CALC_OFFSET), r: progress.rating + CALC_OFFSET })}
        </div>
      </section>

      <section className="stack" style={{ gap: 12 }}>
        <div className="studio-section-heading">
          <div>
            <h2>{t('ca.ladder')}</h2>
            <span>{t('ca.ladderHelp')}</span>
          </div>
        </div>
        <div className="eg-sections">
          {MATE_LADDER.map((r, i) => {
            const sc = ladderScore(calc.mate[r.theme]);
            const open = i <= calc.mateRung;
            return (
              <div key={r.theme} className={`card card-pad stack eg-section ${sc.passed ? 'done' : ''}`}>
                <div className="row">
                  <h3 style={{ flex: 1 }}>{r.title}</h3>
                  <span className="eg-pct">{sc.passed ? '✓' : open ? `${sc.solved}/${sc.played}` : '🔒'}</span>
                </div>
                <LadderBar results={calc.mate[r.theme]} />
                <div className="row">
                  <span className="small muted">{open ? t('ca.opensNext', { pass: LADDER_PASS, win: LADDER_WINDOW }) : t('ca.opensAfter', { title: MATE_LADDER[i - 1].title })}</span>
                  <span className="spacer" />
                  <button className={`btn sm ${i === calc.mateRung ? 'primary' : ''}`} disabled={!open} onClick={() => runMate(i)}>
                    <Icon name="play" size={13} /> {SESSION}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="stack" style={{ gap: 12 }}>
        <div className="studio-section-heading">
          <div>
            <h2>{t('ca.ghost')}</h2>
            <span>{t('ca.ghostHelp')}</span>
          </div>
        </div>
        <div className="card card-pad stack">
          <div className="row wrap" style={{ gap: 14 }}>
            <div className="eg-score">
              <b>{calc.ghostDepth}</b>
              <span className="muted">
                {t('ca.ghostMoves', { n: calc.ghostDepth, max: MAX_GHOST_DEPTH })}
              </span>
            </div>
            <span className="spacer" />
            <button className="btn primary" onClick={runGhost}>
              <Icon name="play" size={14} /> {t('ca.train', { n: SESSION })}
            </button>
          </div>
          <div className="tc-depths">
            {Array.from({ length: MAX_GHOST_DEPTH }, (_, i) => i + 1).map((d) => {
              const sc = ladderScore(calc.ghost[d]);
              return (
                <span key={d} className={`tc-depth ${d < calc.ghostDepth || sc.passed ? 'passed' : d === calc.ghostDepth ? 'current' : ''}`} title={t('ca.depthTitle', { d, a: sc.solved, b: sc.played })}>
                  {d}
                </span>
              );
            })}
          </div>
          <div className="small muted">
            {t('ca.atDepth', { d: calc.ghostDepth, a: ghostScore.solved, b: ghostScore.played, pass: LADDER_PASS, win: LADDER_WINDOW })}
          </div>
        </div>
      </section>
    </div>
  );
}

function LadderBar({ results }: { results?: boolean[] }) {
  const last = (results ?? []).slice(-LADDER_WINDOW);
  return (
    <div className="tc-ladder" aria-hidden>
      {Array.from({ length: LADDER_WINDOW }, (_, i) => {
        const r = last[i];
        return <i key={i} className={r === undefined ? '' : r ? 'ok' : 'miss'} />;
      })}
    </div>
  );
}
