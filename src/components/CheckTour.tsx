import type { RareBranch } from '../lib/audit';
import { engineStatus, gapStatus, lineEndStatus, noteText, rareId, rareStatus, type CheckResults, type ItemStatus } from '../lib/checkResults';
import { deleteMove, toMoves } from '../lib/repertoire';
import type { Repertoire } from '../lib/repertoire';
import { useApp, type CheckTour } from '../lib/store';
import { formatPct } from './ExplorerPanel';
import { Icon } from './Icon';
import { t, type MessageKey } from '../lib/i18n';

/** "1… Nc6" / "3. Ba6": a move with its number, played after `line`. */
const numbered = (line: string[], san: string) => `${Math.floor(line.length / 2) + 1}${line.length % 2 ? '…' : '.'} ${san}`;

export interface TourItem {
  id: string;
  /** Moves to the position to open. */
  line: string[];
  label: React.ReactNode;
  status: ItemStatus;
  /** Share of your games (gaps and line ends). */
  reach?: number;
  /** A gap: how often it is played in its position. */
  share?: number;
}

/** The items of one result list, in the order shown on the Check page. */
export function tourItems(rep: Repertoire, saved: CheckResults | undefined, kind: CheckTour['kind']): TourItem[] {
  if (kind === 'trim')
    return (saved?.gaps?.report.rare ?? []).map((b) => ({
      id: rareId(b),
      line: b.line,
      reach: b.reach,
      label: (
        <>
          {numbered(b.line.slice(0, -1), b.san)}{' '}
          <span className="muted">
            · {b.reach ? t('ck.ofGames', { p: formatPct(b.reach) }) : t('ck.notInDb')} · {t('ck.moves', { n: toMoves(b.plies) })}
          </span>
        </>
      ),
      status: rareStatus(rep, b, saved?.keep),
    }));
  if (kind === 'gaps')
    return (saved?.gaps?.report.gaps ?? []).map((g) => ({
      id: `${g.key}|${g.san}`,
      line: g.line,
      reach: g.reach,
      share: g.share,
      label: (
        <>
          {numbered(g.line, g.san)} <span className="muted">· {t('ck.ofGames', { p: formatPct(g.reach) })}</span>
        </>
      ),
      status: gapStatus(rep, g),
    }));
  if (kind === 'ends')
    return (saved?.gaps?.report.lineEnds ?? []).map((e) => ({
      id: e.key,
      line: e.line,
      reach: e.reach,
      label: (
        <>
          {t('ck.endsAfter', { move: e.line.length ? numbered(e.line.slice(0, -1), e.line[e.line.length - 1]) : t('ga.start') })} <span className="muted">· {formatPct(e.reach)}</span>
        </>
      ),
      status: lineEndStatus(rep, e),
    }));
  return (saved?.engine?.issues ?? []).map((it) => ({
    id: it.id,
    line: it.line,
    label: (
      <>
        {numbered(it.line, it.san)} <span className="muted">{t('ck.better', { move: it.flag.bestSan ?? '' })}</span>
      </>
    ),
    status: engineStatus(rep, it, saved?.engine?.threshold ?? 50),
  }));
}

export function StatusMark({ status }: { status: ItemStatus }) {
  if (status.state === 'open') return null;
  return (
    <span className={`status-mark ${status.state}`} title={noteText(status.note)}>
      {status.state === 'done' ? <Icon name="check" size={14} /> : <span className="half-dot" aria-label={t('ck.partly')} />}
    </span>
  );
}

const KIND_NAMES: Record<CheckTour['kind'], MessageKey> = { gaps: 'ck.kGaps', ends: 'ck.kEnds', engine: 'ck.kEngine', trim: 'ck.kTrim' };

/** Deletes a rare branch (with Undo), or marks it as one to keep: it matters, however rarely it comes up. */
export function trimBranch(rep: Repertoire, b: RareBranch) {
  const { updateRep, showToast, undoLast } = useApp.getState();
  const label = t('ck.deletedToast', { move: numbered(b.line.slice(0, -1), b.san) });
  updateRep(rep.id, (r) => deleteMove(r, b.from, b.uci), label);
  showToast(label, { label: t('tr.undo'), run: undoLast });
}

