import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function BookGurujiBanner({ subtitle }) {
  const { t } = useLanguage();

  return (
    <section
      className="book-banner"
      style={{ backgroundImage: `url('/images/cta-banner-background.png')` }}
    >
      <div className="book-banner-overlay">
        <h2 style={{ fontSize: '2.45rem', marginBottom: '0.35rem' }}>{t.home.bookBannerTitle}</h2>
        <p style={{ fontSize: '1.08rem', margin: '0 0 1.25rem', color: 'var(--deep-text)' }}>
          {subtitle || t.home.bookBannerSub}
        </p>
        <Link to="/contact" className="btn btn-primary">
          {t.home.contactUs}
        </Link>
      </div>
    </section>
  );
}
