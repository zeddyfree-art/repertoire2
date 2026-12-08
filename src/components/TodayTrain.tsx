import { useEffect, useState } from 'react';
import { counts } from '../lib/srs';
import { activeProfile, orderedReps, useApp } from '../lib/store';
import { saveNow, type SaveResult } from '../lib/sync';
import { setTraining, type Repertoire } from '../lib/repertoire';
import { frequentMistakes, repTraining, reviewOnlyPlan, todayPlan, trainPrefs, unlearnedMoves, type FrequentMistakesPart, type TodayPart, type TrainPrefs } from '../lib/today';
import { Icon } from './Icon';
import { LineReviewSession } from './LineReview';
import { DeckTabs, MistakeSession } from './MistakesTrain';
import { SavedNote } from './SaveIndicator';
import { ReviewSession, type SessionScore } from './TrainView';
import { t, useLang } from '../lib/i18n';

/** The player's training choices, changed here and synced to their other devices. */
export function useTrainPrefs(): [TrainPrefs, (patch: Partial<TrainPrefs>) => void] {
  const profile = useApp(activeProfile);
  const prefs = trainPrefs(profile);
  const set = (patch: Partial<TrainPrefs>) => profile && useApp.getState().updateProfile(profile.id, { trainPrefs: { ...prefs, ...patch } });
  return [prefs, set];
}

/** One repertoire's review setting: whole lines or single cards. Kept with the repertoire, the same on all your devices.
 *  New moves are not a number per session: Learn new moves goes on until you stop. */
export function RepSessionSettings({ rep, compact = false }: { rep: Repertoire; compact?: boolean }) {
  useLang();
  const [prefs] = useTrainPrefs();
  const own = repTraining(rep, prefs);
  const set = (patch: { wholeLines?: boolean }) =>
    useApp.getState().updateRep(rep.id, (r) => setTraining(r, patch), 'session settings', { undoable: false });
  return (
    <label className="row small" style={{ gap: 6, cursor: 'pointer', alignItems: 'flex-start' }}>
      <input type="checkbox" checked={own.wholeLines} onChange={(e) => set({ wholeLines: e.target.checked })} style={{ marginTop: 2 }} />
      <span>
        <b>{t('td.wholeLines')}</b>
        {!compact && <span className="muted">{t('td.wholeLinesHelp')}</span>}
      </span>
    </label>
  );
}

/** Today's settings: your mistake cards, and each repertoire's own settings in one place. */
function TodaySettings({ reps }: { reps: Repertoire[] }) {
  useLang();
  return (
    <div className="stack" style={{ gap: 10 }}>
      {reps.map((r) => (
        <div key={r.id} className="stack" style={{ gap: 4 }}>
          <div className="small">
            <b>
              {r.side === 'white' ? '♔' : '♚'} {r.name}
            </b>
            <span className="faint">{t('td.onOwnTab', { depth: r.trainDepth ? t('tv.upTo', { n: r.trainDepth }) : t('tv.allMoves') })}</span>
          </div>
          <RepSessionSettings rep={r} compact />
        </div>
      ))}
      <div className="small faint">{t('td.styleNote')}</div>
    </div>
  );
}

