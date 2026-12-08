import { useEffect, useRef, useState } from 'react';
import { importGames, parseGames, replaceWithGames, type ImportResult, type ReplaceResult } from '../lib/pgn';
import { toMoves, type Repertoire } from '../lib/repertoire';
import { useApp } from '../lib/store';
import { Dialog } from './Dialog';
import { Icon } from './Icon';
import { rich, t, useLang, type MessageKey } from '../lib/i18n';

type Conflicts = 'both' | 'keep-mine';
type Mode = 'add' | 'replace';

const count = (n: number) => n.toLocaleString();
/** A count in words, e.g. t('ip.moves') with {c} the number as written and {n} for the plural. */
const plural = (n: number, key: MessageKey) => t(key, { c: count(n), n });

/** Adds the lines of a PGN (pasted or from a file) to an existing repertoire, or replaces what it holds with them.
 *  What the file contains (and, when replacing, what goes) is shown first, so nothing happens blindly; one Undo takes
 *  the whole import back. */
export function ImportPgnDialog({ rep, onClose }: { rep: Repertoire; onClose: () => void }) {
  useLang();
  const [text, setText] = useState('');
  const [file, setFile] = useState<{ name: string; size: number } | null>(null);
  const [mode, setMode] = useState<Mode>('add');
  const [keepProgress, setKeepProgress] = useState(true);
  const [conflicts, setConflicts] = useState<Conflicts>('both');
  const [result, setResult] = useState<ImportResult | ReplaceResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const games = useRef<{ text: string; parsed: ReturnType<typeof parseGames> } | null>(null);

  // Reading a big book takes a moment; wait for typing to stop and let the "Reading…" line show first.
  useEffect(() => {
    if (!text.trim()) {
      setResult(null);
      setFailure(null);
      setBusy(false);
      return;
    }
    setBusy(true);
    let stale = false;
    const timer = setTimeout(() => {
      try {
        if (games.current?.text !== text) games.current = { text, parsed: parseGames(text) };
        const res = mode === 'replace' ? replaceWithGames(rep, games.current.parsed, { keepProgress }) : importGames(rep, games.current.parsed, { conflicts });
        if (!stale) {
          setResult(res);
          setFailure(null);
        }
      } catch (e) {
        if (!stale) {
          setResult(null);
          setFailure((e as Error).message || t('ip.notPgn'));
        }
      } finally {
        if (!stale) setBusy(false);
      }
    }, 350);
    return () => {
      stale = true;
      clearTimeout(timer);
    };
  }, [text, conflicts, rep, mode, keepProgress]);

  const readFile = async (f: File | undefined) => {
    if (!f) return;
    try {
      setText(await f.text());
      setFile({ name: f.name, size: f.size });
    } catch {
      useApp.getState().showToast(t('ip.readFail'));
    }
  };

  const paste = async () => {
    try {
      const clip = await navigator.clipboard.readText();
      if (!clip.trim()) return useApp.getState().showToast(t('ip.clipEmpty'));
      setText(clip);
      setFile(null);
    } catch {
      useApp.getState().showToast(t('ip.clipDenied'));
    }
  };

  const changes = result ? result.added + result.comments + result.drawings + result.symbols : 0;
  const replacing = mode === 'replace' && !!result && 'removed' in result ? result : null;

  const replace = () => {
    if (!result || !games.current) return;
    const parsed = games.current.parsed;
    const { updateRep, showToast, undoLast } = useApp.getState();
    let done = result as ReplaceResult;
    updateRep(
      rep.id,
      (current) => {
        done = replaceWithGames(current, parsed, { keepProgress });
        return done.rep;
      },
      t('ip.undoReplace'),
    );
    const total = toMoves(done.alreadyHad + done.added);
    const parts = [plural(toMoves(done.added), 'ip.newMoves')];
    if (done.removed) parts.push(plural(toMoves(done.removed), 'ip.removedMoves'));
    showToast(t('ip.replaced', { c: count(total), n: total, parts: parts.join(', ') }), { label: t('tr.undo'), run: undoLast });
    onClose();
  };

  const add = () => {
    if (!result || !games.current) return;
    const parsed = games.current.parsed;
    const { updateRep, showToast, undoLast } = useApp.getState();
    // Merge into the repertoire as it is now, in case a sync brought changes in while this window was open.
    let done = result;
    updateRep(
      rep.id,
      (current) => {
        done = importGames(current, parsed, { conflicts });
        return done.rep;
      },
      t('ip.undoImport'),
    );
    const parts = [plural(toMoves(done.added), 'ip.moves')];
    if (done.comments) parts.push(plural(done.comments, 'ip.comments'));
    if (done.drawings) parts.push(plural(done.drawings, 'ip.drawings'));
    if (done.symbols) parts.push(plural(done.symbols, 'ip.symbols'));
    showToast(t('ip.added', { parts: parts.join(', ') }), { label: t('tr.undo'), run: undoLast });
    onClose();
  };

  const clashes = result ? result.alternatives + result.skippedConflicts : 0;
  const side = t(rep.side === 'white' ? 'ip.white' : 'ip.black');

  return (
    <Dialog title={t('ip.title', { name: rep.name })} onClose={onClose}>
      <div className="row wrap" role="radiogroup" aria-label={t('ip.modeAria')} style={{ gap: 6 }}>
        <span className={`chip ${mode === 'add' ? 'on' : ''}`} role="radio" aria-checked={mode === 'add'} tabIndex={0} onClick={() => setMode('add')} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setMode('add'))}>
          {t('ip.add')}
        </span>
        <span className={`chip ${mode === 'replace' ? 'on' : ''}`} role="radio" aria-checked={mode === 'replace'} tabIndex={0} onClick={() => setMode('replace')} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setMode('replace'))}>
          {t('ip.replace')}
        </span>
      </div>
      <div className="muted small">
        {mode === 'add' ? (
          t('ip.addHelp')
        ) : (
          t('ip.replaceHelp')
        )}
      </div>
      {mode === 'replace' && (
        <label className="row small" style={{ gap: 6, cursor: 'pointer' }}>
          <input type="checkbox" checked={keepProgress} onChange={(e) => setKeepProgress(e.target.checked)} />
          {t('ip.keepProgress')}
        </label>
      )}

      <div onDragOver={(e) => e.preventDefault()} onDrop={(e) => (e.preventDefault(), readFile(e.dataTransfer.files?.[0]))} className="stack" style={{ gap: 8 }}>
        {file ? (
          <div className="row file-chip">
            <Icon name="upload" size={15} />
            <b style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{file.name}</b>
            <span className="muted small">{file.size > 1048576 ? `${(file.size / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(file.size / 1024))} KB`}</span>
            <span className="spacer" />
            <button
              className="btn sm ghost"
              onClick={() => {
                setFile(null);
                setText('');
              }}
            >
              {t('ip.remove')}
            </button>
          </div>
        ) : (
          <textarea
            className="input"
            rows={6}
            autoFocus
            value={text}
            spellCheck={false}
            placeholder={t('ip.placeholder')}
            onChange={(e) => setText(e.target.value)}
          />
        )}
        <div className="row wrap">
          <label className="btn">
            <Icon name="upload" size={16} /> {t('ip.choose')}
            <input
              type="file"
              accept=".pgn,text/plain"
              hidden
              onChange={(e) => {
                readFile(e.target.files?.[0]);
                e.target.value = '';
              }}
            />
          </label>
          <button className="btn" onClick={paste}>
            <Icon name="copy" size={16} /> {t('ip.paste')}
          </button>
        </div>
      </div>

      {busy && <div className="muted small">{t('ip.reading')}</div>}
      {failure && <div className="notice error small">{failure}</div>}

      {replacing && !busy && result && result.found > 0 && (
        <>
          <div className="stat-row wrap">
            <div className="stat" title={t('ip.halfMoves', { c: count(replacing.alreadyHad + replacing.added) })}>
              <b>{count(toMoves(replacing.alreadyHad + replacing.added))}</b>
              <span>{t('ip.inFile')}</span>
            </div>
            <div className="stat" title={t('ip.halfMoves', { c: count(replacing.added) })}>
              <b>{count(toMoves(replacing.added))}</b>
              <span>{t('ip.new')}</span>
            </div>
            <div className="stat" title={t('ip.halfMoves', { c: count(replacing.removed) })}>
              <b style={{ color: replacing.removed ? 'var(--gap)' : undefined }}>{count(toMoves(replacing.removed))}</b>
              <span>{t('ip.removed')}</span>
            </div>
            {keepProgress && (
              <div className="stat" title={t('ip.keptTitle')}>
                <b>{count(replacing.keptProgress)}</b>
                <span>{t('ip.kept')}</span>
              </div>
            )}
          </div>
          <div className="small muted">
            {t('ip.readReplace', { c: count(result.games), n: result.games, side })}
          </div>
          {replacing.removed > 0 && (
            <div className="notice small">
              {t('ip.goes', {
                c: count(toMoves(replacing.removed)),
                n: toMoves(replacing.removed),
                learned: replacing.removedLearned ? plural(replacing.removedLearned, 'ip.goesLearned') : '',
              })}
            </div>
          )}
          {result.errors.length > 0 && (
            <div className="notice small">
              <b>{t('ip.goodToKnow')}</b>
              <ul style={{ margin: '4px 0 0', paddingLeft: 18 }}>
                {result.errors.slice(0, 5).map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}
      {mode === 'replace' && result && !busy && result.found === 0 && (
        <div className="notice error small">{t('ip.noMoves')}</div>
      )}

      {mode === 'add' && result && !busy && (
        <>
          <div className="stat-row wrap">
            <div className="stat" title={t('ip.halfMoves', { c: count(result.added) })}>
              <b>{count(toMoves(result.added))}</b>
              <span>{t('ip.newMovesLabel', { n: toMoves(result.added) })}</span>
            </div>
            <div className="stat">
              <b>{count(result.comments)}</b>
              <span>{t('ip.newComments', { n: result.comments })}</span>
            </div>
            <div className="stat" title={t('ip.drawnTitle')}>
              <b>{count(result.drawings)}</b>
              <span>{t('ip.arrows')}</span>
            </div>
            {result.symbols > 0 && (
              <div className="stat" title={t('ip.symbolsTitle')}>
                <b>{count(result.symbols)}</b>
                <span>{t('ip.symbolsLabel')}</span>
              </div>
            )}
            <div className="stat" title={t('ip.halfMoves', { c: count(result.alreadyHad) })}>
              <b>{count(toMoves(result.alreadyHad))}</b>
              <span>{t('ip.already')}</span>
            </div>
          </div>
          <div className="small muted">
            {t('ip.readAdd', { c: count(result.games), n: result.games, side })}
          </div>

          {clashes > 0 && (
            <div className="field">
              <label>{t('ip.clashLabel')}</label>
              <label className="radio">
                <input type="radio" name="conflicts" checked={conflicts === 'both'} onChange={() => setConflicts('both')} />
                <span>
                  {rich('ip.keepBoth', { c: count(clashes), n: clashes })}
                </span>
              </label>
              <label className="radio">
                <input type="radio" name="conflicts" checked={conflicts === 'keep-mine'} onChange={() => setConflicts('keep-mine')} />
                <span>
                  {rich('ip.keepMine')}
                </span>
              </label>
            </div>
          )}

          {result.found === 0 ? (
            <div className="notice error small">{t('ip.noMoves')}</div>
          ) : (
            changes === 0 && <div className="notice small">{t('ip.nothingNew')}</div>
          )}
          {result.errors.length > 0 && (
            <div className="notice small">
              <b>{t('ip.goodToKnow')}</b>
              <ul style={{ margin: '4px 0 0', paddingLeft: 18 }}>
                {result.errors.slice(0, 5).map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}

      <div className="row" style={{ justifyContent: 'flex-end' }}>
        <button className="btn ghost" onClick={onClose}>
          {t('tr.cancel')}
        </button>
        {mode === 'replace' ? (
          <button className={`btn ${replacing?.removed ? 'danger solid' : 'primary'}`} disabled={!replacing || busy || !result || result.found === 0} onClick={replace}>
            {replacing && result && result.found > 0 ? plural(toMoves(replacing.alreadyHad + replacing.added), 'ip.replaceWith') : t('ip.replaceBtn')}
          </button>
        ) : (
          <button className="btn primary" disabled={!result || busy || changes === 0} onClick={add}>
            {result && changes > 0 ? (result.added > 0 ? plural(toMoves(result.added), 'ip.addMoves') : t('ip.addComments')) : t('ip.addBtn')}
          </button>
        )}
      </div>
    </Dialog>
  );
}
