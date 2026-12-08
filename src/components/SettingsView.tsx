import { useEffect, useState } from 'react';
import { setAppearance, useAppearance } from '../lib/appearance';
import { downloadText } from '../lib/download';
import { googleClientId, preloadGoogle, setClientIdOverride, type DriveFile } from '../lib/drive';
import { getLichessUser, getToken, logout, RATING_BUCKETS, ratingLabel, setToken, SPEED_LABELS, SPEEDS, startLogin, verifyToken } from '../lib/lichess';
import { isMaiaDownloaded, removeMaia } from '../lib/maia';
import { stats } from '../lib/repertoire';
import { playSound, setSoundSet, SOUND_SET_NAMES, SOUND_SETS, soundSet, type SoundSet } from '../lib/sound';
import { useOpeningNames } from '../lib/openings';
import { installApp, useInstall } from '../lib/install';
import { keepStorage, useStorageState } from '../lib/persist';
import { BOARD_THEMES, boardBackground, setBoardTheme, useBoardTheme, type BoardThemeName } from '../lib/boardTheme';
import { connectDrive, disconnectDrive, driveBackups, loadDriveBackup, reconnectDrive, syncNow, useSync } from '../lib/sync';
import { useGames } from '../lib/gamesStore';
import { exportBackup, lichessRatingOf, parseBackup, PROFILE_COLORS, profileRating, useApp, type AppData, type Profile } from '../lib/store';
import { refreshLichessRating, useLichessRatingState } from '../lib/lichessRating';
import { formatDate } from '../lib/games';
import { ChoiceDialog, type Choice } from './Dialog';
import { Icon } from './Icon';
import { LegacyImportSettings } from './LegacyImport';
import { feedbackHref } from '../lib/changelog';
import { lang, LANGS, rich, setLang, t, useLang, withSubjectAndBody, type Lang, type MessageKey } from '../lib/i18n';

export function timeAgo(at: number | null): string {
  if (!at) return t('st.never');
  const s = (Date.now() - at) / 1000;
  if (s < 60) return t('ago.now');
  if (s < 3600) return t('ago.min', { n: Math.round(s / 60) });
  if (s < 86400) return t('ago.h', { n: Math.round(s / 3600) });
  return new Date(at).toLocaleDateString(lang());
}

type DialogState = { title: string; body: React.ReactNode; choices: Choice[] } | null;