/** The Train tab's first page: one button for today's session over everything. */
export function TodayTrain() {
  useLang();
  const [prefs, setPrefs] = useTrainPrefs();
  const myCards = useApp((s) => (s.data.mistakes ?? []).some((m) => m.profileId === s.data.activeProfileId));
  const data = useApp((s) => s.data);
  const autostart = useApp((s) => s.todayAutostart);
  const [session, setSession] = useState<(TodayPart | FrequentMistakesPart)[] | null>(null);
  const [learningRep, setLearningRep] = useState<string | null>(null);
  const [settings, setSettings] = useState(false);
  const [selectedForLearning, setSelectedForLearning] = useState<string>('');
  const reps = orderedReps(data, data.activeProfileId);
  const reviewPlan = reviewOnlyPlan(
    reps,
    (data.mistakes ?? []).filter((m) => m.profileId === data.activeProfileId),
    prefs,
  );

  // Home shortcuts start the selected session directly.
  useEffect(() => {
    if (!autostart) return;
    useApp.getState().clearTodayAutostart();
    const parts = autostart === 'frequent' ? frequentMistakes(reps) : reviewPlan.parts;
    if (parts.length) setSession(parts);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autostart]);

  if (session) return <TodaySession parts={session} onExit={() => setSession(null)} />;
  if (learningRep) return <LearnNewMoves repId={learningRep} onExit={() => setLearningRep(null)} />;

  const frequent = frequentMistakes(reps);
  const frequentCount = frequent.reduce((total, part) => total + part.items.length, 0);
  const paused = reps.filter((r) => r.paused);
  const byRep = new Map<string, { reviews: number; fresh: number }>();
  for (const p of reviewPlan.parts) {
    if (p.kind === 'mistakes') continue;
    const x = byRep.get(p.repId) ?? { reviews: 0, fresh: 0 };
    if (p.kind === 'review') x.reviews += p.items.length;
    else x.fresh += p.items.length;
    byRep.set(p.repId, x);
  }
  const mistakes = reviewPlan.parts.find((p) => p.kind === 'mistakes');
  const available = reps.filter((r) => !r.paused && unlearnedMoves(r).length > 0);

  return (
    <div style={{ maxWidth: 760, margin: '0 auto' }} className="stack">
      <DeckTabs />
      <div className="card card-pad stack today-card">
        <div className="row">
          <h2>{t('td.today')}</h2>
          <span className="spacer" />
          <button className="btn sm ghost" aria-pressed={settings} aria-expanded={settings} onClick={() => setSettings((x) => !x)} title={t('td.settingsTitle')}>
            <Icon name="settings" size={15} /> {t('tr.settings')}
          </button>
        </div>
        <p className="muted">{t('td.lead')}</p>
        <div className="studio-train-entry-actions">
          <section className="studio-train-action">
            <div className="studio-mini-kicker">{t('td.kickReview')}</div>
            <h3>{t('td.review')}</h3>
            <p>{t('td.reviewLead')}</p>
            <button className="btn primary lg" disabled={!reviewPlan.total} onClick={() => setSession(reviewPlan.parts)}>
              <Icon name="train" size={18}/> {t('tr.review', { n: reviewPlan.total })}
            </button>
            {!reviewPlan.total && <small className="muted">{t('td.upToDate')}</small>}
          </section>
          <section className="studio-train-action">
            <div className="studio-mini-kicker">{t('td.kickLearn')}</div>
            <h3>{t('td.learn')}</h3>
            <p>{t('td.learnLead')}</p>
            <label className="field">
              <span className="small">{t('td.choose')}</span>
              <select className="input" aria-label={t('td.chooseAria')} value={selectedForLearning || available[0]?.id || ''}
                onChange={(e) => setSelectedForLearning(e.target.value)}>
                {available.length ? available.map((r) => (
                  <option key={r.id} value={r.id}>{t('td.optionNew', { name: r.name, n: unlearnedMoves(r).length })}</option>
                )) : <option value="">{t('td.noNew')}</option>}
              </select>
            </label>
            <button className="btn lg" disabled={!available.length}
              onClick={() => setLearningRep(available.some((r) => r.id === selectedForLearning) ? selectedForLearning : available[0].id)}>
              <Icon name="play" size={18}/> {t('td.startLearning')}
            </button>
          </section>
          <section className="studio-train-action studio-frequent-mistakes">
            <h3>{t('td.frequent')}</h3>
            <p>{t('td.frequentLead')}</p>
            <button className="btn lg" disabled={!frequentCount} onClick={() => setSession(frequent)}>
              <Icon name="train" size={18} /> {t('td.practiseFrequent', { n: frequentCount })}
            </button>
            {!frequentCount && <small className="muted">{t('td.noFlagged')}</small>}
          </section>
        </div>
        {reviewPlan.total > 0 && (
          <details className="studio-review-breakdown">
            <summary className="small muted">{t('td.dueAcross', { n: reviewPlan.total })}</summary>
            <ul className="today-list small">
              {reps.filter((r) => byRep.has(r.id)).map((r) => (
                <li key={r.id}>{t('td.repDue', { name: `${r.side === 'white' ? '♔' : '♚'} ${r.name}`, n: byRep.get(r.id)?.reviews ?? 0 })}</li>
              ))}
              {mistakes && <li>{t('td.mistakesDue', { n: mistakes.cards.length })}</li>}
            </ul>
          </details>
        )}
        {myCards && (
          <label className="row small" style={{ gap: 6, cursor: 'pointer' }}>
            <input type="checkbox" checked={prefs.withMistakes} onChange={(e) => setPrefs({ withMistakes: e.target.checked })} />
            {t('td.includeMistakes')}
            {!prefs.withMistakes && <span className="faint">{t('td.ownTab')}</span>}
          </label>
        )}
        {paused.length > 0 && (
          <div className="small faint">{t('td.pausedOut', { names: paused.map((r) => r.name).join(', ') })}</div>
        )}
        {settings && <TodaySettings reps={reps.filter((r) => !r.paused)} />}
      </div>
      <details className="card card-pad help">
        <summary>
          <b style={{ color: 'var(--text)' }}>{t('td.howTitle')}</b>
        </summary>
        <div className="stack" style={{ gap: 6, marginTop: 8 }}>
          <div>{t('td.how1')}</div>
          <div>{t('td.how2')}</div>
        </div>
      </details>
    </div>
  );
}

