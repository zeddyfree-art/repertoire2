import { useEffect, useState } from 'react';
import { loadCourses } from './lib/courses/courses';
import { AboutView } from './components/AboutView';
import { AuditView } from './components/AuditView';
import { Footer } from './components/Footer';
import { ErrorBoundary } from './components/ErrorBoundary';
import { BuildView } from './components/BuildView';
import { AnalysisPill, GamesView } from './components/GamesView';
import { HomeView } from './components/HomeView';
import { WorkspaceHeader } from './components/WorkspaceHeader';
import { LegacyImportPrompt } from './components/LegacyImport';
import { Icon, type IconName } from './components/Icon';
import { PlayView } from './components/PlayView';
import { SkillsView } from './components/SkillsView';
import { SaveIndicator, SyncBanner, UpdateBanner } from './components/SaveIndicator';
import { WhatsNew } from './components/WhatsNew';
import { markVersionSeen } from './lib/changelog';
import { SettingsView } from './components/SettingsView';
import { TrainView } from './components/TrainView';
import { TreeView } from './components/TreeView';
import { googleClientId, preloadGoogle } from './lib/drive';
import { useKey } from './lib/hooks';
import { t, useLang, type MessageKey } from './lib/i18n';
import { setAppearance, useAppearance } from './lib/appearance';
import { useTodayPlan } from './lib/today';
import { activeRep, PROFILE_COLORS, useApp, type View } from './lib/store';
import { connectDrive, reconnectMessage, syncNow, useSync } from './lib/sync';

const NAV: { view: View; label: MessageKey; icon: IconName; needsRep: boolean }[] = [
  { view: 'home', label: 'nav.home', icon: 'home', needsRep: false },
  { view: 'train', label: 'nav.train', icon: 'train', needsRep: false },
  { view: 'build', label: 'nav.build', icon: 'board', needsRep: true },
  { view: 'tree', label: 'nav.tree', icon: 'tree', needsRep: true },
  { view: 'play', label: 'nav.play', icon: 'play', needsRep: false },
  { view: 'skills', label: 'nav.skills', icon: 'target', needsRep: false },
  { view: 'games', label: 'nav.games', icon: 'games', needsRep: false },
  { view: 'audit', label: 'nav.audit', icon: 'audit', needsRep: true },
];

