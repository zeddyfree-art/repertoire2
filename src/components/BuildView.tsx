import { useEffect, useMemo, useRef, useState } from 'react';
import { keyToFen, moveFromBoard, moveNumber, playSan, turnOfKey, uciToArrow, type PlayedMove, type Side } from '../lib/chess';
import { LOCAL_GAP_SHARE, lossLabel, reachOfLine } from '../lib/audit';
import { explorerCacheKey, totalGames, warmCache } from '../lib/lichess';
import { useEvaluation, useExplorer, useKey } from '../lib/hooks';
import {
  addLine,
  countEdges,
  deleteMove,
  deletionImpact,
  edgeId,
  findMove,
  isMine,
  movesAt,
  promoteMove,
  reachable,
  ROOT,
  setMoveComment,
  setMoveNags,
  setNote,
  setShapes,
  toMoves,
  type Repertoire,
  type RepMove,
} from '../lib/repertoire';
import { State } from '../lib/srs';
import { MOVE_NAGS, nagInfo, nagText, nagTitle, POSITION_NAGS, toggleNag } from '../lib/nags';
import { shapesToTokens, tokensToShapes } from '../lib/shapes';
import { activeProfile, activeRep, useApp } from '../lib/store';
import { Board, gapArrow, moveArrow, type Shape } from './Board';
import { ChoiceDialog, type Choice } from './Dialog';
import { EnginePanel, EvalBar } from './EnginePanel';
import { ExplorerPanel, isGapMove } from './ExplorerPanel';
import { Icon } from './Icon';
import { CheckTourBar } from './CheckTour';
import { loadOpenings, openingOfLine, useOpeningNames, useOpenings } from '../lib/openings';
import { ImportPgnDialog } from './ImportPgnDialog';
import { rich, t, useLang } from '../lib/i18n';

type Tab = 'lichess' | 'masters' | 'engine';

function readPref<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key);
    return v === null ? fallback : (JSON.parse(v) as T);
  } catch {
    return fallback;
  }
}

function writePref(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
}

/** Opponent moves played in at least this share of games count as gaps when unprepared. */
export const GAP_SHARE = LOCAL_GAP_SHARE;

