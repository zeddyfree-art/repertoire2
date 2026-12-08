import { useEffect, useState } from 'react';
import { reconnectMessage, useSync, type SaveResult } from '../lib/sync';
import { flushLocal, useApp, useSaveState } from '../lib/store';
import { flushGames } from '../lib/gamesStore';
import { useUpdate } from '../lib/version';
import { Icon } from './Icon';
import { t, useLang } from '../lib/i18n';

function ago(at: number | null): string {
  if (!at) return '';
  const s = (Date.now() - at) / 1000;
  if (s < 60) return t('ago.now');
  if (s < 3600) return t('ago.min', { n: Math.round(s / 60) });
  if (s < 86400) return t('ago.h', { n: Math.round(s / 3600) });
  const d = Math.round(s / 86400);
  return d === 1 ? t('ago.yesterday') : t('ago.days', { n: d });
}

/** Google gives a browser app one hour of access at a time, and asking again needs a tap. So when this device
 *  cannot sync (typically: a phone opened after a while), say so plainly: it may be showing old data. */
export function SyncBanner() {
  useLang();
  const status = useSync((s) => s.status);
  const lastSyncAt = useSync((s) => s.lastSyncAt);
  const showToast = useApp((s) => s.showToast);
  const [later, setLater] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (status === 'synced') setLater(false); // show again the next time it pauses
  }, [status]);
  if (later || status !== 'needs-auth') return null;

  const sync = async () => {
    setBusy(true);
    showToast(await reconnectMessage());
    setBusy(false);
  };
  return (
    <div className="sync-banner" role="status">
      <Icon name="cloud" size={18} />
      <div className="sync-banner-text">
        <b>{lastSyncAt ? t('banner.notSyncedSince', { ago: ago(lastSyncAt) }) : t('banner.notSynced')}</b>{' '}
        <span className="muted">{t('banner.notSyncedHelp')}</span>
      </div>
      <div className="row" style={{ gap: 6 }}>
        <button className="btn primary sm" disabled={busy} onClick={sync}>
          <Icon name="refresh" size={14} /> {busy ? t('sync.syncing') : t('banner.syncNow')}
        </button>
        <button className="btn ghost sm" onClick={() => setLater(true)}>
          {t('banner.later')}
        </button>
      </div>
    </div>
  );
}

/** A newer version of the app was published while this tab was open: reload to get it (what you did is saved first). */
export function UpdateBanner() {
  useLang();
  const available = useUpdate((s) => s.available);
  const [busy, setBusy] = useState(false);
  if (!available) return null;
  const reload = async () => {
    setBusy(true);
    await Promise.all([flushLocal(), flushGames()]).catch(() => {});
    location.reload();
  };
  return (
    <div className="sync-banner update-banner" role="status">
      <Icon name="refresh" size={18} />
      <div className="sync-banner-text">
        <b>{t('banner.update')}</b> <span className="muted">{t('banner.updateHelp')}</span>
      </div>
      <div className="row" style={{ gap: 6 }}>
        <button className="btn primary sm" disabled={busy} onClick={reload}>
          <Icon name="refresh" size={14} /> {t('banner.reload')}
        </button>
      </div>
    </div>
  );
}

/** Small status in the top bar: everything is saved on this device, and how Google Drive is doing. */
export function SaveIndicator() {
  useLang();
  const save = useSaveState();
  const sync = useSync();
  const setView = useApp((s) => s.setView);

  if (save.status === 'error') {
    return (
      <button className="save-indicator bad" title={save.error ?? t('ind.couldNotSave')} onClick={() => setView('settings')}>
        <Icon name="x" size={14} /> <span className="label">{t('ind.notSaved')}</span>
      </button>
    );
  }

  const drive =
    sync.status === 'off' || sync.status === 'unconfigured'
      ? ''
      : sync.status === 'synced'
        ? t('ind.synced', { ago: ago(sync.lastSyncAt) }).trimEnd()
        : sync.status === 'syncing'
          ? t('ind.syncing')
          : sync.status === 'pending'
            ? t('ind.pending')
            : sync.status === 'needs-auth'
              ? t('ind.needsAuth')
              : t('ind.error', { error: sync.error ?? t('ind.syncError') });

  return (
    <span className={`save-indicator ${save.status}`} title={t('ind.title', { drive })} role="status">
      <Icon name="check" size={14} /> <span className="label">{t(save.status === 'saving' ? 'ind.saving' : 'ind.saved')}</span>
    </span>
  );
}

/** Toast text after a save. */
export function saveMessage(r: SaveResult): string {
  if (!r.local) return t('save.noLocal');
  switch (r.drive) {
    case 'synced':
      return t('save.synced');
    case 'needs-auth':
      return t('save.needsAuth');
    case 'error':
      return t('save.error', { error: r.error ? `: ${r.error}` : '' });
    default:
      return t('save.saved');
  }
}

/** Shown when a training session ends. The Google Drive part follows the live sync state, so it turns
 *  green as soon as a reconnect has uploaded the progress. */
export function SavedNote({ state }: { state: SaveResult | 'saving' | null }) {
  useLang();
  const showToast = useApp((s) => s.showToast);
  const live = useSync((s) => s.status);
  const error = useSync((s) => s.error);
  const [busy, setBusy] = useState(false);
  if (!state || state === 'saving') return <div className="small faint">{t('save.saving')}</div>;
  const drive = state.drive === 'off' || state.drive === 'unconfigured' ? 'off' : live;
  const reconnect = async () => {
    setBusy(true);
    showToast(await reconnectMessage());
    setBusy(false);
  };
  return (
    <div className="save-note small">
      <span className={state.local ? 'ok' : 'bad'}>
        {t(state.local ? 'save.local' : 'save.localFail')}
      </span>
      {drive === 'synced' && <span className="ok">{t('save.driveSynced')}</span>}
      {(drive === 'syncing' || drive === 'pending') && <span className="muted">{t('save.driveSyncing')}</span>}
      {drive === 'error' && <span className="bad">{t('save.driveFail', { error: error ? `: ${error}` : '' })}</span>}
      {drive === 'needs-auth' && (
        <>
          <span className="warn">{t('save.notYet')}</span>
          <button className="btn sm" disabled={busy} onClick={reconnect}>
            {busy ? t('sync.syncing') : t('save.syncNow')}
          </button>
        </>
      )}
    </div>
  );
}