export function App() {
  useLang();
  const loaded = useApp((s) => s.loaded);
  const hasProfiles = useApp((s) => s.data.profiles.length > 0);
  const view = useApp((s) => s.view);
  const rep = useApp(activeRep);
  const toast = useApp((s) => s.toast);
  const trainDeck = useApp((s) => s.trainDeck);
  const { undoLast, redoLast, hideToast } = useApp.getState();

  useKey(
    (e) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      if (e.key.toLowerCase() === 'z' && !e.shiftKey) undoLast();
      else if (e.key.toLowerCase() === 'y' || (e.key.toLowerCase() === 'z' && e.shiftKey)) redoLast();
      else return;
      e.preventDefault();
    },
    [],
  );

  // Your own imported courses (kept on this device) join the training track.
  useEffect(() => {
    void loadCourses();
  }, []);

  // Another screen starts at its top, not where the previous one was scrolled to.
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [view]);

  // #about opens the About page, so it can be linked to; the address follows while it is open.
  useEffect(() => {
    const fromHash = () => {
      if (location.hash === '#about') useApp.getState().setView('about');
    };
    fromHash();
    addEventListener('hashchange', fromHash);
    return () => removeEventListener('hashchange', fromHash);
  }, []);
  useEffect(() => {
    const want = view === 'about' ? '#about' : '';
    if (location.hash !== want && (want || location.hash === '#about')) history.replaceState(null, '', location.pathname + location.search + want);
  }, [view]);

  if (!loaded) return null;
  if (!hasProfiles) {
    if (view !== 'about') return <><Onboarding /><LegacyImportPrompt /></>;
    return (
      <div className="app">
        <main>
          <AboutView standalone />
        </main>
        <Footer />
      </div>
    );
  }

  const needsRep = NAV.find((n) => n.view === view)?.needsRep;
  let content;
  if (needsRep && !rep) content = <HomeView />;
  else if (view === 'build') content = <BuildView key={rep!.id} />;
  else if (view === 'tree') content = <TreeView key={rep!.id} />;
  // Today's session goes from repertoire to repertoire (selecting each), so it must not start over when the selection changes.
  else if (view === 'train') content = <TrainView key={trainDeck === 'today' ? 'today' : (rep?.id ?? 'none')} />;
  else if (view === 'games') content = <GamesView />;
  else if (view === 'audit') content = <AuditView key={rep!.id} />;
  else if (view === 'play') content = <PlayView />;
  else if (view === 'skills') content = <SkillsView />;
  else if (view === 'settings') content = <SettingsView />;
  else if (view === 'about') content = <AboutView />;
  else content = <HomeView />;

  return (
    <div className="app">
      <TopBar />
      <UpdateBanner />
      <SyncBanner />
      <main>
        <ErrorBoundary key={view} onReset={() => useApp.getState().setView('home')}>
          {(view === 'build' || view === 'train' || view === 'tree' || view === 'play' || view === 'skills' || view === 'games' || view === 'audit' || view === 'settings') ? (
            <div className={`studio-workspace studio-workspace-${view}`}>
              <WorkspaceHeader view={view} rep={rep} />
              {content}
            </div>
          ) : content}
        </ErrorBoundary>
      </main>
      <Footer />
      <WhatsNew />
      <LegacyImportPrompt />
      {toast && (
        <div className="toast" role="status">
          <span>{toast.message}</span>
          {toast.action && (
            <button
              className="btn sm"
              onClick={() => {
                toast.action!.run();
                hideToast();
              }}
            >
              {toast.action.label}
            </button>
          )}
          <button className="btn sm icon ghost" style={{ color: 'inherit', border: 0 }} onClick={hideToast} aria-label={t('top.close')}>
            <Icon name="x" size={14} />
          </button>
        </div>
      )}
    </div>
  );
}

function SyncButton() {
  useLang();
  const status = useSync((s) => s.status);
  const error = useSync((s) => s.error);
  const setView = useApp((s) => s.setView);
  const showToast = useApp((s) => s.showToast);
  if (status === 'unconfigured' || status === 'off') return null;
  const color =
    status === 'synced' ? 'var(--mine)' : status === 'error' ? 'var(--gap)' : status === 'syncing' ? 'var(--accent)' : 'var(--due)';
  const title =
    status === 'synced'
      ? t('sync.synced')
      : status === 'syncing'
        ? t('sync.syncing')
        : status === 'pending'
          ? t('sync.pending')
          : status === 'needs-auth'
            ? t('sync.needsAuth')
            : t('sync.error', { error: error ?? '' });
  const click = () => {
    if (status === 'needs-auth') void reconnectMessage().then(showToast);
    else if (status === 'error') setView('settings');
    else syncNow();
  };
  return (
    <button className="btn icon ghost" onClick={click} title={title} style={{ color }}>
      <Icon name={status === 'syncing' ? 'refresh' : 'cloud'} />
    </button>
  );
}