export function BuildView() {
  useLang();
  const rep = useApp(activeRep)!;
  const profile = useApp(activeProfile)!;
  const line = useApp((s) => s.line);
  const ply = useApp((s) => s.ply);
  const { playMove, setPly, updateRep, showToast, undoLast, trainFrom, playFrom } = useApp.getState();

  const key = ply === 0 ? ROOT : line[ply - 1].to;
  const [orientation, setOrientation] = useState<Side>(rep.side);
  useEffect(() => {
    setOrientation(rep.side);
  }, [rep.id, rep.side]);
  const [tab, setTab] = useState<Tab>(() => readPref('repertoire2-build-tab', 'lichess'));
  const [engineOn, setEngineOn] = useState<boolean>(() => readPref('repertoire2-engine-on', true));
  const [hover, setHover] = useState<string | null>(null);
  const [dialog, setDialog] = useState<{ title: string; body: React.ReactNode; choices: Choice[] } | null>(null);
  const [opening, setOpening] = useState<string | null>(null);
  const [importing, setImporting] = useState(false);
  const [showDrawings, setShowDrawings] = useState<boolean>(() => readPref('repertoire2-show-drawings', true));

  useEffect(() => {
    writePref('repertoire2-show-drawings', showDrawings);
  }, [showDrawings]);
  useEffect(() => {
    writePref('repertoire2-build-tab', tab);
  }, [tab]);
  useEffect(() => {
    writePref('repertoire2-engine-on', engineOn);
  }, [engineOn]);

  const explorerDb = tab === 'masters' ? 'masters' : 'lichess';
  const explorer = useExplorer(key, explorerDb, profile.ratings, profile.speeds, tab !== 'engine');
  const evaluation = useEvaluation(key, engineOn);

  // The opening's name from the list in the app (works without Lichess); the explorer's when names are switched off.
  const namesOn = useOpeningNames((s) => s.on);
  const openingsByKey = useOpenings((s) => s.byKey);
  useEffect(() => {
    if (namesOn) void loadOpenings();
  }, [namesOn]);
  const localOpening = namesOn && openingsByKey && ply > 0 ? openingOfLine(openingsByKey, line.slice(0, ply).map((m) => m.to)) : null;
  useEffect(() => {
    if (ply === 0) setOpening(null);
    else if (explorer.data?.opening) setOpening(`${explorer.data.opening.eco} · ${explorer.data.opening.name}`);
  }, [explorer.data, ply]);

  const repMoves = movesAt(rep, key);
  // How often you reach this position in your games (from the database answers this device has seen; those of the
  // earlier positions of the line are read from the cache first).
  const [cacheTick, setCacheTick] = useState(0);
  useEffect(() => {
    const keys = line
      .slice(0, ply)
      .filter((m) => turnOfKey(m.from) !== rep.side)
      .map((m) => explorerCacheKey({ db: 'lichess', fen: keyToFen(m.from), ratings: profile.ratings, speeds: profile.speeds }));
    if (keys.length) warmCache(keys).then((n) => n && setCacheTick((t) => t + 1));
  }, [line, ply, rep.side, profile.ratings, profile.speeds]);
  const reach = useMemo(
    () => (explorer.data ? reachOfLine(line.slice(0, ply), rep.side, profile.ratings, profile.speeds) : null),
    [line, ply, rep.side, profile.ratings, profile.speeds, explorer.data, cacheTick], // eslint-disable-line react-hooks/exhaustive-deps
  );
  const mine = isMine(rep, key);
  const current = line.slice(0, ply);
  const firstUnsaved = current.findIndex((m) => !findMove(rep, m.from, m.uci));
  const unsaved = firstUnsaved < 0 ? 0 : current.length - firstUnsaved;
  const inRepertoire = unsaved === 0 && (key === ROOT || movesAt(rep, key).length > 0 || current.length > 0);

  const lastMove = useMemo(() => (ply ? uciToArrow(line[ply - 1].uci) : null), [line, ply]);

  // Arrows and circles of this position (from PGN comments, or drawn here with the right mouse button).
  const stored = rep.shapes?.[key];
  const drawn = useMemo(() => (showDrawings ? (tokensToShapes(stored) as Shape[]) : undefined), [stored, showDrawings]);
  const onDraw = (all: Shape[]) => {
    setShowDrawings(true);
    updateRep(rep.id, (r) => setShapes(r, key, shapesToTokens(all)), t('bv.undoDrawing'), { coalesce: `shapes:${key}` });
  };
  const clearDrawings = () => {
    updateRep(rep.id, (r) => setShapes(r, key, []), t('bv.undoClear'));
    showToast(t('bv.cleared'), { label: t('tr.undo'), run: undoLast });
  };
  const arrival = ply > 0 ? line[ply - 1] : null;

  // Prepared moves in the colour of the side to move, under the pieces; softer when the position has
  // annotations, so the author's arrows and circles stand out.
  const annotated = showDrawings && !!stored?.length;
  const shapes = useMemo<Shape[]>(() => {
    const turn = turnOfKey(key);
    const s: Shape[] = repMoves.map((m) => moveArrow(m.uci, turn, { soft: annotated, width: mine ? 12 : 9 }));
    // Gaps in red, as marked in the database table: the replies people play here that you have not prepared.
    const data = tab !== 'engine' ? explorer.data : null;
    if (data && data.moves.length) {
      const total = totalGames(data);
      const ctx = { oppToMove: turn !== rep.side, repMoves, gapShare: GAP_SHARE };
      for (const m of data.moves) {
        if (!isGapMove(m, total, ctx)) continue;
        const uci = playSan(key, m.san)?.uci ?? m.uci;
        s.push(gapArrow(uci, totalGames(m) / total, { soft: annotated }));
      }
    }
    if (tab === 'engine' && engineOn && evaluation?.lines[0]?.uci[0]) {
      const [orig, dest] = uciToArrow(evaluation.lines[0].uci[0]);
      s.push({ orig, dest, brush: 'engine' } as Shape);
    }
    if (hover) {
      const played = explorer.data?.moves.find((m) => m.uci === hover);
      const uci = played ? (playSan(key, played.san)?.uci ?? hover) : hover;
      const [orig, dest] = uciToArrow(uci);
      s.push({ orig, dest, brush: 'pointer' } as Shape);
    }
    return s;
  }, [repMoves, mine, annotated, hover, tab, engineOn, evaluation, explorer.data, key, rep.side]);

  const onBoardMove = (orig: string, dest: string) => {
    const m = moveFromBoard(key, orig, dest);
    if (m) playMove(m);
  };

  const playHere = (san: string) => {
    const m = playSan(key, san);
    if (m) playMove(m);
  };

  const doSave = (steps: PlayedMove[], replace?: { from: string; ucis: string[] }) => {
    const before = countEdges(rep.positions);
    let added = 0;
    updateRep(
      rep.id,
      (r) => {
        let next = r;
        if (replace) for (const u of replace.ucis) next = deleteMove(next, replace.from, u);
        next = addLine(next, steps);
        added = countEdges(next.positions) - before;
        return next;
      },
      t('bv.undoSave'),
    );
    showToast(
      replace ? t('bv.replaced') : t('bv.saved', { n: toMoves(added) }),
      { label: t('tr.undo'), run: undoLast },
    );
  };

  const save = (steps: PlayedMove[]) => {
    const conflict = steps.find((s) => isMine(rep, s.from) && movesAt(rep, s.from).length > 0 && !findMove(rep, s.from, s.uci));
    if (!conflict) return doSave(steps);
    const existing = movesAt(rep, conflict.from);
    const names = existing.map((m) => m.san).join(' / ');
    setDialog({
      title: t('bv.conflictTitle'),
      body: (
        rich('bv.conflictBody', { names, san: conflict.san })
      ),
      choices: [
        { label: t('bv.keepBoth'), run: () => doSave(steps) },
        {
          label: t('bv.replaceWith', { names, san: conflict.san }),
          kind: 'danger',
          run: () => doSave(steps, { from: conflict.from, ucis: existing.map((m) => m.uci) }),
        },
      ],
    });
  };

  const discard = () => {
    if (firstUnsaved < 0) return;
    useApp.setState({ line: line.slice(0, firstUnsaved), ply: firstUnsaved });
  };

  const addFromExplorer = (san: string) => {
    const m = playSan(key, san);
    if (!m) return;
    save([...current, m]);
    playMove(m);
  };

  const askDelete = (m: RepMove) => {
    const impact = deletionImpact(rep, key, m.uci);
    setDialog({
      title: t('bv.deleteTitle', { san: m.san }),
      body: (
        <>
          {rich('bv.deleteBody', { moves: impact.moves })}
          {impact.cards > 0 && rich('bv.deleteCards', { cards: impact.cards })}
          {t('bv.deleteEnd')}
        </>
      ),
      choices: [
        {
          label: t('bv.delete'),
          kind: 'danger',
          run: () => {
            updateRep(rep.id, (r) => deleteMove(r, key, m.uci), t('bv.undoDeleted', { san: m.san }));
            showToast(t('bv.deletedToast', { san: m.san, n: impact.moves }), { label: t('tr.undo'), run: undoLast });
          },
        },
      ],
    });
  };

  useKey(
    (e) => {
      if (e.key === 'ArrowLeft') setPly(ply - 1);
      else if (e.key === 'ArrowRight') setPly(ply + 1);
      else if (e.key === 'Home' || e.key === 'ArrowUp') setPly(0);
      else if (e.key === 'End' || e.key === 'ArrowDown') setPly(line.length);
      else if (e.key === 'Enter' && unsaved) save(current);
      else if (e.key === 'Escape' && unsaved) discard();
      else if (e.key === 'f') setOrientation((o) => (o === 'white' ? 'black' : 'white'));
      else return;
      e.preventDefault();
    },
    [ply, line, unsaved, rep],
  );

  return (
    <div className="build">
      <div>
        <div className="board-area">
          {engineOn && <EvalBar evaluation={evaluation} flipped={orientation === 'black'} />}
          <Board position={key} orientation={orientation} movable="both" lastMove={lastMove} shapes={shapes} drawn={drawn} onDraw={onDraw} onMove={onBoardMove} />
        </div>
        <div className="board-controls">
          <button className="btn icon" onClick={() => setPly(0)} title={t('bv.first')}>
            <Icon name="first" />
          </button>
          <button className="btn icon" onClick={() => setPly(ply - 1)} title={t('bv.back')}>
            <Icon name="prev" />
          </button>
          <button className="btn icon" onClick={() => setPly(ply + 1)} title={t('bv.forward')}>
            <Icon name="next" />
          </button>
          <button className="btn icon" onClick={() => setPly(line.length)} title={t('bv.last')}>
            <Icon name="last" />
          </button>
          <span className="spacer" />
          <span className="legend" title={t('bv.legendTitle')}>
            <span>
              <i className="side-dot white" />
              {t('bv.white')}
            </span>
            <span>
              <i className="side-dot black" />
              {t('bv.black')}
            </span>
            {tab === 'engine' && engineOn && (
              <span>
                <i style={{ background: '#7a3db8' }} />
                {t('bv.engine')}
              </span>
            )}
          </span>
          <button
            className="btn icon"
            aria-pressed={showDrawings}
            onClick={() => setShowDrawings((v) => !v)}
            title={t(showDrawings ? 'bv.hideDrawings' : 'bv.showDrawings')}
          >
            <Icon name="eye" />
            {!!stored?.length && <span className="pip">{stored.length}</span>}
          </button>
          {!!stored?.length && showDrawings && (
            <button className="btn icon" onClick={clearDrawings} title={t('bv.clearTitle')}>
              <Icon name="x" />
            </button>
          )}
          <button className="btn icon" onClick={() => setOrientation((o) => (o === 'white' ? 'black' : 'white'))} title={t('bv.flip')}>
            <Icon name="flip" />
          </button>
        </div>
      </div>

      <div className="side-panel">
        <CheckTourBar rep={rep} />
        <div className="card">
          <div className="section pos-head">
            <span className="opening-name">{localOpening ? `${localOpening.eco} · ${localOpening.name}` : (opening ?? (ply === 0 ? t('tr.start') : ' '))}</span>
            <span className="spacer" />
            <span className={`badge ${mine ? 'mine' : 'opp'}`}>{t(mine ? 'bv.yourMove' : 'bv.oppToMove')}</span>
            <div className="row wrap" style={{ flexBasis: '100%', gap: 6 }}>
              <button
                className="btn sm"
                disabled={!inRepertoire}
                title={t(inRepertoire ? 'bv.trainTitle' : 'bv.saveFirst')}
                onClick={() => trainFrom(key)}
              >
                <Icon name="train" size={14} /> {t('bv.trainHere')}
              </button>
              <button className="btn sm" title={t('bv.playTitle')} onClick={() => playFrom(current)}>
                <Icon name="play" size={14} /> {t('bv.playHere')}
              </button>
              <span className="spacer" />
              <button className="btn sm ghost" title={t('bv.importTitle')} onClick={() => setImporting(true)}>
                <Icon name="upload" size={14} /> {t('bv.import')}
              </button>
            </div>
          </div>
          <LineBar line={line} ply={ply} rep={rep} onJump={setPly} />
          {arrival && <ArrivalComment rep={rep} move={arrival} ply={ply} />}
          {unsaved > 0 && (
            <div className="section">
              <div className="save-banner">
                <div style={{ flex: 1 }}>
                  <b>{t('bv.newMoves', { n: unsaved })}</b>
                  <div className="small muted">{t('bv.notYet')}</div>
                </div>
                <button className="btn ghost" onClick={discard} title="Esc">
                  {t('bv.discard')}
                </button>
                <button className="btn primary" onClick={() => save(current)} title="Enter">
                  <Icon name="check" size={16} /> {t('bv.save')}
                </button>
              </div>
            </div>
          )}
          <div className="section stack" style={{ gap: 8 }}>
            <h3>{t(mine ? 'bv.yourMoveHere' : 'bv.replies')}</h3>
            <RepMoves rep={rep} positionKey={key} moves={repMoves} mine={mine} onPlay={playHere} onDelete={askDelete} />
          </div>
          <NoteEditor rep={rep} positionKey={key} />
        </div>

        <div className="card">
          <div className="section">
            <div className="tabs">
              <button className={tab === 'lichess' ? 'on' : ''} onClick={() => setTab('lichess')}>
                {t('bv.lichessGames')}
              </button>
              <button className={tab === 'masters' ? 'on' : ''} onClick={() => setTab('masters')}>
                {t('bv.masters')}
              </button>
              <button className={tab === 'engine' ? 'on' : ''} onClick={() => setTab('engine')}>
                {t('bv.engineTab')}
              </button>
            </div>
          </div>
          <div className="section">
            {tab === 'engine' ? (
              <EnginePanel
                evaluation={evaluation}
                enabled={engineOn}
                onToggle={() => setEngineOn((v) => !v)}
                onPlay={playHere}
                onHover={setHover}
                startPly={ply}
              />
            ) : (
              <ExplorerPanel
                positionKey={key}
                result={explorer}
                db={explorerDb}
                profile={profile}
                repSide={rep.side}
                repMoves={repMoves}
                gapShare={GAP_SHARE}
                reach={reach}
                onPlay={playHere}
                onAdd={addFromExplorer}
                onHover={setHover}
              />
            )}
          </div>
        </div>
        <div className="help">
          <span className="desktop-only">
            {rich('bv.keys')}
            <br />
            {rich('bv.draw')}
            <br />
          </span>
          {rich('bv.arrows', { key: <span className="gap-key" />, pct: Math.round(GAP_SHARE * 100) })}
        </div>
      </div>

      {dialog && <ChoiceDialog {...dialog} onClose={() => setDialog(null)} />}
      {importing && <ImportPgnDialog rep={rep} onClose={() => setImporting(false)} />}
    </div>
  );
}

