import { useEffect, useMemo, useState } from 'react';
import { Icon } from './Icon';
import { rich, t, useLang, type MessageKey } from '../lib/i18n';
import { DrillSession, Stars } from './EndgameDrill';
import { PuzzleSession } from './EndgamePuzzles';
import { activeProfile, useApp } from '../lib/store';
import { LEVEL_LABEL, lessonsFor, puzzleGroups, stages, type Drill, type PuzzleTest, type Section } from '../lib/endgames/curriculum';
import { useCoursesVersion } from '../lib/courses/courses';
import { CourseNotes } from './CourseNotes';
import {
  BOX_DAYS,
  drillStatus,
  dueDrills,
  EMPTY_PROGRESS,
  formatDue,
  formatMs,
  MASTERED_BOX,
  nextSection,
  sectionMastery,
  sectionQueue,
  summary,
  testScore,
  weakSpots,
  weakTests,
  type EndgameProgress,
} from '../lib/endgames/progress';
import { DIFFICULTIES, lichessThemeUrl, type PuzzleDifficulty } from '../lib/endgames/puzzles';

type Mode = { kind: 'overview' } | { kind: 'drills'; drills: Drill[]; title: string } | { kind: 'puzzles'; test: PuzzleTest; count: number };

const DIFFICULTY_KEY = 'repertoire2-puzzle-difficulty';

function savedDifficulty(): PuzzleDifficulty {
  try {
    const v = localStorage.getItem(DIFFICULTY_KEY);
    if (DIFFICULTIES.some((d) => d.value === v)) return v as PuzzleDifficulty;
  } catch {
    /* ignore */
  }
  return 'normal';
}

/** The active player's endgame progress (empty for someone who has not started). */
export function useEndgameProgress(): EndgameProgress {
  return useApp((s) => activeProfile(s)?.endgames) ?? EMPTY_PROGRESS;
}