function TopBar() {
  useLang();
  const appearance = useAppearance();
  const data = useApp((s) => s.data);
  const view = useApp((s) => s.view);
  const rep = useApp(activeRep);
  const canUndo = useApp((s) => s.undo.length > 0);
  const canRedo = useApp((s) => s.redo.length > 0);
  const { setView, setTrainDeck, setActiveProfile, undoLast, redoLast } = useApp.getState();


  // The same number as on the Overview and in today's session.
  const due = useTodayPlan().total;

  return (
    <header className="topbar">
      {/* Left: identity, selection and navigation. It wraps onto a second line on narrow screens. */}
      <div className="topbar-left">
        <div className="brand studio-brand" role="img" aria-label="Repertoire 2 — original chess knight and laurel">
          <img className="studio-brand-original" src={`${import.meta.env.BASE_URL}brand-lockup-v2.svg?v=round-b`} alt="" width="248" height="77" />
          <div className="studio-brand-compact" aria-hidden="true">
            <img className="studio-brand-knight studio-knight-light" src={`${import.meta.env.BASE_URL}brand-knight.svg?v=round-b`} alt="" width="48" height="48" />
            <img className="studio-brand-knight studio-knight-dark" src={`${import.meta.env.BASE_URL}brand-knight.svg?v=brand3`} alt="" width="48" height="48" />
            <span>Repertoire 2</span>
          </div>
        </div>

        {data.profiles.length > 1 && (
          <div className="profile-switch">
            {data.profiles.map((p) => (
              <button
                key={p.id}
                className={`profile-pill ${p.id === data.activeProfileId ? 'on' : ''}`}
                onClick={() => setActiveProfile(p.id)}
                title={p.name}
              >
                <span className="avatar" style={{ background: p.color }}>
                  {p.name.slice(0, 1).toUpperCase()}
                </span>
                <span className="pname">{p.name}</span>
              </button>
            ))}
          </div>
        )}


        <nav className="nav">
          {NAV.map((n) => (
            <button key={n.view} className={view === n.view ? 'on' : ''} disabled={n.needsRep && !rep} onClick={() => { if (n.view === 'train') setTrainDeck('today'); setView(n.view); }} title={t(n.label)}>
              <Icon name={n.icon} size={16} />
              <span className="label">{t(n.label)}</span>
              {n.view === 'train' && due > 0 && <span className="badge due">{due}</span>}
            </button>
          ))}
          <div className="studio-nav-spacer" aria-hidden="true" />
          <button className={view === 'settings' ? 'on studio-nav-settings' : 'studio-nav-settings'} onClick={() => setView('settings')} title={t('nav.settings')}>
            <Icon name="settings" size={17} />
            <span className="label">{t('nav.settings')}</span>
          </button>
        </nav>
      </div>

      {/* Right: always visible, whatever the window width. */}
      <div className="topbar-right">
        <div className="studio-appearance-toggle" role="group" aria-label={t('top.appearance')}>
          <button type="button" className={appearance === 'light' ? 'on' : ''} title={t('top.light')} aria-label={t('top.light')} aria-pressed={appearance === 'light'} onClick={() => setAppearance('light')}><Icon name="sun" size={17}/></button>
          <button type="button" className={appearance === 'auto' ? 'on' : ''} title={t('top.auto')} aria-label={t('top.autoLabel')} aria-pressed={appearance === 'auto'} onClick={() => setAppearance('auto')}><Icon name="monitor" size={17}/></button>
          <button type="button" className={appearance === 'dark' ? 'on' : ''} title={t('top.dark')} aria-label={t('top.dark')} aria-pressed={appearance === 'dark'} onClick={() => setAppearance('dark')}><Icon name="moon" size={17}/></button>
        </div>
        <AnalysisPill />
        <SaveIndicator />
        <SyncButton />
        <button className="btn icon ghost" disabled={!canUndo} onClick={undoLast} title={t('top.undo')}>
          <Icon name="undo" />
        </button>
        <button className="btn icon ghost" disabled={!canRedo} onClick={redoLast} title={t('top.redo')}>
          <Icon name="redo" />
        </button>
        <button className={`btn icon topbar-settings ${view === 'settings' ? '' : 'ghost'}`} onClick={() => setView('settings')} title={t('nav.settings')} aria-label={t('nav.settings')}>
          <Icon name="settings" />
        </button>
      </div>
    </header>
  );
}

const LEVELS: { label: MessageKey; ratings: number[]; rating: number }[] = [
  { label: 'level.beginner', ratings: [0, 1000, 1200], rating: 1000 },
  { label: 'level.club', ratings: [1400, 1600, 1800], rating: 1500 },
  { label: 'level.strong', ratings: [1800, 2000, 2200], rating: 2000 },
];