export function SettingsView() {
  const appearance = useAppearance();
  const language = useLang();
  const data = useApp((s) => s.data);
  const { addProfile, updateProfile, deleteProfile, replaceData, markBackup, showToast } =
    useApp.getState();
  const [dialog, setDialog] = useState<DialogState>(null);
  const [tokenInput, setTokenInput] = useState('');
  const [tokenMsg, setTokenMsg] = useState<string | null>(null);
  const [user, setUser] = useState(getLichessUser());
  const [hasToken, setHasToken] = useState(!!getToken());

  const saveToken = async () => {
    setTokenMsg(t('st.checking'));
    try {
      const name = await verifyToken(tokenInput.trim());
      setToken(tokenInput.trim(), name);
      setUser(name);
      setHasToken(true);
      setTokenInput('');
      setTokenMsg(null);
      showToast(t('st.connectedAs', { name }));
    } catch (e) {
      setTokenMsg((e as Error).message);
    }
  };

  const confirmRestore = (incoming: AppData, source: string) => {
    const moves = incoming.repertoires.reduce((a, r) => a + stats(r).moves, 0);
    setDialog({
      title: t('st.restoreTitle'),
      body: (
        rich('st.restoreBody', { source, profiles: incoming.profiles.length, reps: incoming.repertoires.length, moves })
      ),
      choices: [{ label: t('st.replace'), kind: 'danger', run: () => (replaceData(incoming), showToast(t('st.restored'))) }],
    });
  };

  const importBackup = async (file: File | undefined) => {
    if (!file) return;
    try {
      confirmRestore(parseBackup(await file.text()), t('st.theFile'));
    } catch (e) {
      showToast((e as Error).message);
    }
  };

  return (
    <div className="stack studio-settings-layout" style={{ gap: 18 }}>
      <nav className="studio-settings-jumps" aria-label={t('set.sections')}>
        {([['players', 'set.players'], ['appearance', 'set.appearance'], ['language', 'set.language'], ['sync', 'set.sync'], ['lichess', 'set.lichess'], ['backup', 'set.backups'], ['import', 'set.import']] as const).map(([id, name]) => (
          <button type="button" key={id} onClick={() => document.getElementById(`studio-settings-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>{t(name)}</button>
        ))}
      </nav>
      <div className="card" id="studio-settings-players">
        <div className="section row">
          <h2>{t('set.players')}</h2>
          <span className="spacer" />
          <button
            className="btn"
            onClick={() =>
              addProfile({
                name: t('st.newPlayer'),
                color: PROFILE_COLORS[data.profiles.length % PROFILE_COLORS.length],
                ratings: [1400, 1600, 1800],
                speeds: ['blitz', 'rapid', 'classical'],
                rating: 1500,
              })
            }
          >
            <Icon name="plus" size={16} /> {t('st.player')}
          </button>
        </div>
        {data.profiles.map((p) => (
          <ProfileEditor
            key={p.id}
            profile={p}
            repCount={data.repertoires.filter((r) => r.profileId === p.id).length}
            canDelete={data.profiles.length > 1}
            onChange={(patch) => updateProfile(p.id, patch)}
            onDelete={() =>
              setDialog({
                title: t('st.deletePlayer', { name: p.name }),
                body: t('st.deletePlayerBody'),
                choices: [{ label: t('st.delete'), kind: 'danger', run: () => deleteProfile(p.id) }],
              })
            }
          />
        ))}
      </div>

      <div className="card" id="studio-settings-appearance"><div className="section"><h2>{t('set.appearance')}</h2></div><div className="section stack"><label className="field"><span>{t('set.colourMode')}</span><select className="input" value={appearance} onChange={(e) => setAppearance(e.target.value as "auto" | "light" | "dark")}><option value="auto">{t('set.modeAuto')}</option><option value="light">{t('set.modeLight')}</option><option value="dark">{t('set.modeDark')}</option></select></label><p className="help">{t('set.appearanceHelp')}</p></div></div>
      <div className="card" id="studio-settings-language">
        <div className="section">
          <h2>{t('set.language')}</h2>
        </div>
        <div className="section stack" style={{ gap: 10 }}>
          <label className="field">
            <span>{t('set.languageLabel')}</span>
            <select className="input" value={language} onChange={(e) => setLang(e.target.value as Lang)}>
              {LANGS.map((l) => (
                <option key={l.id} value={l.id} lang={l.id}>
                  {l.name}
                </option>
              ))}
            </select>
          </label>
          <p className="help">{t('set.languageHelp')}</p>
          <div className="row wrap" style={{ gap: 10, alignItems: 'center' }}>
            <a className="btn" href={withSubjectAndBody(feedbackHref(), t('set.requestSubject'), t('set.requestBody'))}>
              <Icon name="plus" size={14} /> {t('set.requestLanguage')}
            </a>
            <span className="help">{t('set.requestHelp')}</span>
          </div>
        </div>
      </div>
      <div id="studio-settings-sync"><SyncCard onRestore={confirmRestore} /></div>

      <div className="card" id="studio-settings-lichess">
        <div className="section">
          <h2>Lichess</h2>
        </div>
        <div className="section stack" style={{ gap: 10 }}>
          <div className="help">
            {t('st.lichessHelp')}
          </div>
          {hasToken ? (
            <div className="row">
              <span className="badge mine">
                <Icon name="check" size={12} /> {user ? t('st.connectedUser', { user }) : t('st.connected')}
              </span>
              <span className="spacer" />
              <button
                className="btn"
                onClick={async () => {
                  await logout();
                  setHasToken(false);
                  setUser(null);
                }}
              >
                {t('st.disconnect')}
              </button>
            </div>
          ) : (
            <>
              <div className="row">
                <button className="btn primary" onClick={() => startLogin()}>
                  {t('st.login')}
                </button>
              </div>
              <div className="field">
                <label>{t('st.token')}</label>
                <div className="row">
                  <input
                    className="input"
                    style={{ flex: 1 }}
                    type="password"
                    placeholder="lip_…"
                    value={tokenInput}
                    onChange={(e) => setTokenInput(e.target.value)}
                  />
                  <button className="btn" disabled={!tokenInput.trim()} onClick={saveToken}>
                    {t('st.save')}
                  </button>
                </div>
                <div className="help">
                  {rich('st.createAt', {
                    link: (
                      <a href="https://lichess.org/account/oauth/token/create?description=Repertoire%20trainer" target="_blank" rel="noreferrer">
                        lichess.org/account/oauth/token
                      </a>
                    ),
                  })}
                </div>
                {tokenMsg && <div className="small muted">{tokenMsg}</div>}
              </div>
            </>
          )}
        </div>
      </div>


      <div className="card" id="studio-settings-backup">
        <div className="section">
          <h2>{t('st.backupFile')}</h2>
        </div>
        <div className="section stack" style={{ gap: 10 }}>
          <div className="help">
            {t('st.backupHelp')}
          </div>
          <div className="row wrap">
            <button
              className="btn"
              onClick={() => {
                downloadText(`repertoire-backup-${new Date().toISOString().slice(0, 10)}.json`, exportBackup(data), 'application/json');
                markBackup();
              }}
            >
              <Icon name="download" size={16} /> {t('st.download')}
            </button>
            <label className="btn">
              <Icon name="upload" size={16} /> {t('st.restore')}
              <input type="file" accept=".json,application/json" hidden onChange={(e) => importBackup(e.target.files?.[0])} />
            </label>
            <span className="small muted">{t('st.lastDownloaded', { ago: timeAgo(data.lastBackupAt) })}</span>
          </div>
        </div>
      </div>

      <div id="studio-settings-import"><LegacyImportSettings /></div>

      <InstallCard />
      <MaiaCard />
      <SoundCard />

      <div className="card">
        <div className="section">
          <h2>{t('st.about')}</h2>
        </div>
        <div className="section stack" style={{ gap: 8 }}>
          <div className="help">
            {t('st.aboutText')}
          </div>
          <div className="row wrap small">
            <a href="#about">{t('st.aboutApp')}</a>
            <a href="privacy.html">{t('footer.privacy')}</a>
            <a href="terms.html">{t('footer.terms')}</a>
            <a href="https://github.com/zeddyfree-art/repertoire2" target="_blank" rel="noreferrer">
              {t('st.source')}
            </a>
            <a href="https://github.com/zeddyfree-art/repertoire2/issues" target="_blank" rel="noreferrer">
              {t('footer.problem')}
            </a>
          </div>
        </div>
      </div>

      {dialog && <ChoiceDialog {...dialog} onClose={() => setDialog(null)} />}
    </div>
  );
}

/** What this device holds, to compare devices at a glance (they should show the same after a sync). */
function DeviceSummary() {
  useLang();
  const data = useApp((s) => s.data);
  const games = useGames((s) => s.data.games.length);
  const reps = data.repertoires.length;
  const cards = (data.mistakes ?? []).length;
  return (
    <div className="small muted">
      {t('st.device', { reps, cards, games, version: `${__APP_COMMIT__ === 'local' ? t('st.local') : __APP_COMMIT__} (${__BUILD_DATE__})` })}
    </div>
  );
}

function SyncCard({ onRestore }: { onRestore: (d: AppData, source: string) => void }) {
  useLang();
  const sync = useSync();
  const { showToast } = useApp.getState();
  const [backups, setBackups] = useState<DriveFile[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [clientInput, setClientInput] = useState('');
  const configured = !!googleClientId();
  const connected = sync.status !== 'off' && sync.status !== 'unconfigured';

  const run = async (fn: () => Promise<void>) => {
    setBusy(true);
    try {
      await fn();
    } catch (e) {
      showToast((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="card">
      <div className="section row">
        <Icon name="cloud" />
        <h2>{t('st.syncTitle')}</h2>
      </div>
      <div className="section stack" style={{ gap: 10 }}>
        <div className="help">
          {rich('st.syncHelp')}
        </div>
        {!configured ? (
          <div className="notice small stack" style={{ gap: 8 }}>
            <div>
              {rich('st.notSetUp', {
                link: (
                  <a href="https://github.com/zeddyfree-art/repertoire2/blob/HEAD/docs/google-drive-setup.md" target="_blank" rel="noreferrer">
                    {t('st.guide')}
                  </a>
                ),
              })}
            </div>
            <div className="row">
              <input
                className="input"
                style={{ flex: 1 }}
                placeholder={t('st.clientId')}
                value={clientInput}
                onChange={(e) => setClientInput(e.target.value)}
              />
              <button
                className="btn"
                disabled={!clientInput.trim().endsWith('.apps.googleusercontent.com')}
                onClick={() => {
                  setClientIdOverride(clientInput);
                  location.reload();
                }}
              >
                {t('st.use')}
              </button>
            </div>
          </div>
        ) : !connected ? (
          <div className="row">
            <button className="btn primary" disabled={busy} onPointerEnter={preloadGoogle} onFocus={preloadGoogle} onClick={() => run(connectDrive)}>
              <Icon name="cloud" size={16} /> {t('st.connectDrive')}
            </button>
          </div>
        ) : (
          <>
            <div className="row wrap">
              <SyncBadge />
              {sync.account && <span className="small muted">{sync.account}</span>}
              <span className="small muted">{t('st.lastSync', { ago: timeAgo(sync.lastSyncAt) })}</span>
              <span className="spacer" />
              {sync.status === 'needs-auth' ? (
                <button className="btn primary" disabled={busy} onClick={() => run(reconnectDrive)}>
                  {t('st.reconnect')}
                </button>
              ) : (
                <button className="btn" disabled={busy || sync.status === 'syncing'} onClick={() => run(syncNow)}>
                  <Icon name="refresh" size={16} /> {t('banner.syncNow')}
                </button>
              )}
              <button className="btn ghost" disabled={busy} onClick={() => run(disconnectDrive)}>
                {t('st.disconnect')}
              </button>
            </div>
            {sync.error && <div className="notice error small">{sync.error}</div>}
            <DeviceSummary />
            <div className="row">
              <button
                className="btn sm"
                disabled={busy || sync.status === 'needs-auth'}
                onClick={() => run(async () => setBackups(await driveBackups()))}
              >
                {t('st.showBackups')}
              </button>
            </div>
            {backups && (
              <div className="result-list">
                {backups.length === 0 && <div className="empty">{t('st.noBackups')}</div>}
                {backups.map((b) => (
                  <div key={b.id} className="result-item" style={{ cursor: 'default' }}>
                    <span className="result-line">{b.name}</span>
                    <span className="small faint">{b.size ? `${Math.round(Number(b.size) / 1024)} KB` : ''}</span>
                    <button
                      className="btn sm"
                      disabled={busy}
                      onClick={() => run(async () => onRestore(await loadDriveBackup(b.id), t('st.theBackup', { name: b.name })))}
                    >
                      {t('st.restoreBtn')}
                    </button>
                  </div>
                ))}
              </div>
            )}
            <div className="help">
              {rich('st.sessions')}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function SyncBadge() {
  useLang();
  const status = useSync((s) => s.status);
  const map: Record<string, [string, MessageKey]> = {
    synced: ['mine', 'st.badgeSynced'],
    syncing: ['accent', 'st.badgeSyncing'],
    pending: ['due', 'st.badgePending'],
    'needs-auth': ['due', 'st.badgeAuth'],
    error: ['gap', 'st.badgeError'],
    off: ['', 'st.badgeOff'],
    unconfigured: ['', 'st.badgeUnconf'],
  };
  const [cls, label] = map[status] ?? ['', null];
  return <span className={`badge ${cls}`}>{label ? t(label) : status}</span>;
}

/** Install the app: its own icon and window, and it starts without a network. */
function InstallCard() {
  useLang();
  const state = useInstall();
  const showToast = useApp((s) => s.showToast);
  return (
    <div className="card">
      <div className="section">
        <h2>{t('st.appTitle')}</h2>
      </div>
      <div className="section stack" style={{ gap: 10 }}>
        {state === 'installed' ? (
          <div className="row" style={{ gap: 6 }}>
            <Icon name="check" size={16} /> {t('st.installed')}
          </div>
        ) : state === 'available' ? (
          <div className="row wrap" style={{ gap: 10 }}>
            <button className="btn primary" onClick={() => installApp().then((ok) => ok && showToast(t('st.installedToast')))}>
              <Icon name="download" size={16} /> {t('st.install')}
            </button>
            <span className="small muted">{t('st.installHelp')}</span>
          </div>
        ) : state === 'ios' ? (
          <div>
            {rich('st.ios')}
          </div>
        ) : (
          <div>
            {rich('st.otherInstall')}
          </div>
        )}
        <StorageLine />
        <div className="help">
          {t('st.installNote')}
        </div>
      </div>
    </div>
  );
}

/** Whether the browser keeps this device's data for good, or may clear it when space runs low. */
function StorageLine() {
  useLang();
  const [st, refresh] = useStorageState();
  const showToast = useApp((s) => s.showToast);
  if (st.persisted === null) return null;
  const mb = st.usage !== undefined ? ` (${Math.max(0.1, Math.round(st.usage / 1e5) / 10).toLocaleString()} MB)` : '';
  if (st.persisted)
    return (
      <div className="row small" style={{ gap: 6 }}>
        <Icon name="check" size={14} /> {t('st.storageKept', { mb })}
      </div>
    );
  const ask = () =>
    keepStorage(false).then((ok) => {
      refresh();
      showToast(t(ok ? 'st.storageNowKept' : 'st.storageRefused'));
    });
  return (
    <div className="row wrap small" style={{ gap: 8 }}>
      <span style={{ flex: 1, minWidth: 220 }}>
        {t('st.storageNot', { mb })} {t(st.asks ? 'st.storageAsks' : 'st.storageOften')} {t('st.storageDrive')}
      </span>
      <button className="btn sm" onClick={ask}>
        {t('st.keep')}
      </button>
    </div>
  );
}

/** The board's colours, for every board in the app; kept on this device. */
function BoardThemePicker() {
  useLang();
  const current = useBoardTheme();
  return (
    <div className="stack" style={{ gap: 6 }}>
      <span className="small muted">{t('st.board')}</span>
      <div className="board-swatches" role="radiogroup" aria-label={t('st.boardColours')}>
        {(Object.keys(BOARD_THEMES) as BoardThemeName[]).map((name) => {
          const theme = BOARD_THEMES[name];
          const label = t(`board.${name}` as MessageKey);
          return (
            <button
              key={name}
              role="radio"
              aria-checked={current === name}
              className={`board-swatch ${current === name ? 'on' : ''}`}
              onClick={() => setBoardTheme(name)}
              title={label}
            >
              <span className="board-swatch-squares" style={{ backgroundImage: boardBackground(theme) }} />
              <span className="small">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Sound for moves and games: the free SFX set from Lichess, or none. Per device. */
function SoundCard() {
  useLang();
  const [set, setSet] = useState<SoundSet>(soundSet);
  const names = useOpeningNames((s) => s.on);
  const setNames = useOpeningNames((s) => s.set);
  const choose = (s: SoundSet) => {
    setSet(s);
    setSoundSet(s);
    if (s !== 'off') {
      playSound('Move', s);
      setTimeout(() => playSound('Capture', s), 450);
    }
  };
  return (
    <div className="card">
      <div className="section">
        <h2>{t('st.soundTitle')}</h2>
      </div>
      <div className="section stack" style={{ gap: 10 }}>
        <div className="row wrap" style={{ gap: 6 }}>
          {[...SOUND_SETS, 'off' as const].map((s) => (
            <span key={s} className={`chip ${set === s ? 'on' : ''}`} onClick={() => choose(s)}>
              {SOUND_SET_NAMES[s]}
            </span>
          ))}
          {set !== 'off' && (
            <button className="btn sm ghost" onClick={() => choose(set)} title={t('st.listenTitle')}>
              <Icon name="play" size={14} /> {t('st.listen')}
            </button>
          )}
        </div>
        <div className="help">
          {t('st.soundHelp')}
        </div>
        <BoardThemePicker />
        <label className="row" style={{ gap: 6, cursor: 'pointer' }}>
          <input type="checkbox" checked={names} onChange={(e) => setNames(e.target.checked)} />
          {t('st.openingNames')}
        </label>
      </div>
    </div>
  );
}

function MaiaCard() {
  useLang();
  const [cached, setCached] = useState<boolean | null>(null);
  useEffect(() => {
    isMaiaDownloaded().then(setCached);
  }, []);
  return (
    <div className="card">
      <div className="section">
        <h2>{t('st.maiaTitle')}</h2>
      </div>
      <div className="section stack" style={{ gap: 10 }}>
        <div className="help">
          {t('st.maiaHelp')}
        </div>
        <div className="row">
          <span className={`badge ${cached ? 'mine' : ''}`}>{t(cached ? 'st.downloaded' : 'st.notDownloaded')}</span>
          <span className="spacer" />
          {cached && (
            <button className="btn sm ghost" onClick={() => removeMaia().then(() => setCached(false))}>
              {t('st.removeMaia')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/** The player's own rating, for the analysis and the opponent's starting level: from Lichess (rapid) when there is a
 *  username, or typed in. */
function OwnRating({ profile, onChange }: { profile: Profile; onChange: (patch: Partial<Profile>) => void }) {
  useLang();
  const state = useLichessRatingState((s) => s[profile.id]);
  const fromLichess = !!profile.lichess && !profile.ratingManual;
  const lr = lichessRatingOf(profile);
  const speed = lr ? (SPEED_LABELS as Record<string, string>)[lr.speed]?.toLowerCase() ?? lr.speed : '';
  return (
    <div className="field">
      <label className="small">{t('st.ownRating')}</label>
      {profile.lichess && (
        <label className="row small" style={{ cursor: 'pointer', fontWeight: 400 }}>
          <input
            type="checkbox"
            checked={fromLichess}
            onChange={(e) => {
              onChange({ ratingManual: e.target.checked ? undefined : true });
              if (e.target.checked) void refreshLichessRating(profile.id, true);
            }}
          />
          {t('st.fromLichess', { name: profile.lichess })}
        </label>
      )}
      {fromLichess ? (
        <div className="row wrap small" style={{ gap: 8 }}>
          {lr ? (
            <>
              <b className="num" style={{ fontSize: 16 }}>
                {lr.rating}
                {lr.provisional ? '?' : ''}
              </b>
              <span className="muted">
                {t('st.lichessRating', { speed, noRapid: lr.speed !== 'rapid' ? t('st.noRapid') : '', n: lr.games, date: formatDate(lr.at) })}
              </span>
            </>
          ) : (
            <span className="muted">
              {state === 'loading'
                ? t('st.fetching')
                : state === 'none'
                  ? t('st.noRated', { name: profile.lichess ?? '', rating: profileRating(profile) })
                  : state === 'error'
                    ? t('st.unreachable', { rating: profileRating(profile) })
                    : t('st.using', { rating: profileRating(profile) })}
            </span>
          )}
          <button className="btn sm ghost" disabled={state === 'loading'} onClick={() => void refreshLichessRating(profile.id, true)}>
            <Icon name="refresh" size={13} /> {t('st.refresh')}
          </button>
        </div>
      ) : (
        <input
          className="input"
          type="number"
          min={400}
          max={3000}
          step={50}
          style={{ width: 120 }}
          defaultValue={profileRating(profile)}
          onBlur={(e) => {
            const v = Number(e.target.value);
            if (v >= 400 && v <= 3000) onChange({ rating: v });
          }}
        />
      )}
    </div>
  );
}

function ProfileEditor({
  profile,
  repCount,
  canDelete,
  onChange,
  onDelete,
}: {
  profile: Profile;
  repCount: number;
  canDelete: boolean;
  onChange: (patch: Partial<Profile>) => void;
  onDelete: () => void;
}) {
  useLang();
  const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  return (
    <div className="section stack" style={{ gap: 10 }}>
      <div className="row wrap">
        <div className="avatar" style={{ background: profile.color, width: 28, height: 28, fontSize: 13 }}>
          {profile.name.slice(0, 1).toUpperCase()}
        </div>
        <input className="input" defaultValue={profile.name} onBlur={(e) => e.target.value.trim() && onChange({ name: e.target.value.trim() })} />
        <div className="row" style={{ gap: 4 }}>
          {PROFILE_COLORS.map((c) => (
            <span
              key={c}
              onClick={() => onChange({ color: c })}
              style={{
                width: 18,
                height: 18,
                borderRadius: '50%',
                background: c,
                cursor: 'pointer',
                outline: c === profile.color ? '2px solid var(--text)' : 'none',
                outlineOffset: 2,
              }}
            />
          ))}
        </div>
        <span className="spacer" />
        <span className="small muted">{t('st.repCount', { n: repCount })}</span>
        {canDelete && (
          <button className="btn sm icon ghost danger" onClick={onDelete} title={t('st.deletePlayerTitle')}>
            <Icon name="trash" size={15} />
          </button>
        )}
      </div>
      <OwnRating profile={profile} onChange={onChange} />
      <div className="row wrap" style={{ gap: 16, alignItems: 'flex-start' }}>
        <div className="field">
          <label className="small">{t('st.lichessUser')}</label>
          <input
            className="input"
            style={{ width: 200 }}
            defaultValue={profile.lichess ?? ''}
            placeholder={t('st.optional')}
            onBlur={(e) => e.target.value.trim() !== (profile.lichess ?? '') && onChange({ lichess: e.target.value.trim() || undefined })}
          />
        </div>
        <div className="field" style={{ flex: 1, minWidth: 220 }}>
          <label className="small">{t('st.aliases')}</label>
          <input
            className="input"
            defaultValue={(profile.aliases ?? []).join(', ')}
            placeholder={t('st.optional')}
            onBlur={(e) => {
              const aliases = e.target.value.split(',').map((x) => x.trim()).filter(Boolean);
              if (aliases.join(',') !== (profile.aliases ?? []).join(',')) onChange({ aliases: aliases.length ? aliases : undefined });
            }}
          />
        </div>
      </div>
      <div className="field">
        <label className="small">{t('st.ratingGroups')}</label>
        <div className="filter-row">
          {RATING_BUCKETS.map((r) => (
            <span key={r} className={`chip ${profile.ratings.includes(r) ? 'on' : ''}`} onClick={() => onChange({ ratings: toggle(profile.ratings, r).sort((a, b) => a - b) })}>
              {ratingLabel(r)}
            </span>
          ))}
        </div>
      </div>
      <div className="field">
        <label className="small">{t('st.timeControls')}</label>
        <div className="filter-row">
          {SPEEDS.map((s) => (
            <span key={s} className={`chip ${profile.speeds.includes(s) ? 'on' : ''}`} onClick={() => onChange({ speeds: toggle(profile.speeds, s) })}>
              {SPEED_LABELS[s]}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