function LineBar({ line, ply, rep, onJump }: { line: PlayedMove[]; ply: number; rep: Repertoire; onJump: (ply: number) => void }) {
  useLang();
  if (!line.length) {
    return (
      <div className="line-bar section faint">{t('bv.emptyLine')}</div>
    );
  }
  return (
    <div className="line-bar section">
      {line.map((m, i) => {
        const edge = findMove(rep, m.from, m.uci);
        const saved = !!edge;
        return (
          <span key={i} style={{ display: 'contents' }}>
            {i % 2 === 0 && <span className="mn">{moveNumber(i)}</span>}
            <button
              className={`line-move ${i === ply - 1 ? 'current' : ''} ${saved ? '' : 'unsaved'} ${i >= ply ? 'future' : ''}`}
              onClick={() => onJump(i + 1)}
            >
              {m.san}
              {nagText(edge?.nags).move}
            </button>
          </span>
        );
      })}
    </div>
  );
}

/** A move's annotation symbols: "!?" and the like, then the position symbols ("±"). */
function Nags({ nags }: { nags?: number[] }) {
  const text = nagText(nags);
  if (!text.move && !text.rest) return null;
  return (
    <span className="nag" title={nagTitle(nags)}>
      {text.move}
      {text.move && text.rest ? ' ' : ''}
      {text.rest}
    </span>
  );
}