function Onboarding() {
  useLang();
  const { addProfile, setActiveProfile, showToast } = useApp.getState();
  // Someone new has nothing older to compare with: no "What's new" for them after they start.
  useEffect(() => markVersionSeen(), []);
  const [people, setPeople] = useState([{ name: '', level: 1 }]);
  const [loading, setLoading] = useState(false);
  const driveReady = !!googleClientId();

  const start = () => {
    const created = people
      .filter((p, i) => p.name.trim() || i === 0)
      .map((p, i) =>
        addProfile({
          name: p.name.trim() || t('start.me'),
          color: PROFILE_COLORS[i % PROFILE_COLORS.length],
          ratings: LEVELS[p.level].ratings,
          speeds: ['blitz', 'rapid', 'classical'],
          rating: LEVELS[p.level].rating,
        }),
      );
    setActiveProfile(created[0].id);
  };

  const loadFromDrive = async () => {
    setLoading(true);
    try {
      await connectDrive();
      if (!useApp.getState().data.profiles.length) showToast(t('start.noData'));
    } catch (e) {
      showToast((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const update = (i: number, patch: Partial<{ name: string; level: number }>) =>
    setPeople((ps) => ps.map((x, j) => (j === i ? { ...x, ...patch } : x)));

  return (
    <div className="studio-onboarding" style={{ minHeight: '100%', display: 'grid', gridTemplateRows: '1fr auto', gridTemplateColumns: 'minmax(0, 1fr)', padding: 16 }}>
      <div className="card card-pad stack" style={{ width: 'min(560px, 100%)', gap: 16, alignSelf: 'center', justifySelf: 'center' }}>
        <div className="row">
          <img className="studio-inline-brand" src={`${import.meta.env.BASE_URL}brand-transparent.svg?v=round-a`} alt="Repertoire 2" width="46" height="46" />
          <div>
            <h2 style={{ fontSize: 22 }}>{t('start.title')}</h2>
            <div className="muted">{t('start.lead')}</div>
          </div>
        </div>
        <div className="help">{t('start.help')}</div>
        {people.map((p, i) => (
          <div key={i} className="field">
            <label>{i === 0 ? t('start.yourName') : t('start.player', { n: i + 1 })}</label>
            <div className="row wrap">
              <input
                className="input"
                style={{ flex: '1 1 160px', minWidth: 0 }}
                placeholder={t('start.name')}
                value={p.name}
                autoFocus={i === 0}
                onChange={(e) => update(i, { name: e.target.value })}
              />
              <select className="input" style={{ minWidth: 0, maxWidth: '100%' }} value={p.level} onChange={(e) => update(i, { level: Number(e.target.value) })}>
                {LEVELS.map((l, j) => (
                  <option key={j} value={j}>
                    {t(l.label)}
                  </option>
                ))}
              </select>
              {i > 0 && (
                <button className="btn icon ghost" title={t('start.remove')} onClick={() => setPeople((ps) => ps.filter((_, j) => j !== i))}>
                  <Icon name="x" size={16} />
                </button>
              )}
            </div>
          </div>
        ))}
        <div>
          <button className="btn sm ghost" onClick={() => setPeople((ps) => [...ps, { name: '', level: 1 }])}>
            <Icon name="plus" size={14} /> {t('start.addPlayer')}
          </button>
        </div>
        <div className="row wrap">
          <span className="help">{t('start.later')}</span>
          <span className="spacer" />
          <button className="btn primary" onClick={start}>
            {t('start.go')}
          </button>
        </div>
        {driveReady && (
          <div className="stack" style={{ gap: 8, borderTop: '1px solid var(--border)', paddingTop: 14 }}>
            <div className="help">{t('start.otherDevice')}</div>
            <div>
              <button className="btn" disabled={loading} onPointerEnter={preloadGoogle} onFocus={preloadGoogle} onClick={loadFromDrive}>
                <Icon name="cloud" size={16} /> {loading ? t('start.loading') : t('start.fromDrive')}
              </button>
            </div>
          </div>
        )}
      </div>
      <Footer className="site-footer static" />
    </div>
  );
}
