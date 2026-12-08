import { useMemo, useRef, useState } from 'react';
import type { Side } from '../lib/chess';
import { downloadText, safeName } from '../lib/download';
import { exportPgn, importPgn } from '../lib/pgn';
import { newRepertoire, setPaused, setStudy, stats, toMoves, type Repertoire } from '../lib/repertoire';
import { counts, State } from '../lib/srs';
import { activeProfile, orderedReps, useApp } from '../lib/store';
import { useSync } from '../lib/sync';
import { Dialog } from './Dialog';
import { Icon } from './Icon';
import { ImportPgnDialog } from './ImportPgnDialog';
import { useTodayPlan } from '../lib/today';
import { StudioDashboard } from './StudioDashboard';
import { Menu } from './Menu';
import { rich, t, useLang } from '../lib/i18n';

/** What a repertoire is used for (game checks), and whether SRS is running, are separate decisions. */
function RepUseControls({ rep }: { rep: Repertoire }) {
  useLang();
  const updateRep = useApp((state) => state.updateRep);
  const changePurpose = (study: boolean) => {
    if (!!rep.study === study) return;
    updateRep(rep.id, (r) => setStudy(r, study), t(study ? 'hv.markedStudy' : 'hv.markedPlay'));
  };
  return (
    <div className="studio-rep-use" onClick={(event) => event.stopPropagation()}>
      <div className="studio-purpose-group" role="group" aria-label={t('hv.purposeOf', { name: rep.name })}>
        <button type="button" className={!rep.study ? 'on' : ''} aria-pressed={!rep.study}
          title={t('hv.inPlayTitle')}
          onClick={() => changePurpose(false)}>{t('hv.inPlay')}</button>
        <button type="button" className={rep.study ? 'on' : ''} aria-pressed={!!rep.study}
          title={t('hv.studyTitle')}
          onClick={() => changePurpose(true)}>{t('hv.study')}</button>
      </div>
      <label className="studio-srs-switch" title={t('hv.srsTitle')}>
        <input type="checkbox" checked={!rep.paused} onChange={() => togglePause(rep)}
          aria-label={t('hv.srsFor', { name: rep.name })} />
        <span>{t(rep.paused ? 'hv.srsPaused' : 'hv.srsOn')}</span>
      </label>
    </div>
  );
}

/** Drag-to-reorder for the repertoire cards: with a mouse or a finger on the grip, or with the arrow keys. The new
 *  order is saved when you let go. */
function useReorder(ids: string[], save: (ids: string[]) => void) {
  const [order, setOrder] = useState<string[] | null>(null);
  const [dragging, setDragging] = useState<string | null>(null);
  const els = useRef(new Map<string, HTMLElement>());
  const current = useRef<string[] | null>(null);

  const move = (list: string[], id: string, to: number) => {
    const from = list.indexOf(id);
    if (from < 0 || to < 0 || to >= list.length || from === to) return list;
    const next = [...list];
    next.splice(from, 1);
    next.splice(to, 0, id);
    return next;
  };
  const finish = () => {
    const final = current.current;
    current.current = null;
    setDragging(null);
    setOrder(null);
    if (final && final.join() !== ids.join()) save(final);
  };

  return {
    order,
    dragging,
    register: (id: string, el: HTMLElement | null) => {
      if (el) els.current.set(id, el);
      else els.current.delete(id);
    },
    handle: (id: string) => ({
      onClick: (e: React.MouseEvent) => e.stopPropagation(),
      onPointerDown: (e: React.PointerEvent<HTMLElement>) => {
        if (e.button !== 0) return;
        e.preventDefault();
        e.stopPropagation();
        e.currentTarget.setPointerCapture(e.pointerId);
        current.current = ids;
        setOrder(ids);
        setDragging(id);
      },
      onPointerMove: (e: React.PointerEvent) => {
        const list = current.current;
        if (!list || dragging !== id) return;
        // Over another card: take its place.
        for (const [other, el] of els.current) {
          if (other === id) continue;
          const r = el.getBoundingClientRect();
          if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
            const next = move(list, id, list.indexOf(other));
            if (next !== list) {
              current.current = next;
              setOrder(next);
            }
            break;
          }
        }
        // Near the top or bottom of the screen: scroll along.
        if (e.clientY < 60) scrollBy(0, -14);
        else if (e.clientY > innerHeight - 60) scrollBy(0, 14);
      },
      onPointerUp: finish,
      onPointerCancel: finish,
      onKeyDown: (e: React.KeyboardEvent) => {
        const step = e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : 0;
        if (!step) return;
        e.preventDefault();
        e.stopPropagation();
        const next = move(ids, id, ids.indexOf(id) + step);
        if (next !== ids) save(next);
      },
    }),
  };
}

