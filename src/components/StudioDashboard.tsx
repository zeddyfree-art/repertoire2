import { useEffect, useMemo, useState } from 'react';
import { Board } from './Board';
import { Icon } from './Icon';
import { formatLine, uciToArrow } from '../lib/chess';
import { ROOT, type Repertoire } from '../lib/repertoire';
import { forStudioScope, mainlinePreview, recentlyPracticed, studioSummary, type StudioScope } from '../lib/studioDashboard';
import { frequentMistakes, type TodayPlan } from '../lib/today';
import { useEndgameProgress } from './EndgamesView';
import { nextSection, summary as endgameSummary } from '../lib/endgames/progress';
import { useTactics } from './TacticsTab';
import { dueReviews, moduleStep, nextModule } from '../lib/tactics/progress';
import { useApp, type View } from '../lib/store';
import { rich, t, useLang } from '../lib/i18n';

interface Props {
  repertoires: Repertoire[];
  activeId: string | null;
  plan: TodayPlan;
  onPick: (id: string) => void;
  onOpen: (id: string, view: 'build' | 'train' | 'tree') => void;
  onNavigate: (view: View) => void;
  onTrainToday: () => void;
  onLearnNew: () => void;
  onPractiseFrequent: () => void;
  onNewRepertoire: () => void;
}

