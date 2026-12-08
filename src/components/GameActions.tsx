import { useMemo, useState } from 'react';
import { isLearnable, moveNo } from '../lib/analysis';
import { lineFromSans } from '../lib/chess';
import { gameActions, makeDue, type Deviation } from '../lib/gameActions';
import { gameLabel, type PlayedGame } from '../lib/games';
import { useGames } from '../lib/gamesStore';
import { cardFromMoment } from '../lib/mistakes';
import { scopedRepsBoth, useScopeOf } from '../lib/repScope';
import { useApp } from '../lib/store';
import { Icon } from './Icon';
import { rich, t } from '../lib/i18n';
import type { Suggestion } from './GamesView';

const SHOWN = 3;

/** Opens a position in Build, in the repertoire that has it. */
function buildAt(sans: string[], repId?: string) {
  const line = lineFromSans(sans);
  if (!line) return;
  if (repId) useApp.getState().setActiveRep(repId);
  useApp.getState().openLine(line);
}

/** "8.Nxc6 instead of 8.Bxc6": what you decide about leaving your repertoire in a game. Shared by the game review. */
export function decideDeviation(d: Pick<Deviation, 'game' | 'ply' | 'key' | 'expected' | 'repId'>, choice: 'forgot' | 'deliberate') {
  const { updateRep, showToast } = useApp.getState();
  const { updateGame } = useGames.getState();
  const before = d.game.prepChoice;
  updateGame(d.game.id, (g) => ({ ...g, prepChoice: { ply: d.ply, choice, at: Date.now() } }));
  const undo = () => updateGame(d.game.id, (g) => ({ ...g, prepChoice: before }));
  if (choice === 'forgot' && d.repId) {
    updateRep(d.repId, (r) => makeDue(r, d.key, d.expected), t('ga.cardDue'), { undoable: false });
    showToast(t('ga.backToday', { moves: d.expected.join(' / ') }), { label: t('tr.undo'), run: undo });
  } else showToast(t('ga.noted'), { label: t('tr.undo'), run: undo });
}

/** The three answers to "you left your repertoire here". */
export function DeviationButtons({ d }: { d: Deviation }) {
  return (
    <div className="row wrap" style={{ gap: 6 }}>
      <button className="btn sm" onClick={() => decideDeviation(d, 'forgot')} title={t('ga.forgotTitle')}>
        {t('ga.forgot')}
      </button>
      <button className="btn sm" onClick={() => decideDeviation(d, 'deliberate')} title={t('ga.purposeTitle')}>
        {t('ga.purpose')}
      </button>
      <button className="btn sm ghost" onClick={() => buildAt(d.line, d.repId)} title={t('ga.changeTitle')}>
        <Icon name="board" size={14} /> {t('ga.change')}
      </button>
    </div>
  );
}

/**
 * What your games ask you to do, in one place: where you left your repertoire (forgot it, on purpose, or change it),
 * replies your opponents played that you have not prepared (most frequent first), and mistakes that can become cards.
 * Everything you deal with disappears from it.
 */