export function HomeView() {
  useLang();
  const data = useApp((s) => s.data);
  const profile = useApp(activeProfile);
  const { setActiveRep, setView } = useApp.getState();
  const [creating, setCreating] = useState(false);
  const [deleting, setDeleting] = useState<Repertoire | null>(null);
  const [renaming, setRenaming] = useState<Repertoire | null>(null);
  const [importingId, setImportingId] = useState<string | null>(null);
  const ordered = useMemo(() => orderedReps(data, data.activeProfileId), [data]);
  const reorder = useReorder(ordered.map((r) => r.id), (ids) => profile && useApp.getState().updateProfile(profile.id, { repOrder: ids }));
  const reps = reorder.order ? (reorder.order.map((id) => ordered.find((r) => r.id === id)).filter(Boolean) as Repertoire[]) : ordered;

  const summaries = useMemo(() => reps.map((r) => ({ rep: r, stats: stats(r), srs: counts(r) })), [reps]);
  const plan = useTodayPlan();

  if (!profile) return null;

  const open = (id: string, view: 'build' | 'train' | 'tree') => {
    setActiveRep(id);
    if (view === 'train') useApp.getState().setTrainDeck('repertoire');
    setView(view);
  };

  return (
    <div className="stack studio-home" style={{ gap: 26 }}>
      <StudioDashboard
        repertoires={reps}
        activeId={data.activeRepId}
        plan={plan}
        onPick={setActiveRep}
        onOpen={open}
        onNavigate={setView}
        onTrainToday={() => {
          useApp.getState().setTrainDeck('today');
          if (plan.total > 0) useApp.getState().trainToday();
          else useApp.getState().setView('train');
        }}
        onPractiseFrequent={() => useApp.getState().trainToday('frequent')}
        onLearnNew={() => {
          useApp.getState().setTrainDeck('today');
          useApp.getState().setView('train');
        }}
        onNewRepertoire={() => setCreating(true)}
      />
      <div className="studio-section-heading" id="repertoire-library">
        <div>
          <h2>{t('hv.yourReps')}</h2>
          <span>{t('hv.yourRepsLead')}</span>
        </div>
        <button className="btn" onClick={() => setCreating(true)}>
          <Icon name="plus" size={16}/> {t('hv.newRep')}
        </button>
      </div>
      <div className="home-grid studio-repertoire-grid">
        {summaries.map(({ rep, stats: st, srs }) => (
          <div
            key={rep.id}
            ref={(el) => reorder.register(rep.id, el)}
            className={`card rep-card ${rep.id === data.activeRepId ? 'active' : ''} ${rep.study ? 'study' : ''} ${reorder.dragging === rep.id ? 'dragging' : ''}`}
            onClick={() => open(rep.id, 'build')}
          >
            {reps.length > 1 && (
              <button
                className="drag-handle"
                title={t('hv.dragTitle')}
                aria-label={t('hv.move', { name: rep.name })}
                {...reorder.handle(rep.id)}
              >
                <Icon name="grip" size={18} />
              </button>
            )}
            <div className="row">
              <div className={`side-icon ${rep.side}`}>{rep.side === 'white' ? '♔' : '♚'}</div>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontWeight: 650, fontSize: 15, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={rep.name}>
                  {rep.name}
                </div>
                <div className="small muted">{t(rep.side === 'white' ? 'hv.playingWhite' : 'hv.playingBlack')}</div>
              </div>
              <Menu
                label={t('tv.more', { name: rep.name })}
                items={[
                  { label: t('hv.rename'), icon: 'comment', onClick: () => setRenaming(rep) },
                  rep.paused
                    ? { label: t('tv.resume'), icon: 'train', onClick: () => togglePause(rep) }
                    : { label: t('tv.pause'), icon: 'pause', onClick: () => togglePause(rep) },
                  { label: t('hv.download'), icon: 'download', onClick: () => downloadRepertoire(rep) },
                  { label: t('hv.import'), icon: 'upload', onClick: () => setImportingId(rep.id) },
                  { label: t('hv.delete'), icon: 'trash', danger: true, onClick: () => setDeleting(rep) },
                ]}
              />
            </div>
            <RepUseControls rep={rep} />
            <div className="studio-repertoire-label">{t('hv.kicker')}</div>
            <div className="stat-row">
              <div
                className="stat"
                title={t('hv.movesTitle', { moves: st.moves, plies: st.plies, mine: st.myMoves, theirs: st.oppMoves })}
              >
                <b>{st.moves}</b>
                <span>{t('hv.moves', { n: st.moves })}</span>
              </div>
              <div className="stat" title={t('hv.linesTitle')}>
                <b>{st.lineEnds}</b>
                <span>{t('lr.lines', { n: st.lineEnds })}</span>
              </div>
              <div className="stat" title={rep.trainDepth ? t('hv.dueTitleDepth', { n: rep.trainDepth }) : t('hv.dueTitle')}>
                <b style={{ color: srs.due ? 'var(--due)' : undefined }}>{srs.due}</b>
                <span>{t('tr.due')}</span>
              </div>
              <div className="stat" title={rep.trainDepth ? t('hv.newTitleDepth', { n: rep.trainDepth }) : t('hv.newTitle')}>
                <b style={{ color: srs.fresh ? 'var(--accent)' : undefined }}>{srs.fresh}</b>
                <span>{t('tr.new')}</span>
              </div>
            </div>
            {st.lineEnds > 0 && (
              <div className="small muted">
                {t('hv.summary', { mine: st.myMoves, avg: st.avgLine, longest: st.longest })}
                {rep.trainDepth ? t('hv.trainedUpTo', { n: rep.trainDepth }) : ''}
              </div>
            )}
            <div className="progress" title={rep.trainDepth ? t('hv.progressTitleDepth', { learned: srs.learned, total: srs.total, n: rep.trainDepth }) : t('hv.progressTitle', { learned: srs.learned, total: srs.total })}>
              <div style={{ width: `${(srs.learned / Math.max(1, srs.total)) * 100}%` }} />
            </div>
            <div className="row studio-repertoire-actions" onClick={(e) => e.stopPropagation()}>
              <button className="btn sm" onClick={() => open(rep.id, 'build')}>
                <Icon name="board" size={14} /> {t('nav.build')}
              </button>
              <button className="btn sm" onClick={() => open(rep.id, 'tree')}>
                <Icon name="tree" size={14} /> {t('nav.tree')}
              </button>
              <span className="spacer" />
              <button className={`btn sm ${srs.due || srs.fresh ? 'primary' : ''}`} onClick={() => open(rep.id, 'train')}>
                <Icon name="train" size={14} /> {t('nav.train')}
              </button>
            </div>
          </div>
        ))}
        {reps.length === 0 && (
          <div className="card card-pad stack">
            <b>{t('hv.tip')}</b>
            <div className="muted">{t('hv.tipText')}</div>
          </div>
        )}
      </div>

      {creating && <NewRepertoireDialog onClose={() => setCreating(false)} />}
      {renaming && <RenameRepertoireDialog rep={renaming} onClose={() => setRenaming(null)} />}
      {deleting && <DeleteRepertoireDialog rep={deleting} onClose={() => setDeleting(null)} />}
      {importingId && reps.find((r) => r.id === importingId) && (
        <ImportPgnDialog rep={reps.find((r) => r.id === importingId)!} onClose={() => setImportingId(null)} />
      )}
    </div>
  );
}