export function StudioDashboard({ repertoires, activeId, plan, onPick, onOpen, onNavigate, onTrainToday, onLearnNew, onPractiseFrequent, onNewRepertoire }: Props) {
  useLang();
  const endgames = useEndgameProgress();
  const eg = useMemo(() => ({ ...endgameSummary(endgames), next: nextSection(endgames) }), [endgames]);
  const tactics = useTactics();
  const tc = useMemo(() => {
    if (!tactics) return null;
    const mod = nextModule(tactics);
    const step = mod ? moduleStep(mod, tactics.modules[mod.id]) : null;
    return { due: dueReviews(tactics).length, rating: tactics.rating, next: mod ? `${mod.title.split(':')[0]} · ${step?.phase === 'learn' ? step.motif.name : step?.phase}` : null };
  }, [tactics]);
  const openSkills = useApp((s) => s.openSkills);
  const frequentCount = useMemo(() => frequentMistakes(repertoires).reduce((total, part) => total + part.items.length, 0), [repertoires]);
  const active = repertoires.find((rep) => rep.id === activeId) ?? repertoires[0] ?? null;
  const frames = useMemo(() => active ? mainlinePreview(active) : [{ key: ROOT }], [active]);
  const [ply, setPly] = useState(0);
  const [autoplay, setAutoplay] = useState(false);
  useEffect(() => {
    setAutoplay(false);
    setPly(Math.min(6, frames.length - 1));
  }, [active?.id, frames]);
  const position = Math.min(ply, frames.length - 1);
  useEffect(() => {
    if (!autoplay) return;
    if (position >= frames.length - 1) {
      setAutoplay(false);
      return;
    }
    const timer = window.setTimeout(() => setPly((i) => Math.min(i + 1, frames.length - 1)), 950);
    return () => window.clearTimeout(timer);
  }, [autoplay, position, frames.length]);
  const frame = frames[position];
  const [scope, setScope] = useState<StudioScope>(() => {
    try {
      const saved = localStorage.getItem('repertoire2-dashboard-scope');
      return saved === 'play' || saved === 'study' || saved === 'all' ? saved : 'training';
    } catch { return 'training'; }
  });
  const chooseScope = (next: StudioScope) => {
    setScope(next);
    try { localStorage.setItem('repertoire2-dashboard-scope', next); } catch { /* ignore */ }
  };
  const selectedRepertoires = useMemo(() => forStudioScope(repertoires, scope), [repertoires, scope]);
  const summary = useMemo(() => studioSummary(selectedRepertoires, plan.total), [selectedRepertoires, plan.total]);
  const recent = useMemo(() => recentlyPracticed(selectedRepertoires), [selectedRepertoires]);
  const practiced = recent.some((day) => day.count > 0);
  const max = Math.max(1, ...recent.map((day) => day.count));
  const coords = recent.map((day, index) => ({
    x: 15 + index * 70,
    y: 132 - (day.count / max) * 107,
  }));
  const chartLine = coords.map((p) => `${p.x},${p.y}`).join(' ');
  const chartArea = `M ${coords[0].x} 140 L ${coords.map((p) => `${p.x} ${p.y}`).join(' L ')} L ${coords[coords.length - 1].x} 140 Z`;
  const reviewed = recent.reduce((sum, day) => sum + day.count, 0);
  const hour = new Date().getHours();
  const greeting = t(hour < 12 ? 'db.morning' : hour < 18 ? 'db.afternoon' : 'db.evening');

  return (
    <div className="studio-dashboard">
      <header className="studio-editorial-head">
        <div className="studio-editorial-copy">
          <h1>{greeting}</h1>
          <p>{t('db.lead')}</p>
        </div>
        <div className="studio-royal-mark" aria-hidden="true"><span>♚</span><span>♔</span><strong>♚</strong></div>
      </header>

      <div className="studio-dashboard-flow">
          <section className="studio-training-hero" aria-label={t('db.todayAria')}>
            <div>
              <div className="studio-overline">{t('db.today')}</div>
              <h2>{t('db.next')}</h2>
              <p>{plan.total > 0
                ? t('db.positions', { n: plan.total })
                : t('db.caughtUp')}</p>
            </div>
            <div className="studio-home-training-actions">
              <button className="studio-training-button" onClick={onTrainToday}>
                <Icon name="train" size={20}/> {plan.total > 0 ? t('tr.review', { n: plan.total }) : t('td.review')}
              </button>
              <button className="studio-training-secondary" onClick={onLearnNew}>
                <Icon name="plus" size={20}/> {t('td.learn')}
              </button>
              <button className="studio-training-secondary" disabled={!frequentCount} onClick={onPractiseFrequent}>
                <Icon name="train" size={20}/> {t('td.practiseFrequent', { n: frequentCount })}
              </button>
              <button className="studio-training-secondary studio-endgame-button" onClick={() => openSkills('tactics')}>
                <Icon name="target" size={20}/> {tc?.due ? t('db.tacticsDue', { n: tc.due }) : t('db.tactics')}
              </button>
              <button className="studio-training-secondary studio-endgame-button" onClick={() => openSkills('endgames')}>
                <Icon name="endgame" size={20}/> {eg.due > 0 ? t('db.endgamesDue', { n: eg.due }) : t('db.endgames')}
              </button>
            </div>
            <div className="studio-leaf-motif" aria-hidden="true">❧</div>
          </section>


        <section className="studio-continue-card">
          <div className="studio-panel-head"><h2>{t('db.continue')}</h2></div>
          <button className="studio-continue-item" onClick={() => active ? onOpen(active.id, 'build') : onNewRepertoire()}>
            <span className="studio-action-icon"><Icon name="board" size={21}/></span>
            <span><b>{t('db.build')}</b><small>{active?.name ?? t('db.firstOpening')}</small></span>
            <Icon name="next" size={19}/>
          </button>
          <button className="studio-continue-item" onClick={() => openSkills('tactics')}>
            <span className="studio-action-icon"><Icon name="target" size={21}/></span>
            <span><b>{t('db.tacticsTraining')}</b><small>{tc
              ? `${t('db.rating', { n: tc.rating })}${tc.due ? t('db.toReview', { n: tc.due }) : ''}${tc.next ? t('db.nextItem', { next: tc.next }) : ''}`
              : t('db.tacticsLead')}</small></span>
            <Icon name="next" size={19}/>
          </button>
          <button className="studio-continue-item" onClick={() => openSkills('calculation')}>
            <span className="studio-action-icon"><Icon name="eye" size={21}/></span>
            <span><b>{t('db.calc')}</b><small>{tactics
              ? t('db.calcState', { n: tactics.calc.ghostDepth })
              : t('db.calcLead')}</small></span>
            <Icon name="next" size={19}/>
          </button>
          <button className="studio-continue-item" onClick={() => openSkills('endgames')}>
            <span className="studio-action-icon"><Icon name="endgame" size={21}/></span>
            <span><b>{t('db.endgameTraining')}</b><small>{eg.mastered + eg.learning === 0
              ? t('db.endgameLead')
              : `${t('db.mastered', { pct: Math.round(eg.mastery * 100) })}${eg.due ? t('db.due', { n: eg.due }) : ''}${eg.next ? t('db.nextItem', { next: eg.next.title }) : ''}`}</small></span>
            <Icon name="next" size={19}/>
          </button>
          <button className="studio-continue-item" onClick={() => onNavigate('play')}>
            <span className="studio-action-icon"><Icon name="play" size={21}/></span>
            <span><b>{t('db.play')}</b><small>{t('db.playLead')}</small></span>
            <Icon name="next" size={19}/>
          </button>
          <button className="studio-continue-item" onClick={() => onNavigate('games')}>
            <span className="studio-action-icon"><Icon name="games" size={21}/></span>
            <span><b>{t('db.analyze')}</b><small>{t('db.analyzeLead')}</small></span>
            <Icon name="next" size={19}/>
          </button>
        </section>

        <section className="studio-progress-card">
          <div className="studio-panel-head">
            <h2>{t('db.progress')}</h2>
            <span>{t('db.latest')}</span>
          </div>
          <div className="studio-scope-tabs" role="group" aria-label={t('db.scopeAria')}>
            {([['training', t('db.scopeTraining')], ['play', t('db.scopePlay')], ['study', t('hv.study')], ['all', t('db.scopeAll')]] as const).map(([value, label]) => (
              <button type="button" key={value} aria-pressed={scope === value} className={scope === value ? 'on' : ''} onClick={() => chooseScope(value)}>{label}</button>
            ))}
          </div>
          <p className="studio-scope-hint">{t(scope === 'training' ? 'db.hintTraining' : scope === 'all' ? 'db.hintAll' : scope === 'play' ? 'db.hintPlay' : 'db.hintStudy')}</p>
          <div className="studio-progress-content">
            <div className="studio-weekly-chart">
              {practiced ? (
                <>
                  <svg viewBox="0 0 450 150" role="img" aria-label={t('db.chartAria', { n: reviewed })}>
                    <defs>
                      <linearGradient id="studio-chart-fill" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="var(--accent)" stopOpacity=".28"/>
                        <stop offset="100%" stopColor="var(--accent)" stopOpacity=".02"/>
                      </linearGradient>
                    </defs>
                    <path d="M 15 140 H 435" className="studio-chart-axis"/>
                    <path d={chartArea} fill="url(#studio-chart-fill)"/>
                    <polyline points={chartLine} className="studio-chart-line"/>
                    {coords.map((pt, i) => <circle key={recent[i].key} cx={pt.x} cy={pt.y} r="3" className="studio-chart-dot"/>)}
                  </svg>
                  <div className="studio-chart-labels">{recent.map((day) => <span key={day.key} title={t('db.dayTitle', { n: day.count })}>{day.label}</span>)}</div>
                </>
              ) : (
                <div className="studio-chart-empty"><Icon name="games" size={29}/><span>{t('db.chartEmpty')}</span></div>
              )}
              <div className="studio-chart-note">{rich('db.chartNote')}</div>
            </div>
            <div className="studio-progress-stats">
              <div className="studio-progress-fact"><span><Icon name="check" size={16}/> {t('db.reviewedOnce')}</span><strong>{summary.learned} / {summary.total}</strong></div>
              <div className="studio-progress-fact"><span><Icon name="target" size={16}/> {t('db.introduced')}</span><strong>{summary.progress === null ? '—' : `${summary.progress}%`}</strong></div>
              <div className="studio-progress-fact"><span><Icon name="tree" size={16}/> {t('db.prepared')}</span><strong>{summary.lines}</strong></div>
              {summary.byRepertoire.map((rep) =>
                <div className="studio-progress-by-rep" key={rep.id}>
                  <div><span title={(role => rep.paused ? t('db.pausedRole', { role }) : role)(t(rep.role === 'Study' ? 'hv.study' : 'db.scopePlay'))}>{rep.name}{rep.paused ? ' · ⏸' : ''}</span><b>{rep.total ? `${rep.percent}%` : '—'}</b></div>
                  <div className="studio-progress-track"><i style={{ width: `${rep.percent}%` }}/></div>
                </div>
              )}
              {summary.byRepertoire.length === 0 && <div className="studio-progress-empty">{t('db.noReps')}</div>}
            </div>
          </div>
        </section>


          <div className="studio-kpi-row" aria-label={t('db.overviewAria')}>
            <div className="studio-kpi">
              <Icon name="train" size={23}/>
              <strong>{summary.today}</strong>
              <span>{t('db.daily')}</span>
            </div>
            <div className="studio-kpi">
              <Icon name="target" size={23}/>
              <strong title={t('db.reviewedTitle')}>{summary.progress === null ? '—' : `${summary.progress}%`}</strong>
              <span>{t('db.movesReviewed')}</span>
            </div>
            <div className="studio-kpi">
              <Icon name="tree" size={23}/>
              <strong title={t('db.linesTitle')}>{summary.lines}</strong>
              <span>{t('db.prepared')}</span>
            </div>
          </div>

        <section className="studio-featured-card" aria-label={t('db.featuredAria')}>
          {active ? (
            <>
              <div className="studio-preview-stage">
                <Board
                  className="studio-preview-board"
                  position={frame.key}
                  orientation={active.side}
                  movable={null}
                  lastMove={frame.uci ? uciToArrow(frame.uci) : null}
                />
              </div>
              <div className="studio-featured-detail">
                <span className="studio-card-kicker">{t('db.explore')}</span>
                <select aria-label={t('db.featured')} className="studio-featured-picker" value={active.id} onChange={(event) => onPick(event.target.value)}>
                  {repertoires.map((rep) => <option key={rep.id} value={rep.id}>{rep.name}</option>)}
                </select>
                <h2>{active.name}</h2>
                <p className="studio-move-caption" aria-live="polite">{position === 0 ? t('tr.start') : formatLine(frames.slice(1, position + 1).map((m) => m.san!))}</p>
                <div className="studio-preview-nav" aria-label={t('db.previewAria')}>
                  <button aria-label={t('db.prev')} title={t('db.prev')} onClick={() => { setAutoplay(false); setPly((i) => Math.max(0, i - 1)); }} disabled={position === 0}><Icon name="prev"/></button>
                  <button className="studio-preview-play" aria-label={t(autoplay ? 'db.pausePlayback' : 'db.playLine')} title={t(autoplay ? 'db.pause' : 'db.playMain')} aria-pressed={autoplay} onClick={() => { if (autoplay) setAutoplay(false); else { if (position >= frames.length - 1) setPly(0); setAutoplay(true); } }} disabled={frames.length <= 1}><Icon name={autoplay ? 'pause' : 'play'}/></button>
                  <button aria-label={t('db.nextMove')} title={t('db.nextMove')} onClick={() => { setAutoplay(false); setPly((i) => Math.min(frames.length - 1, i + 1)); }} disabled={position === frames.length - 1}><Icon name="next"/></button>
                </div>
                <button className="studio-open-builder" onClick={() => onOpen(active.id, 'build')}><Icon name="board" size={17}/> {t('db.openBuilder')}</button>
              </div>
            </>
          ) : (
            <div className="studio-no-repertoire">
              <span className="studio-empty-piece" aria-hidden="true">♘</span>
              <h2>{t('db.nextOpening')}</h2>
              <p>{t('db.firstRep')}</p>
              <button className="studio-open-builder" onClick={onNewRepertoire}><Icon name="plus"/> {t('hv.newRep')}</button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