export function EndgamesView() {
  useLang();
  const progress = useEndgameProgress();
  const courses = useCoursesVersion();
  const STAGES = stages();
  const PUZZLE_GROUPS = puzzleGroups();
  const [mode, setMode] = useState<Mode>({ kind: 'overview' });
  const [difficulty, setDifficulty] = useState<PuzzleDifficulty>(savedDifficulty);
  const [open, setOpen] = useState<string | null>(null);
  // A session starts at the top of the page, with the board in view.
  // In braces: newer browsers return a promise from scrollTo, and React would take it for a cleanup function.
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [mode]);

  // Recomputed when the progress changes (the overview is shown again after every session).
  const sum = useMemo(() => summary(progress), [progress, courses]);
  const due = useMemo(() => dueDrills(progress), [progress, courses]);
  const next = useMemo(() => nextSection(progress), [progress, courses]);
  const weak = useMemo(() => weakSpots(progress), [progress, courses]);
  const weakT = useMemo(() => weakTests(progress), [progress, courses]);

  const back = () => setMode({ kind: 'overview' });

  if (mode.kind === 'drills') return <DrillSession drills={mode.drills} title={mode.title} onExit={back} />;
  if (mode.kind === 'puzzles') return <PuzzleSession test={mode.test} count={mode.count} difficulty={difficulty} onExit={back} />;

  const startDrills = (drills: Drill[], title: string) => drills.length && setMode({ kind: 'drills', drills, title });
  const chooseDifficulty = (d: PuzzleDifficulty) => {
    setDifficulty(d);
    try {
      localStorage.setItem(DIFFICULTY_KEY, d);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="stack eg-overview" style={{ gap: 22 }}>
      <section className="card card-pad stack eg-hero">
        <div className="eg-hero-top">
          <div className="stack" style={{ gap: 6, flex: '1 1 280px' }}>
            <div className="studio-overline">{t('egv.score')}</div>
            <div className="eg-score">
              <b>{Math.round(sum.mastery * 100)}%</b>
              <span className="muted">
                {t('egv.summary', { m: sum.mastered, total: sum.total, p: sum.testsPassed, tests: sum.tests })}
              </span>
            </div>
            <div className="progress eg-progress" title={t('egv.scoreTitle')}>
              <div style={{ width: `${sum.mastery * 100}%` }} />
            </div>
          </div>
          <div className="stat-row eg-stats">
            <div className="stat" title={t('egv.newTitle')}>
              <b>{sum.fresh}</b>
              <span>{t('egv.new')}</span>
            </div>
            <div className="stat" title={t('egv.learningTitle')}>
              <b style={{ color: sum.learning ? 'var(--accent)' : undefined }}>{sum.learning}</b>
              <span>{t('egv.learning')}</span>
            </div>
            <div className="stat" title={t('egv.masteredTitle')}>
              <b style={{ color: sum.mastered ? 'var(--mine)' : undefined }}>{sum.mastered}</b>
              <span>{t('egv.mastered')}</span>
            </div>
            <div className="stat" title={t('egv.dueTitle')}>
              <b style={{ color: sum.due ? 'var(--due)' : undefined }}>{sum.due}</b>
              <span>{t('egv.due')}</span>
            </div>
          </div>
        </div>
        <div className="row wrap" style={{ gap: 10 }}>
          <button className={`btn ${due.length ? 'primary' : ''}`} disabled={!due.length} onClick={() => startDrills(due, t('egv.review'))}>
            <Icon name="train" size={16} /> {due.length ? t('egv.reviewDue', { n: due.length }) : t('egv.nothingDue')}
          </button>
          {next && (
            <button className={`btn ${due.length ? '' : 'primary'}`} onClick={() => startDrills(sectionQueue(next, progress), next.title)}>
              <Icon name="next" size={16} /> {t('egv.continue', { title: next.title })}
            </button>
          )}
          {!next && <span className="badge mine">{t('egv.allMastered')}</span>}
        </div>
      </section>

      {(weak.length > 0 || weakT.length > 0) && (
        <section className="card card-pad stack">
          <h2 style={{ fontSize: 17 }}>{t('egv.stillToTrain')}</h2>
          <div className="eg-weak">
            {weak.map(({ drill, section, misses }) => (
              <button key={drill.id} className="eg-weak-item" onClick={() => startDrills([drill], drill.title)}>
                <span className="badge gap">{t('egv.missedN', { n: misses })}</span>
                <span>
                  <b>{drill.title}</b>
                  <small>{section.title}</small>
                </span>
                <Icon name="next" size={16} />
              </button>
            ))}
            {weakT.slice(0, 4).map(({ test, score }) => (
              <button key={test.theme} className="eg-weak-item" onClick={() => setMode({ kind: 'puzzles', test, count: 10 })}>
                <span className="badge due">
                  {score.solved}/{score.played}
                </span>
                <span>
                  <b>{test.title}</b>
                  <small>{t('egv.puzzlesNeed', { need: score.need, size: score.size })}</small>
                </span>
                <Icon name="next" size={16} />
              </button>
            ))}
          </div>
        </section>
      )}

      {STAGES.map((stage, si) => (
        <section key={stage.id} className="stack" style={{ gap: 12 }}>
          <div className="studio-section-heading">
            <div>
              <h2>
                {si + 1}. {stage.title}
              </h2>
              <span>{stage.lead}</span>
            </div>
          </div>
          <div className="eg-sections">
            {stage.sections.map((section) => (
              <SectionCard
                key={section.id}
                section={section}
                progress={progress}
                open={open === section.id}
                onToggle={() => setOpen(open === section.id ? null : section.id)}
                onPractise={(drills) => startDrills(drills, section.title)}
                onPuzzles={(theme) => {
                  const test = PUZZLE_GROUPS.flatMap((g) => g.tests).find((x) => x.theme === theme);
                  if (test) setMode({ kind: 'puzzles', test, count: 10 });
                }}
              />
            ))}
          </div>
        </section>
      ))}

      <section className="stack" style={{ gap: 12 }}>
        <div className="studio-section-heading">
          <div>
            <h2>{t('egv.patterns', { n: STAGES.length + 1 })}</h2>
            <span>{t('egv.patternsLead')}</span>
          </div>
          <label className="row small" style={{ gap: 6 }}>
            <span className="muted">{t('egv.difficulty')}</span>
            <select className="input" value={difficulty} onChange={(e) => chooseDifficulty(e.target.value as PuzzleDifficulty)}>
              {DIFFICULTIES.map((d) => (
                <option key={d.value} value={d.value}>
                  {t(`egp.${d.value}` as MessageKey)}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="eg-sections eg-puzzle-groups">
          {PUZZLE_GROUPS.map((group) => (
            <div key={group.id} className="card card-pad stack eg-section">
              <div>
                <h3>{group.title}</h3>
                <div className="small muted">{group.lead}</div>
              </div>
              <div className="eg-tests">
                {group.tests.map((test) => {
                  const sc = testScore(test, progress.puzzles[test.theme]);
                  return (
                    <div key={test.theme} className="eg-test" title={test.about}>
                      <span className={`eg-dot ${sc.passed ? 'mastered' : sc.played ? 'learning' : 'new'}`} />
                      <span className="eg-test-name">{test.title}</span>
                      <span className="small muted eg-test-score">
                        {sc.passed ? t('egv.passed') : sc.played ? `${sc.solved}/${sc.played}` : '—'}
                      </span>
                      <button className="btn sm" onClick={() => setMode({ kind: 'puzzles', test, count: test.size })} title={t('egv.testTitle', { size: test.size, need: sc.need })}>
                        {t('egv.test', { size: test.size })}
                      </button>
                      <button className="btn sm ghost" onClick={() => setMode({ kind: 'puzzles', test, count: 5 })} title={t('egv.fiveTitle')}>
                        5
                      </button>
                      <a className="btn sm icon ghost" href={lichessThemeUrl(test.theme)} target="_blank" rel="noopener noreferrer" title={t('egv.themeLichess')}>
                        <Icon name="external" size={13} />
                      </a>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <details className="card card-pad eg-howto">
        <summary>
          <b>{t('egv.howTitle')}</b>
        </summary>
        <div className="stack small" style={{ gap: 8, marginTop: 10 }}>
          <p>{rich('egv.how1')}</p>
          <p>{rich('egv.how2')}</p>
          <p>{rich('egv.how3', { days: BOX_DAYS.slice(MASTERED_BOX).join(', ') })}</p>
          <p>{rich('egv.how4')}</p>
          <p>{rich('egv.how5')}</p>
        </div>
      </details>
    </div>
  );
}

function SectionCard({
  section,
  progress,
  open,
  onToggle,
  onPractise,
  onPuzzles,
}: {
  section: Section;
  progress: EndgameProgress;
  open: boolean;
  onToggle: () => void;
  onPractise: (drills: Drill[]) => void;
  onPuzzles: (theme: string) => void;
}) {
  const mastery = sectionMastery(section, progress);
  const done = mastery >= 1;
  const own = section.drills.filter((d) => !d.course);
  const course = section.drills.filter((d) => d.course);
  const courseDone = course.filter((d) => drillStatus(progress.drills[d.id]) === 'mastered').length;
  const lessons = lessonsFor(section.id);
  return (
    <div className={`card card-pad stack eg-section ${done ? 'done' : ''}`}>
      <div className="row" style={{ alignItems: 'flex-start' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3>{section.title}</h3>
          <span className={`badge eg-level-${section.level}`}>{LEVEL_LABEL[section.level]}</span>
        </div>
        <span className="eg-pct" title={t('egv.pctTitle')}>
          {done ? '✓' : `${Math.round(mastery * 100)}%`}
        </span>
      </div>
      <div className="progress">
        <div style={{ width: `${mastery * 100}%` }} />
      </div>
      <div className="eg-drills">
        {own.map((d) => (
          <DrillRow key={d.id} drill={d} progress={progress} onPlay={() => onPractise([d])} />
        ))}
      </div>
      {course.length > 0 && (
        <details className="eg-course-drills" open={!own.length}>
          <summary className="small">
            <b>{t('egv.fromCourses')}</b>
            {t('egv.positions', { n: course.length })}
            {courseDone ? t('egv.nMastered', { n: courseDone }) : ''}
          </summary>
          <div className="eg-drills">
            {course.map((d) => (
              <DrillRow key={d.id} drill={d} progress={progress} onPlay={() => onPractise([d])} />
            ))}
          </div>
        </details>
      )}
      <div className="row wrap" style={{ gap: 8 }}>
        <button className={`btn sm ${done ? '' : 'primary'}`} onClick={() => onPractise(sectionQueue(section, progress))}>
          <Icon name="play" size={13} /> {done ? t('egv.practiseAgain') : t('egv.practise')}
        </button>
        <button className="btn sm ghost" onClick={onToggle} aria-expanded={open}>
          <Icon name="hint" size={13} /> {open ? t('egv.hideMethod') : t('egv.method')}
          {lessons.length ? ` (+${lessons.length})` : ''}
        </button>
        {section.puzzles?.[0] && (
          <button className="btn sm ghost" onClick={() => onPuzzles(section.puzzles![0])} title={t('egv.puzzlesTitle')}>
            {t('egv.puzzles')}
          </button>
        )}
      </div>
      {open && (
        <div className="stack small eg-method" style={{ gap: 6 }}>
          <div>{section.rule}</div>
          {section.learn.map((l) => (
            <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer">
              <Icon name="external" size={12} /> {l.label}
            </a>
          ))}
          {lessons.map((l) => (
            <CourseNotes key={l.id} title={l.title} source={l.source} fen={l.fen} sans={l.sans ?? []} notes={l.notes} open={false} />
          ))}
        </div>
      )}
    </div>
  );
}

function DrillRow({ drill, progress, onPlay }: { drill: Drill; progress: EndgameProgress; onPlay: () => void }) {
  const r = progress.drills[drill.id];
  const status = drillStatus(r);
  const label =
    status === 'new'
      ? t('egv.new')
      : status === 'due'
        ? r && r.box >= MASTERED_BOX
          ? t('egv.dueUpkeep')
          : t('egv.practiseAgainL')
        : status === 'mastered'
          ? t('egv.masteredDue', { due: formatDue(r!.due) })
          : t('egv.inARow', { n: r!.box });
  return (
    <button className="eg-drill-row" onClick={onPlay} title={t('egv.practiseTitle', { title: drill.title })}>
      <span className={`eg-dot ${status}`} />
      <span className="eg-drill-name">
        {drill.title}
        {drill.random && <span className="faint">{t('egv.random')}</span>}
        {drill.verdict && <span className="faint">{t('egv.winOrDraw')}</span>}
      </span>
      <span className="eg-boxes" aria-hidden>
        {[0, 1, 2].map((i) => (
          <i key={i} className={(r?.box ?? 0) > i ? 'on' : ''} />
        ))}
      </span>
      {r && r.attempts > 0 && <Stars n={r.recent.at(-1) ?? 0} />}
      <span className="small muted eg-drill-state">
        {label}
        {r?.bestMs && drill.targetSec ? t('egv.best', { time: formatMs(r.bestMs) }) : ''}
      </span>
    </button>
  );
}
