import { feedbackHref } from '../lib/changelog';
import { t, useLang } from '../lib/i18n';

/** Legal and project links, shown under every screen. Relative links: the app lives in a sub-folder on GitHub Pages. */
export function Footer({ className = 'site-footer' }: { className?: string }) {
  useLang();
  return (
    <footer className={className}>
      <a href={feedbackHref()} className="feedback-link">
        {t('footer.feedback')}
      </a>
      <a href="#about">{t('footer.about')}</a>
      <a href="privacy.html">{t('footer.privacy')}</a>
      <a href="terms.html">{t('footer.terms')}</a>
      <a href="https://github.com/zeddyfree-art/repertoire2" target="_blank" rel="noreferrer">
        {t('footer.source')}
      </a>
      <a href="https://github.com/zeddyfree-art/repertoire2/issues" target="_blank" rel="noreferrer">
        {t('footer.problem')}
      </a>
    </footer>
  );
}
