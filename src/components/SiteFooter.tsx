'use client';

import React from 'react';
import { useI18n } from '@/lib/i18n';
import HelpFeedback from './HelpFeedback';

export default function SiteFooter() {
  const { t } = useI18n();
  const [attributionPrefix, attributionLink, attributionSuffix] = t('footer.attribution').split(
    /<link>(.*?)<\/link>/
  );

  return (
    <footer className="site-footer">
      <div className="container">
        <p className="footer-line">
          <span>{t('footer.copyright', { year: new Date().getFullYear() })}</span>
          <span className="footer-sep" aria-hidden="true">|</span>
          <span>{t('footer.brand')}</span>
          <span className="footer-sep" aria-hidden="true">·</span>
          <span>
            {attributionPrefix}
            <a
              href="https://webjamin.ch"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-attribution-link"
            >
              {attributionLink}
            </a>
            {attributionSuffix}
          </span>
        </p>
        <p style={{ marginTop: '0.4rem', fontSize: '0.78rem' }}>{t('footer.tagline')}</p>
        <div className="footer-actions">
          <HelpFeedback />
        </div>
      </div>
    </footer>
  );
}