/** A single continuous learning session; unreached cards stay new when Stop is pressed.
 * ReviewSession grades a new card only after it has been taught and recalled. */
export function LearnNewMoves({ repId, onExit }: { repId: string; onExit: () => void }) {
  useLang();
  const rep = useApp((s) => s.data.repertoires.find((r) => r.id === repId));
  const [batch, setBatch] = useState(0);
  const [learned, setLearned] = useState(0);
  // Three cards at a time prevents an enormous teaching queue whose recall
  // tests would otherwise happen far too late. Batches advance automatically:
  // no 5/10 settings, no extra confirmation, Stop is always available.
  const [items, setItems] = useState(() => {
    const chosen = useApp.getState().data.repertoires.find((r) => r.id === repId);
    return chosen ? unlearnedMoves(chosen).slice(0, 3).map((i) => ({ ...i, kind: 'learn' as const })) : [];
  });
  if (!rep) return <div className="card card-pad"><p>{t('td.repGone')}</p><button className="btn" onClick={onExit}>{t('tr.back')}</button></div>;
  if (rep.paused) return <div className="card card-pad stack"><h2>{t('td.pausedTitle')}</h2><p>{t('td.pausedBody')}</p><button className="btn" onClick={onExit}>{t('tr.back')}</button></div>;
  const advance = () => {
    setLearned((n) => n + items.length);
    const current = useApp.getState().data.repertoires.find((r) => r.id === repId);
    setItems(current ? unlearnedMoves(current).slice(0, 3).map((i) => ({ ...i, kind: 'learn' as const })) : []);
    setBatch((n) => n + 1);
  };
  return (
    <div className="stack studio-continuous-learn" style={{ gap: 10 }}>
      <div className="today-bar small"><b>{t('td.learn')}</b><span className="muted">{t('td.learnBar', { name: rep.name })}</span></div>
      {!items.length ? (
        <div className="card card-pad stack studio-learning-rest">
          <h2>{t('td.allIntroduced')}</h2>
          <p>{t('td.learnedCount', { n: learned })}</p>
          <div className="row wrap"><button className="btn primary" onClick={onExit}>{t('td.finish')}</button></div>
        </div>
      ) : (
        <ReviewSession key={batch} rep={rep} initial={items} onExit={onExit} onDone={advance} />
      )}
    </div>
  );
}

function partLabel(part: TodayPart | FrequentMistakesPart, name: string | undefined): string {
  if (part.kind === 'mistakes') return t('td.partMistakes', { n: part.cards.length });
  return t(part.kind === 'new' ? 'td.partNew' : 'td.partReviews', { name: name ?? t('td.repertoire'), n: part.items.length });
}