/** Per-repertoire naming belongs with the repertoire card, not global Settings. */
function RenameRepertoireDialog({ rep, onClose }: { rep: Repertoire; onClose: () => void }) {
  useLang();
  const [name, setName] = useState(rep.name);
  const rename = () => {
    const next = name.trim();
    if (!next) return;
    if (next !== rep.name) useApp.getState().renameRepertoire(rep.id, next);
    onClose();
  };
  return (
    <Dialog title={t('hv.renameTitle', { name: rep.name })} onClose={onClose}>
      <form className="stack" onSubmit={(e) => { e.preventDefault(); rename(); }}>
        <label className="field">
          <span>{t('hv.name')}</span>
          <input className="input" autoFocus aria-label={t('hv.newName')} value={name}
            maxLength={120} onChange={(e) => setName(e.target.value)}/>
        </label>
        <div className="row" style={{ justifyContent: 'flex-end', gap: 8 }}>
          <button type="button" className="btn" onClick={onClose}>{t('tr.cancel')}</button>
          <button type="submit" className="btn primary" disabled={!name.trim()}>{t('hv.saveName')}</button>
        </div>
      </form>
    </Dialog>
  );
}

/** Training paused (no reviews, nothing due; the cards keep their schedule) or resumed. */
function togglePause(rep: Repertoire) {
  const { updateRep, showToast } = useApp.getState();
  updateRep(rep.id, (r) => setPaused(r, !rep.paused), rep.paused ? 'resume training' : 'pause training', { undoable: false });
  showToast(t(rep.paused ? 'tv.resumed' : 'hv.pausedToast', { name: rep.name }));
}

