import { Component, type ErrorInfo, type ReactNode } from 'react';
import { t } from '../lib/i18n';

interface Props {
  children: ReactNode;
  onReset?: () => void;
}

/** Shows what went wrong instead of a blank page, with a way back. */
export class ErrorBoundary extends Component<Props, { error: Error | null }> {
  state = { error: null as Error | null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('App error', error, info.componentStack);
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    const details = `${error.name}: ${error.message}\n${(error.stack ?? '').split('\n').slice(0, 6).join('\n')}\n\n${navigator.userAgent}`;
    return (
      <div style={{ maxWidth: 640, margin: '40px auto' }} className="card card-pad stack">
        <h2>{t('eb.title')}</h2>
        <div className="muted">{t('eb.text')}</div>
        <pre className="small" style={{ whiteSpace: 'pre-wrap', background: 'var(--surface-2)', padding: 10, borderRadius: 8, overflow: 'auto' }}>
          {details}
        </pre>
        <div className="row wrap">
          <button
            className="btn primary"
            onClick={() => {
              this.setState({ error: null });
              this.props.onReset?.();
            }}
          >
            {t('eb.back')}
          </button>
          <button className="btn" onClick={() => location.reload()}>
            {t('eb.reload')}
          </button>
          <button className="btn ghost" onClick={() => navigator.clipboard?.writeText(details)}>
            {t('eb.copy')}
          </button>
        </div>
      </div>
    );
  }
}
