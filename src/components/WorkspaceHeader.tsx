import { useMemo } from 'react';
import { Icon, type IconName } from './Icon';
import { stats, type Repertoire } from '../lib/repertoire';
import { counts } from '../lib/srs';
import { orderedReps, useApp } from '../lib/store';
import { useTodayPlan } from '../lib/today';
import { t, useLang } from '../lib/i18n';

export type StudioView = 'build' | 'train' | 'tree' | 'play' | 'skills' | 'games' | 'audit' | 'settings';

const ICONS: Record<StudioView, IconName> = {
  build: 'board',
  train: 'train',
  tree: 'tree',
  play: 'play',
  skills: 'target',
  games: 'games',
  audit: 'audit',
  settings: 'settings',
};

export function WorkspaceHeader({ view, rep }: { view: StudioView; rep: Repertoire | null }) {
  const setView = useApp((state) => state.setView);
  const setActiveRep = useApp((state) => state.setActiveRep);
  const data = useApp((state) => state.data);
  const deck = useApp((state) => state.trainDeck);
  const reps = useMemo(() => orderedReps(data, data.activeProfileId), [data]);
  const today = useTodayPlan();
  const info = useMemo(() => rep ? { lines: stats(rep).lineEnds, cards: counts(rep).total } : null, [rep]);
  useLang();
  const active = { eyebrow: t(`ws.${view}.eyebrow`), title: t(`ws.${view}.title`), lead: t(`ws.${view}.lead`), icon: ICONS[view] };
  const aboutRep = view === 'build' || view === 'tree' || view === 'audit';
  const showSelector = aboutRep || (view === 'train' && deck === 'repertoire');
  const total = view === 'train' ? t('ws.today', { n: today.total }) : aboutRep ? t('ws.lines', { n: info?.lines ?? 0 }) : null;

  return (
    <header className="studio-workspace-header">
      <div className="studio-workspace-heading">
        <div className="studio-workspace-eyebrow">{active.eyebrow}</div>
        <h1>{active.title}</h1>
        <p>{active.lead}</p>
      </div>
      <div className="studio-workspace-meta">
        {showSelector && (
          <label className="studio-workspace-selector">
            <span className="sr-only">{t('ws.workingRep')}</span>
            <select className="input" aria-label={t('ws.workingRep')} value={rep?.id ?? ''}
              onChange={(event) => setActiveRep(event.target.value)}>
              {reps.map((r) => (
                <option key={r.id} value={r.id}>{r.side === 'white' ? '♔' : '♚'} {r.name}</option>
              ))}
            </select>
          </label>
        )}
        {total && (
          <span className="studio-workspace-count">
            <Icon name={active.icon} size={15} /> {total}
          </span>
        )}
        <button className="studio-back-home" type="button" onClick={() => setView('home')}>
          <Icon name="home" size={16} /> {t('nav.home')}
        </button>
      </div>
    </header>
  );
}
