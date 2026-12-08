import { formatLine } from '../lib/chess';
import { Icon } from './Icon';
import { rich, t } from '../lib/i18n';

/** The book line and the author's text of a position from your own course, shown after you have played it. */
export function CourseNotes({ title, source, fen, sans, notes, open = true }: { title: string; source: string; fen: string; sans: string[]; notes: string[]; open?: boolean }) {
  const parts = fen.split(' ');
  const startPly = (Math.max(1, Number(parts[5]) || 1) - 1) * 2 + (parts[1] === 'b' ? 1 : 0);
  return (
    <details className="course-notes" open={open}>
      <summary>
        <Icon name="comment" size={14} /> {rich('cn.from', { title })}
      </summary>
      <div className="small muted">{source}</div>
      {sans.length > 0 && <div className="course-line">{formatLine(sans, startPly)}</div>}
      {notes.length > 0 && (
        <div className="stack" style={{ gap: 6 }}>
          {notes.map((n, i) => (
            <p key={i} className="small" style={{ margin: 0, lineHeight: 1.5 }}>
              {n}
            </p>
          ))}
        </div>
      )}
      <div className="small">
        <a href={`https://lichess.org/analysis/standard/${fen.replace(/ /g, '_')}`} target="_blank" rel="noopener noreferrer">
          <Icon name="external" size={12} /> {t('cn.lichess')}
        </a>
      </div>
    </details>
  );
}