/** All lines as one PGN with variations: opens in Lichess studies, ChessBase, Chessbook and this app. */
export function downloadRepertoire(rep: Repertoire) {
  downloadText(`${safeName(rep.name)}.pgn`, exportPgn(rep), 'application/x-chess-pgn');
  useApp.getState().showToast(t('hv.downloaded', { file: `${safeName(rep.name)}.pgn` }));
}

function DeleteRepertoireDialog({ rep, onClose }: { rep: Repertoire; onClose: () => void }) {
  useLang();
  const driveOn = useSync((s) => s.status !== 'off' && s.status !== 'unconfigured');
  const st = stats(rep);
  const cards = Object.values(rep.cards);
  const learned = cards.filter((c) => c.state !== State.New).length;

  const confirm = () => {
    const { deleteRepertoire, restoreRepertoire, showToast } = useApp.getState();
    deleteRepertoire(rep.id);
    onClose();
    showToast(t('hv.deleted', { name: rep.name }), { label: t('tr.undo'), run: () => restoreRepertoire(rep) });
  };

  return (
    <Dialog title={t('hv.deleteTitle', { name: rep.name })} onClose={onClose}>
      <div>
        {rich('hv.deleteBody', { moves: st.moves, lines: st.lineEnds })}
        {cards.length > 0 && rich('hv.deleteLearned', { learned, n: cards.length })}
        .{driveOn && t('hv.deleteDrive')}
      </div>
      <div className="help">{t('hv.deleteHelp')}</div>
      <div className="row wrap">
        <button className="btn" onClick={() => downloadRepertoire(rep)}>
          <Icon name="download" size={16} /> {t('hv.downloadFirst')}
        </button>
        <span className="spacer" />
        <button className="btn ghost" autoFocus onClick={onClose}>
          {t('tr.cancel')}
        </button>
        <button className="btn danger solid" onClick={confirm}>
          {t('hv.deleteBtn')}
        </button>
      </div>
    </Dialog>
  );
}

export function NewRepertoireDialog({ onClose }: { onClose: () => void }) {
  useLang();
  const profileId = useApp((s) => s.data.activeProfileId)!;
  const { addRepertoire, setView, showToast } = useApp.getState();
  const [name, setName] = useState('');
  const [side, setSide] = useState<Side>('white');
  const [pgn, setPgn] = useState('');
  const [errors, setErrors] = useState<string[]>([]);

  const create = () => {
    let rep = newRepertoire(profileId, name.trim() || t(side === 'white' ? 'hv.white' : 'hv.black'), side);
    if (pgn.trim()) {
      const res = importPgn(rep, pgn);
      if (res.added === 0) {
        setErrors(res.errors.length ? res.errors : [t('hv.noMoves')]);
        return;
      }
      rep = res.rep;
      showToast(t('hv.imported', { moves: toMoves(res.added), games: res.games }));
    }
    addRepertoire(rep);
    setView('build');
    onClose();
  };

  const readFile = async (f: File | undefined) => {
    if (!f) return;
    setPgn(await f.text());
    if (!name) setName(f.name.replace(/\.pgn$/i, ''));
  };

  return (
    <Dialog title={t('hv.newRep')} onClose={onClose}>
      <div className="field">
        <label>{t('hv.name')}</label>
        <input
          className="input"
          autoFocus
          value={name}
          placeholder={t(side === 'white' ? 'hv.placeholderWhite' : 'hv.placeholderBlack')}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="field">
        <label>{t('hv.youPlay')}</label>
        <div className="row">
          <button className={`btn ${side === 'white' ? 'primary' : ''}`} onClick={() => setSide('white')}>
            ♔ {t('hv.white')}
          </button>
          <button className={`btn ${side === 'black' ? 'primary' : ''}`} onClick={() => setSide('black')}>
            ♚ {t('hv.black')}
          </button>
        </div>
      </div>
      <div className="field">
        <label>{t('hv.importOptional')}</label>
        <textarea
          className="input"
          rows={4}
          value={pgn}
          placeholder={t('hv.pgnPlaceholder')}
          onChange={(e) => setPgn(e.target.value)}
        />
        <input type="file" accept=".pgn,text/plain" onChange={(e) => readFile(e.target.files?.[0])} />
        <div className="help">
          {t('hv.pgnHelp')}
        </div>
      </div>
      {errors.length > 0 && <div className="notice error small">{errors.slice(0, 4).join(' · ')}</div>}
      <div className="row" style={{ justifyContent: 'flex-end' }}>
        <button className="btn ghost" onClick={onClose}>
          {t('tr.cancel')}
        </button>
        <button className="btn primary" onClick={create}>
          {t('hv.create')}
        </button>
      </div>
    </Dialog>
  );
}