export function toggleKeep(rep: Repertoire, id: string) {
  const { data, saveChecks } = useApp.getState();
  const ids = data.checks?.[rep.id]?.keep?.ids ?? [];
  saveChecks(rep.id, { keep: { ids: ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id], at: Date.now() } });
}

/** On the Build board while going through a check's results: where you are, what is done, and on to the next. */
export function CheckTourBar({ rep }: { rep: Repertoire }) {
  const tour = useApp((s) => s.checkTour);
  const saved = useApp((s) => s.data.checks?.[rep.id]);
  const { tourTo, goToSans, setView } = useApp.getState();
  if (!tour || tour.repId !== rep.id) return null;
  const items = tourItems(rep, saved, tour.kind);
  const byId = new Map(items.map((it) => [it.id, it]));
  const list = tour.ids.map((id) => byId.get(id)).filter((x): x is TourItem => !!x);
  const index = Math.min(tour.index, list.length - 1);
  const item = list[index];
  if (!item) return null;
  const done = list.filter((x) => x.status.state === 'done').length;
  const go = (i: number) => {
    const next = list[i];
    if (!next) return;
    tourTo({ ...tour, index: i });
    goToSans(next.line);
  };
  const nextOpen = list.findIndex((x, i) => i > index && x.status.state !== 'done');

  return (
    <div className="card tour-bar">
      <div className="row wrap" style={{ gap: 6 }}>
        <b className="small">
          {t('ck.nOf', { kind: t(KIND_NAMES[tour.kind]), i: index + 1, n: list.length })}
        </b>
        <span className="small muted">
          {t('ck.done', { n: done })}
        </span>
        <span className="spacer" />
        <button className="btn sm icon ghost" title={t('ck.stopTitle')} onClick={() => tourTo(null)}>
          <Icon name="x" size={14} />
        </button>
      </div>
      <div className="row wrap tour-item">
        <StatusMark status={item.status} />
        <span className="small">{item.label}</span>
        {item.status.note && <span className="small faint">({noteText(item.status.note)})</span>}
      </div>
      {tour.kind === 'trim' &&
        (() => {
          const b = saved?.gaps?.report.rare?.find((x) => rareId(x) === item.id);
          const present = !!b && item.status.note !== 'deleted';
          if (!b || !present) return null;
          const kept = item.status.note === 'kept';
          return (
            <div className="row wrap" style={{ gap: 6 }}>
              <button className="btn sm danger" onClick={() => trimBranch(rep, b)} title={t('ck.deleteTitle', { move: b.san })}>
                <Icon name="trash" size={14} /> {t('ck.deleteBranch')}
              </button>
              <button className="btn sm" aria-pressed={kept} onClick={() => toggleKeep(rep, item.id)} title={t('ck.keepTitle')}>
                {kept ? t('ck.kept') : t('ck.keepIt')}
              </button>
              <span className="small faint">{t('ck.orChange')}</span>
            </div>
          );
        })()}
      <div className="row wrap" style={{ gap: 6 }}>
        <button className="btn sm" disabled={index === 0} onClick={() => go(index - 1)}>
          <Icon name="prev" size={14} /> {t('ck.prev')}
        </button>
        <button className="btn sm primary" disabled={index >= list.length - 1} onClick={() => go(index + 1)}>
          {t('ck.next')} <Icon name="next" size={14} />
        </button>
        {nextOpen > index + 1 && (
          <button className="btn sm ghost" onClick={() => go(nextOpen)} title={t('ck.skipTitle')}>
            {t('ck.nextTodo')}
          </button>
        )}
        <span className="spacer" />
        <button className="btn sm ghost" onClick={() => setView('audit')}>
          <Icon name="audit" size={14} /> {t('ck.allResults')}
        </button>
      </div>
    </div>
  );
}
