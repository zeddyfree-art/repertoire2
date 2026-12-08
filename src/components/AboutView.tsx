import { APP_VERSION, CHANGELOG, feedbackHref } from '../lib/changelog';
import { useApp } from '../lib/store';
import { Fragment } from 'react';
import { Icon } from './Icon';
import { lang, rich, t, useLang } from '../lib/i18n';

const REPO = 'https://github.com/zeddyfree-art/repertoire2';

/** Why the app exists, what it does, how it works and how to make your own version. Also reachable before
 *  any player exists (from the first screen) and as a link: …/chess/#about. */
export function AboutView({ standalone = false }: { standalone?: boolean }) {
  useLang();
  const setView = useApp((s) => s.setView);
  const version = `${APP_VERSION} · ${__APP_COMMIT__ === 'local' ? t('ab.localBuild', { date: __BUILD_DATE__ }) : `${__BUILD_DATE__} · ${__APP_COMMIT__}`}`;

  return (
    <article className="about studio-about">
      {standalone && (
        <button className="btn ghost" onClick={() => setView('home')}>
          <Icon name="prev" size={16} /> {t('ab.back')}
        </button>
      )}

      <header className="about-head">
        <img className="studio-inline-brand" src={`${import.meta.env.BASE_URL}brand-transparent.svg`} alt="Repertoire 2" width="48" height="48" />
        <div>
          <h1>{t('ab.title')}</h1>
          <p className="muted">{t('ab.tagline')}</p>
        </div>
      </header>

      <div className="card">
      <section className="section">
        <h2>{t('ab.why')}</h2>
        <p>{t('ab.why1')}</p>
        <p>{t('ab.why2')}</p>
      </section>

      <section className="section">
        <h2>{t('ab.what')}</h2>
        <dl className="about-list">
          {(['build', 'tree', 'check', 'train', 'install', 'play', 'games'] as const).map((k) => (
            <Fragment key={k}>
              <dt>{t(`ab.${k}`)}</dt>
              <dd>{t(`ab.${k}D`)}</dd>
            </Fragment>
          ))}
        </dl>
      </section>

      <section className="section">
        <h2>{t('ab.how')}</h2>
        <ul>
          {(['ab.how1', 'ab.how2', 'ab.how3', 'ab.how4', 'ab.how5', 'ab.how6', 'ab.how7'] as const).map((k) => (
            <li key={k}>{rich(k)}</li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2>{t('ab.own')}</h2>
        <p>{t('ab.own1')}</p>
        <ol>
          <li>
            {rich('ab.step1', {
              repo: (
                <a href={REPO} target="_blank" rel="noreferrer">
                  {t('ab.repo')}
                </a>
              ),
            })}
          </li>
          <li>{rich('ab.step2', { url: <code>https://&lt;your-name&gt;.github.io/repertoire2/</code> })}</li>
          <li>{rich('ab.step3', { install: <code>npm install</code>, dev: <code>npm run dev</code> })}</li>
          <li>
            {rich('ab.step4', {
              guide: (
                <a href={`${REPO}/blob/HEAD/docs/google-drive-setup.md`} target="_blank" rel="noreferrer">
                  {t('ab.guide')}
                </a>
              ),
            })}
          </li>
        </ol>
        <p className="muted small">{t('ab.licence')}</p>
      </section>

      <section className="section">
        <h2>{t('ab.credits')}</h2>
        <p>{t('ab.creditsD')}</p>
      </section>

      <section className="section">
        <h2>{t('ab.new')}</h2>
        {lang() !== 'en-GB' && lang() !== 'en-US' && <p className="small faint">{t('ab.newNote')}</p>}
        {CHANGELOG.map((c) => (
          <div key={c.version} className="stack" style={{ gap: 4 }}>
            <b>
              {t('ab.version', { v: c.version })} <span className="faint small">· {c.date}</span>
            </b>
            <ul className="whats-new">
              {c.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="section">
        <h2>{t('ab.feedback')}</h2>
        <p>{t('ab.feedbackD')}</p>
        <div className="row wrap about-links">
          <a className="btn sm primary" href={feedbackHref()}>
            <Icon name="flag" size={14} /> {t('ab.send')}
          </a>
          <a className="btn sm" href={`${REPO}/issues`} target="_blank" rel="noreferrer">
            {t('ab.report')}
          </a>
          <a className="btn sm ghost" href={REPO} target="_blank" rel="noreferrer">
            <Icon name="external" size={14} /> {t('ab.source')}
          </a>
          <a className="btn sm ghost" href="privacy.html">
            {t('ab.privacy')}
          </a>
          <a className="btn sm ghost" href="terms.html">
            {t('ab.terms')}
          </a>
        </div>
        <p className="small faint">
          {t('ab.versionLabel')}{' '}
          {__APP_COMMIT__ === 'local' ? (
            version
          ) : (
            <a href={`${REPO}/commit/${__APP_COMMIT__}`} target="_blank" rel="noreferrer">
              {version}
            </a>
          )}
        </p>
      </section>
      </div>
    </article>
  );
}