/** Today's session: its parts one after another, then one summary. */
function TodaySession({ parts, onExit }: { parts: (TodayPart | FrequentMistakesPart)[]; onExit: () => void }) {
  useLang();
  const reps = useApp((s) => s.data.repertoires);
  const activeRepId = useApp((s) => s.data.activeRepId);
  const profile = useApp(activeProfile);
  // Whole lines or single cards per repertoire, as chosen when the session started.
  const [wholeLines] = useState(() => new Map(reps.map((r) => [r.id, repTraining(r, trainPrefs(profile)).wholeLines])));
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState<SessionScore>({ good: 0, bad: 0 });
  const part = parts[index];
  const practice = parts[0]?.kind === 'frequent';
  const rep = part && part.kind !== 'mistakes' ? reps.find((r) => r.id === part.repId) : undefined;
  const gone = !!part && part.kind !== 'mistakes' && (!rep || (practice && rep.paused));

  // The repertoire being trained is the selected one, so "Open in Build" opens the right one.
  useEffect(() => {
    if (rep && rep.id !== activeRepId) useApp.getState().setActiveRep(rep.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);
  // A repertoire deleted meanwhile (here or on another device): skip its part.
  useEffect(() => {
    if (gone) setIndex((i) => i + 1);
  }, [gone, index]);

  const next = (s: SessionScore) => {
    setScore((x) => ({ good: x.good + s.good, bad: x.bad + s.bad }));
    setIndex((i) => i + 1);
  };

  if (!part) {
    if (!practice) return <TodayDone score={score} onBack={onExit} />;
    return (
      <div className="card card-pad stack">
        <h2>{t('td.frequentDone')}</h2>
        <p>{t('td.frequentScore', { good: score.good, bad: score.bad })}</p>
        <button className="btn primary" onClick={onExit}>{t('td.backToday')}</button>
      </div>
    );
  }
  if (gone || (part.kind !== 'mistakes' && !rep)) return null;

  const bar = (
    <div className="today-bar small">
      <b>{t(practice ? 'td.frequent' : 'td.today')}</b>
      <span className="muted">{t('td.part', { i: index + 1, n: parts.length, label: (practice ? rep?.name : partLabel(part, rep?.name)) ?? '' })}</span>
    </div>
  );
  let body: React.ReactNode;
  if (part.kind === 'mistakes') body = <MistakeSession key={index} initial={part.cards} onExit={onExit} onDone={next} />;
  else if (wholeLines.get(rep!.id) && part.kind === 'new') body = <LineReviewSession key={index} rep={rep!} items={part.items} start={[]} onExit={onExit} onDone={next} />;
  else
    body = (
      <ReviewSession
        key={index}
        rep={rep!}
        practice={practice}
        initial={part.items.map((it) => ({ ...it, kind: part.kind === 'new' ? ('learn' as const) : ('review' as const) }))}
        onExit={onExit}
        onDone={next}
      />
    );
  return (
    <div className="stack" style={{ gap: 8 }}>
      {bar}
      {body}
    </div>
  );
}

function TodayDone({ score, onBack }: { score: SessionScore; onBack: () => void }) {
  useLang();
  const data = useApp((s) => s.data);
  const profile = useApp(activeProfile);
  const [saved, setSaved] = useState<SaveResult | 'saving' | null>('saving');
  useEffect(() => {
    let alive = true;
    saveNow().then((r) => alive && setSaved(r));
    return () => {
      alive = false;
    };
  }, []);
  const reps = orderedReps(data, data.activeProfileId);
  const left = todayPlan(
    reps.map((r) => ({ ...r, newMoves: 0 })),
    (data.mistakes ?? []).filter((m) => m.profileId === data.activeProfileId),
    { ...trainPrefs(profile), newMoves: 0, newMistakes: 0 },
  );
  const fresh = reps.filter((r) => !r.paused).reduce((a, r) => a + counts(r).fresh, 0);
  return (
    <div style={{ maxWidth: 560, margin: '40px auto' }} className="card card-pad stack">
      <h2>{t('td.done')}</h2>
      <div className="stat-row">
        <div className="stat">
          <b style={{ color: 'var(--mine)' }}>{score.good}</b>
          <span>{t('tr.rightFirst')}</span>
        </div>
        <div className="stat">
          <b style={{ color: 'var(--gap)' }}>{score.bad}</b>
          <span>{t('tr.wrongSoon')}</span>
        </div>
        <div className="stat">
          <b>{left.total}</b>
          <span>{t('tr.stillDue')}</span>
        </div>
      </div>
      {fresh > 0 && <div className="small muted">{t('td.waiting', { n: fresh })}</div>}
      {saved && <SavedNote state={saved} />}
      <div className="row">
        <button className="btn primary" onClick={onBack}>
          {t('tr.back')}
        </button>
      </div>
    </div>
  );
}