/** Buttons for the symbols of one move; choosing one replaces the other of its kind. */
function NagPicker({ nags, onChange }: { nags: number[]; onChange: (next: number[]) => void }) {
  const button = (n: number) => (
    <button key={n} className="btn sm" aria-pressed={nags.includes(n)} title={nagInfo(n).text} onClick={() => onChange(toggleNag(nags, n))}>
      {nagInfo(n).symbol}
    </button>
  );
  return (
    <div className="nag-picker">
      <div className="row wrap" style={{ gap: 4 }}>
        <span className="small muted">{t('bv.move')}</span>
        {MOVE_NAGS.map(button)}
      </div>
      <div className="row wrap" style={{ gap: 4 }}>
        <span className="small muted">{t('bv.position')}</span>
        {POSITION_NAGS.map(button)}
      </div>
    </div>
  );
}

function RepMoves({
  rep,
  positionKey,
  moves,
  mine,
  onPlay,
  onDelete,
}: {
  rep: Repertoire;
  positionKey: string;
  moves: RepMove[];
  mine: boolean;
  onPlay: (san: string) => void;
  onDelete: (m: RepMove) => void;
}) {
  useLang();
  const updateRep = useApp((s) => s.updateRep);
  const [editing, setEditing] = useState<string | null>(null);
  const sizes = useMemo(
    () =>
      moves.map((m) => {
        const live = reachable(rep.positions, m.to);
        let n = 1;
        for (const k of live) n += movesAt(rep, k).length;
        return n;
      }),
    [rep, moves],
  );
  // `sizes` are half-moves; the badge shows full moves, with the exact count on hover.

  if (!moves.length) {
    return (
      <div className="empty">
        {positionKey === ROOT && !mine
          ? t('bv.emptyRoot')
          : mine
            ? t('bv.emptyMine')
            : t('bv.emptyEnd')}
      </div>
    );
  }

  const now = Date.now();
  return (
    <div className="rep-moves">
      {mine && moves.length > 1 && (
        <div className="notice small">
          {t('bv.several', { n: moves.length })}
        </div>
      )}
      {moves.map((m, i) => {
        const id = edgeId(positionKey, m.uci);
        const card = rep.cards[id];
        const flag = rep.engine[id];
        const label = flag ? lossLabel(flag.loss) : null;
        return (
          <div key={m.uci} className={`rep-move ${mine ? 'mine' : 'opp'}`}>
            <span className="san" onClick={() => onPlay(m.san)} title={t('bv.playThis')}>
              <i className={`side-dot ${turnOfKey(positionKey)}`} />
              {m.san}
              <Nags nags={m.nags} />
              {label?.symbol && (
                <span style={{ color: 'var(--gap)' }} title={t('bv.engineWorse', { pawns: (flag!.loss / 100).toFixed(1), best: flag!.bestSan })}>
                  {label.symbol}
                </span>
              )}
            </span>
            <span className="badge" title={t('bv.halfMoves', { n: sizes[i] })}>
              {sizes[i] === 1 ? t('bv.lineEnd') : t('bv.moves', { n: toMoves(sizes[i]) })}
            </span>
            {card && card.state !== State.New && card.due <= now && <span className="badge due">{t('tr.due')}</span>}
            {card && card.state === State.New && <span className="badge accent">{t('tr.new')}</span>}
            {flag && label?.tone !== 'ok' && <span className="badge gap">{t('bv.better', { san: flag.bestSan })}</span>}
            <span className="spacer" />
            {i > 0 && (
              <button
                className="btn sm icon ghost"
                title={t('bv.makeMain')}
                onClick={() => updateRep(rep.id, (r) => promoteMove(r, positionKey, m.uci), t('bv.undoReorder'))}
              >
                <Icon name="star" size={15} />
              </button>
            )}
            <button className="btn sm icon ghost" title={t('bv.comment')} onClick={() => setEditing(editing === m.uci ? null : m.uci)}>
              <Icon name="comment" size={15} />
            </button>
            <button className="btn sm icon ghost danger" title={t('bv.deleteMoveTitle')} onClick={() => onDelete(m)}>
              <Icon name="trash" size={15} />
            </button>
            {(editing === m.uci || m.comment) && (
              <div style={{ flexBasis: '100%' }}>
                {editing === m.uci ? (
                  <CommentEditor
                    initial={m.comment ?? ''}
                    onSave={(text) => {
                      updateRep(rep.id, (r) => setMoveComment(r, positionKey, m.uci, text), t('bv.undoComment'));
                      setEditing(null);
                    }}
                    onCancel={() => setEditing(null)}
                  />
                ) : (
                  <CommentText key={m.comment} text={m.comment!} />
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/** Multi-line comment box; saves when you leave it (or Ctrl+Enter), Esc cancels. */
function CommentEditor({ initial, onSave, onCancel }: { initial: string; onSave: (text: string) => void; onCancel: () => void }) {
  const cancelled = useRef(false);
  return (
    <textarea
      autoFocus
      className="input"
      style={{ width: '100%' }}
      rows={Math.min(12, Math.max(3, Math.ceil(initial.length / 55) + initial.split('\n').length - 1))}
      defaultValue={initial}
      placeholder={t('bv.commentPlaceholder')}
      onBlur={(e) => (cancelled.current ? onCancel() : onSave(e.target.value.trim()))}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          cancelled.current = true;
          (e.target as HTMLTextAreaElement).blur();
        } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) (e.target as HTMLTextAreaElement).blur();
      }}
    />
  );
}

/** A comment with its paragraphs; long ones (book chapters) are folded. */
function CommentText({ text }: { text: string }) {
  useLang();
  const [open, setOpen] = useState(false);
  const long = text.length > 420 || text.split('\n').length > 8;
  return (
    <div>
      <div className={`comment-text small muted ${long && !open ? 'clamped' : ''}`}>{text}</div>
      {long && (
        <button className="btn sm ghost" onClick={() => setOpen(!open)}>
          {t(open ? 'bv.less' : 'bv.more')}
        </button>
      )}
    </div>
  );
}

/** The comment of the move that led to this position: what a book says about the position you are looking at. */
function ArrivalComment({ rep, move, ply }: { rep: Repertoire; move: PlayedMove; ply: number }) {
  useLang();
  const updateRep = useApp((s) => s.updateRep);
  const saved = findMove(rep, move.from, move.uci);
  const [editing, setEditing] = useState(false);
  const [symbols, setSymbols] = useState(false);
  useEffect(() => {
    setEditing(false);
  }, [move.from, move.uci]);
  if (!saved) return null;
  return (
    <div className="section stack arrival" style={{ gap: 6 }}>
      <div className="row" style={{ gap: 8 }}>
        <span className="arrival-move">
          {moveNumber(ply - 1, true)} {saved.san}
          <Nags nags={saved.nags} />
        </span>
        <span className="spacer" />
        <button
          className="btn sm ghost"
          aria-pressed={symbols}
          onClick={() => setSymbols((v) => !v)}
          title={t('bv.symbolsTitle')}
        >
          !?
        </button>
        {!editing && (
          <button className="btn sm ghost" onClick={() => setEditing(true)} title={t(saved.comment ? 'bv.editComment' : 'bv.commentMove')}>
            <Icon name="comment" size={14} /> {t(saved.comment ? 'bv.edit' : 'bv.addComment')}
          </button>
        )}
      </div>
      {symbols && (
        <NagPicker
          nags={saved.nags ?? []}
          onChange={(next) => updateRep(rep.id, (r) => setMoveNags(r, move.from, move.uci, next), t('bv.undoSymbol'), { coalesce: `nags:${move.from}|${move.uci}` })}
        />
      )}
      {editing ? (
        <CommentEditor
          initial={saved.comment ?? ''}
          onSave={(text) => {
            updateRep(rep.id, (r) => setMoveComment(r, move.from, move.uci, text), t('bv.undoComment'));
            setEditing(false);
          }}
          onCancel={() => setEditing(false)}
        />
      ) : (
        saved.comment && <CommentText key={saved.comment} text={saved.comment} />
      )}
    </div>
  );
}

function NoteEditor({ rep, positionKey }: { rep: Repertoire; positionKey: string }) {
  useLang();
  const updateRep = useApp((s) => s.updateRep);
  const saved = rep.notes[positionKey] ?? '';
  const [open, setOpen] = useState(!!saved);
  const [text, setText] = useState(saved);
  useEffect(() => {
    setText(saved);
    setOpen(!!saved);
  }, [positionKey, saved]);

  if (!open) {
    return (
      <div className="section">
        <button className="btn sm ghost" onClick={() => setOpen(true)}>
          <Icon name="plus" size={14} /> {t('bv.noteFor')}
        </button>
      </div>
    );
  }
  return (
    <div className="section stack" style={{ gap: 6 }}>
      <h3>{t('tr.note')}</h3>
      <textarea
        className="input"
        rows={2}
        value={text}
        placeholder={t('bv.notePlaceholder')}
        onChange={(e) => setText(e.target.value)}
        onBlur={() => text !== saved && updateRep(rep.id, (r) => setNote(r, positionKey, text), t('undo.note'), { undoable: false })}
      />
    </div>
  );
}
