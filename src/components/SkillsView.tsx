import { useEffect, useState } from 'react';
import { CalculationTab } from './CalculationTab';
import { EndgamesView, useEndgameProgress } from './EndgamesView';
import { Icon } from './Icon';
import { rich, t, useLang, type MessageKey } from '../lib/i18n';
import { CoursesPanel } from './CoursesPanel';
import { useCoursesVersion } from '../lib/courses/courses';
import { SetRunner, type RunSpec } from './SetRunner';
import { TacticsTab, useTactics } from './TacticsTab';
import { useApp, type SkillsTab } from '../lib/store';
import { summary as endgameSummary } from '../lib/endgames/progress';
import { dueReviews, newProgress } from '../lib/tactics/progress';

const TABS: { id: SkillsTab; label: MessageKey; icon: string }[] = [
  { id: 'tactics', label: 'sk.tactics', icon: 'target' },
  { id: 'calculation', label: 'sk.calculation', icon: 'eye' },
  { id: 'endgames', label: 'sk.endgames', icon: 'endgame' },
  { id: 'courses', label: 'tt.material', icon: 'upload' },
];

/** Tactics, calculation and endgames: the skills next to the opening repertoire. */
export function SkillsView() {
  useLang();
  const tab = useApp((s) => s.skillsTab);
  const setTab = useApp((s) => s.setSkillsTab);
  const tactics = useTactics();
  const endgames = useEndgameProgress();
  const [run, setRun] = useState<RunSpec | null>(null);
  useCoursesVersion();

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [run, tab]);

  if (run) return <SetRunner spec={run} onExit={() => setRun(null)} />;

  const badge = (id: SkillsTab) => {
    if (id === 'tactics' && tactics) return dueReviews(tactics).length;
    if (id === 'endgames') return endgameSummary(endgames).due;
    return 0;
  };

  return (
    <div className="stack" style={{ gap: 18 }}>
      <div className="tc-tabs" role="tablist">
        {TABS.map((tb) => {
          const n = badge(tb.id);
          return (
            <button key={tb.id} role="tab" aria-selected={tab === tb.id} className={`tc-tab ${tab === tb.id ? 'active' : ''}`} onClick={() => setTab(tb.id)}>
              <Icon name={tb.icon as never} size={16} /> {t(tb.label)}
              {n > 0 && <span className="tc-tab-badge">{n}</span>}
            </button>
          );
        })}
      </div>
      {tab === 'courses' ? (
        <CoursesPanel />
      ) : tab === 'endgames' ? (
        <EndgamesView />
      ) : !tactics ? (
        <StartRating />
      ) : tab === 'tactics' ? (
        <TacticsTab progress={tactics} onRun={setRun} />
      ) : (
        <CalculationTab progress={tactics} onRun={setRun} />
      )}
    </div>
  );
}

function StartRating() {
  const update = useApp((s) => s.updateTactics);
  const [rating, setRating] = useState(1500);
  return (
    <section className="card card-pad stack" style={{ maxWidth: 640 }}>
      <h2 style={{ fontSize: 20 }}>{t('sk.where')}</h2>
      <div className="small" style={{ lineHeight: 1.55 }}>
        {rich('sk.whereHelp')}
      </div>
      <div className="row wrap" style={{ gap: 10 }}>
        <input className="input" type="number" min={600} max={2800} step={25} value={rating} onChange={(e) => setRating(Number(e.target.value) || 1500)} style={{ width: 120 }} aria-label={t('sk.startAria')} />
        <button className="btn primary" onClick={() => update(() => newProgress(Math.min(2800, Math.max(600, rating))))}>
          {t('sk.startWith', { n: rating })}
        </button>
      </div>
      <div className="small muted">{t('sk.later')}</div>
    </section>
  );
}