export function GameActions({
  games,
  profileId,
  suggestions,
  onChoose,
  empty,
}: {
  games: PlayedGame[];
  profileId: string;
  suggestions: Suggestion[];
  onChoose: () => void;
  /** Shown when there is nothing to do (otherwise nothing is shown). */
  empty?: React.ReactNode;
}) {
  const allReps = useApp((s) => s.data.repertoires);
  const profiles = useApp((s) => s.data.profiles);
  const scope = useScopeOf(profileId);
  const reps = useMemo(() => scopedRepsBoth(allReps, profileId, scope), [allReps, profileId, scope]);
  const actions = useMemo(() => gameActions(games, reps), [games, reps]);
  const [allDev, setAllDev] = useState(false);
  const [allPrep, setAllPrep] = useState(false);
  const learnable = suggestions.filter((s) => isLearnable(s.moment));
  const { deviations, toPrepare } = actions;

  if (!deviations.length && !toPrepare.length && !suggestions.length) return empty ? <>{empty}</> : null;

  const addLearnable = () => {
    const cards = learnable.map((s) => cardFromMoment(s.game, s.moment, s.game.analysis?.maiaRating ?? profiles.find((p) => p.id === s.game.profileId)?.rating));
    const added = useApp.getState().addMistakes(cards);
    useApp.getState().showToast(t('ga.added', { n: added }));
  };

  return (
    <div className="card card-pad stack game-actions" style={{ gap: 12 }}>
      <h3>{t('ga.title')}</h3>
      {deviations.length > 0 && (
        <section className="stack" style={{ gap: 8 }}>
          <b className="small">{t('ga.left', { n: deviations.length })}</b>
          {(allDev ? deviations : deviations.slice(0, SHOWN)).map((d) => (
            <div key={d.game.id} className="action-row stack">
              <div className="small">
                <b>
                  {moveNo(d.ply)}
                  {d.played}
                </b>{' '}
                {t('ga.instead', { moves: d.expected.map((e) => `${moveNo(d.ply)}${e}`).join(t('ga.or')) })}
                <span className="faint"> · {gameLabel(d.game)}</span>{' '}
                <a href="#" onClick={(e) => (e.preventDefault(), useApp.getState().openGame(d.game.id))}>
                  {t('ga.open')}
                </a>
              </div>
              <DeviationButtons d={d} />
            </div>
          ))}
          {deviations.length > SHOWN && (
            <button className="btn sm ghost" style={{ alignSelf: 'flex-start' }} onClick={() => setAllDev((x) => !x)}>
              {allDev ? t('ga.fewer') : t('ga.all', { n: deviations.length })}
            </button>
          )}
        </section>
      )}
      {toPrepare.length > 0 && (
        <section className="stack" style={{ gap: 8 }}>
          <b className="small">{t('ga.prepare', { n: toPrepare.length })}</b>
          {(allPrep ? toPrepare : toPrepare.slice(0, SHOWN)).map((u) => (
            <div key={`${u.key}|${u.played}`} className="action-row row wrap">
              <span className="small" style={{ flex: 1, minWidth: 180 }}>
                <b>
                  {moveNo(u.ply)}
                  {u.played}
                </b>{' '}
                <span className="muted">{t('ga.after', { moves: u.line.length ? lastMoves(u.line) : t('ga.start') })}</span>
                <span className="faint"> · {t('ga.games', { n: u.count })}</span>
              </span>
              <button className="btn sm" onClick={() => buildAt([...u.line, u.played], u.repId)} title={t('ga.prepTitle')}>
                <Icon name="board" size={14} /> {t('ga.prepBtn')}
              </button>
            </div>
          ))}
          {toPrepare.length > SHOWN && (
            <button className="btn sm ghost" style={{ alignSelf: 'flex-start' }} onClick={() => setAllPrep((x) => !x)}>
              {allPrep ? t('ga.fewer') : t('ga.all', { n: toPrepare.length })}
            </button>
          )}
        </section>
      )}
      {suggestions.length > 0 && (
        <section className="row wrap" style={{ gap: 8 }}>
          <span className="small" style={{ flex: 1, minWidth: 200 }}>
            {rich('ga.mistakes', { n: suggestions.length })}
            {learnable.length ? t('ga.learnable', { n: learnable.length }) : ''}.
          </span>
          {learnable.length > 0 && (
            <button className="btn sm primary" onClick={addLearnable} title={t('ga.learnTitle')}>
              <Icon name="plus" size={14} /> {t('ga.add', { n: learnable.length })}
            </button>
          )}
          <button className="btn sm" onClick={onChoose}>
            {t('ga.choose')}
          </button>
        </section>
      )}
    </div>
  );
}

/** "… 2.Nf3 Nc6 3.d4": the last moves before a position, for a short label. */
function lastMoves(line: string[]): string {
  const start = Math.max(0, line.length - 3);
  const parts = line.slice(start).map((san, k) => {
    const ply = start + k;
    return ply % 2 === 0 ? `${ply / 2 + 1}.${san}` : k === 0 ? `${Math.floor(ply / 2) + 1}…${san}` : san;
  });
  return (start > 0 ? '… ' : '') + parts.join(' ');
}
