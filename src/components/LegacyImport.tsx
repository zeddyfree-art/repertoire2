import { useEffect, useState } from 'react';
import { Dialog } from './Dialog';
import { Icon } from './Icon';
import { useGames } from '../lib/gamesStore';
import { useApp } from '../lib/store';
import {
  dismissLegacyPrompt, findLegacySnapshot, importLegacy, legacyPlan, legacyTotal,
  shouldShowLegacyPrompt, validLegacyData, type LegacySnapshot,
} from '../lib/legacyImport';
import { rich, t, useLang } from '../lib/i18n';

function LegacyImportDialog({ snapshot, onClose, origin }: {
  snapshot: LegacySnapshot;
  onClose: () => void;
  origin: 'browser' | 'backup';
}) {
  useLang();
  const data = useApp((s) => s.data);
  const games = useGames((s) => s.data.games);
  const [history, setHistory] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const plan = legacyPlan(data, games.map((g) => g.id), snapshot, history);
  const totals = legacyTotal(snapshot.data.repertoires);
  const missing = plan.newRepertoires > 0 || plan.newProfiles > 0 || plan.newMistakes > 0 || plan.newGames > 0;
  const close = () => { dismissLegacyPrompt(); onClose(); };
  const run = async () => {
    setBusy(true);
    setError(null);
    try {
      const done = await importLegacy(snapshot, history);
      useApp.getState().showToast(t('li.imported', { reps: done.newRepertoires, cards: done.newCards }));
      close();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <Dialog title={t('li.title')} onClose={close}>
      <div className="stack studio-legacy-import" style={{ gap: 14 }}>
        <p className="muted">{t(origin === 'browser' ? 'li.foundBrowser' : 'li.foundBackup')}</p>
        <div className="studio-legacy-counts" aria-label={t('li.overview')}>
          <div><strong>{totals.repertoires}</strong><span>{t('li.repertoires')}</span></div>
          <div><strong>{totals.cards}</strong><span>{t('li.srsMoves')}</span></div>
          <div><strong>{totals.reviewed}</strong><span>{t('li.reviewedBefore')}</span></div>
        </div>
        <div className="studio-legacy-list" aria-label={t('li.list')}>
          {snapshot.data.repertoires.map((rep) => {
            const cards = Object.values(rep.cards);
            const seen = cards.filter((card) => card.state !== 0).length;
            const exists = data.repertoires.some((existing) => existing.id === rep.id);
            return (
              <div className="studio-legacy-item" key={rep.id}>
                <span aria-hidden="true">{rep.side === 'white' ? '♔' : '♚'}</span>
                <span><b>{rep.name}</b><small>{t(rep.study ? 'hv.study' : 'db.scopePlay')}{rep.paused ? t('li.srsPaused') : ''}
                  {' · '}{t('li.reviewed', { seen, n: cards.length })}</small></span>
                <span className={exists ? 'badge' : 'badge mine'}>{t(exists ? 'li.already' : 'li.import')}</span>
              </div>
            );
          })}
        </div>
        {plan.existingRepertoires > 0 && (
          <p className="help">{rich('li.existing', { n: plan.existingRepertoires })}</p>
        )}
        {origin === 'browser' && snapshot.games && snapshot.games.games.length > 0 && (
          <label className="row studio-legacy-history" style={{ gap: 10 }}>
            <input type="checkbox" checked={history} onChange={(event) => setHistory(event.target.checked)}/>
            <span><b>{t('li.history')}</b>
              <small>{t('li.historyCount', { games: snapshot.games.games.length, cards: (snapshot.data.mistakes ?? []).length })}</small>
            </span>
          </label>
        )}
        <p className="help">{rich('li.safe')}</p>
        {error && <p className="notice error" role="alert">{error}</p>}
        <div className="row wrap" style={{ justifyContent: 'flex-end', gap: 9 }}>
          <button className="btn ghost" onClick={close} disabled={busy}>{t('li.notNow')}</button>
          <button className="btn primary" onClick={() => void run()} disabled={busy || !missing}>
            <Icon name="download" size={16}/>{t(busy ? 'li.importing' : missing ? 'li.importMissing' : 'li.upToDate')}
          </button>
        </div>
      </div>
    </Dialog>
  );
}

/** First-visit nudge; never interrupts the user again after "Not now". */
export function LegacyImportPrompt() {
  const [snapshot, setSnapshot] = useState<LegacySnapshot | null>(null);
  useEffect(() => {
    if (!shouldShowLegacyPrompt()) return;
    let alive = true;
    void findLegacySnapshot().then((found) => {
      if (!alive || !found) return;
      const current = useApp.getState().data;
      const gameIds = useGames.getState().data.games.map((g) => g.id);
      const plan = legacyPlan(current, gameIds, found);
      if (plan.newRepertoires > 0 || plan.newProfiles > 0) setSnapshot(found);
    }).catch(() => {});
    return () => { alive = false; };
  }, []);
  return snapshot && <LegacyImportDialog snapshot={snapshot} onClose={() => setSnapshot(null)} origin="browser"/>;
}

/** Settings always offers another, explicit check, even if the first prompt was declined. */
export function LegacyImportSettings() {
  const [snapshot, setSnapshot] = useState<LegacySnapshot | null>(null);
  useLang();
  const [message, setMessage] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);
  const check = async () => {
    setChecking(true);
    setMessage(null);
    try {
      const found = await findLegacySnapshot();
      if (found) setSnapshot(found);
      else setMessage(t('li.noData'));
    } catch {
      setMessage(t('li.readFail'));
    } finally {
      setChecking(false);
    }
  };
  const file = async (chosen: File | undefined) => {
    if (!chosen) return;
    try {
      const json: unknown = JSON.parse(await chosen.text());
      if (!validLegacyData(json)) throw new Error(t('li.notCompatible'));
      setMessage(null);
      setSnapshot({ data: json, games: null });
    } catch (e) {
      setMessage((e as Error).message);
    }
  };
  return (
    <>
      <section className="card studio-legacy-settings">
        <div className="section">
          <h2>{t('li.settingsTitle')}</h2>
        </div>
        <div className="section stack" style={{ gap: 12 }}>
          <p className="help">{t('li.settingsHelp')}</p>
          <div className="row wrap" style={{ gap: 10 }}>
            <button className="btn" onClick={() => void check()} disabled={checking}>
              <Icon name="refresh" size={16}/>{t(checking ? 'li.checking' : 'li.find')}
            </button>
            <label className="btn">
              <Icon name="upload" size={16}/> {t('li.chooseBackup')}
              <input type="file" hidden accept=".json,application/json" onChange={(e) => { void file(e.target.files?.[0]); e.target.value = ''; }} />
            </label>
          </div>
          {message && <p className="help" role="status">{message}</p>}
          <p className="small muted">{t('li.backupNote')}</p>
        </div>
      </section>
      {snapshot && <LegacyImportDialog snapshot={snapshot} onClose={() => setSnapshot(null)} origin={snapshot.games ? 'browser' : 'backup'}/>}
    </>
  );
}
