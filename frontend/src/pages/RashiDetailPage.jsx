import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ChevronRight, ShieldCheck } from 'lucide-react';
import { apiGet } from '../api';
import EnquiryForm from '../components/EnquiryForm';
import { useLanguage } from '../i18n/LanguageContext';

export default function RashiDetailPage() {
  const { year = '2027', rashi, month } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const { t, tRashi } = useLanguage();

  useEffect(() => {
    setError('');
    const qs = month ? `?month=${month}` : '';
    apiGet(`/rashibhavishya/${year}/${rashi}${qs}`)
      .then(setData)
      .catch((e) => setError(e.message));
  }, [year, rashi, month]);

  if (error) {
    return (
      <div className="section container">
        <div className="card">
          <h1>Rashi Not Found</h1>
          <p>{error}</p>
          <Link to="/jyotish" className="btn btn-primary">{t.home.allRashis}</Link>
        </div>
      </div>
    );
  }

  if (!data) return <div className="section container"><p>{t.services.loading}</p></div>;

  const { rashi: rashiInfo, annual, months, selectedMonth } = data;
  const activeEntry = selectedMonth || annual;
  const activeSections = activeEntry?.sections || {};
  const rashiDisplayName = tRashi(rashiInfo.slug, rashiInfo.name);

  return (
    <div>
      <section className="hero-section" style={{ minHeight: 280 }}>
        <div className="hero-bg-image" style={{ backgroundImage: `url('/images/jyotish-kundali-visual.png')`, backgroundPosition: 'right center' }} />
        <div className="hero-bg-fade" style={{ background: 'linear-gradient(90deg, rgba(251,246,238,0.94) 0%, rgba(251,246,238,0.85) 55%, rgba(251,246,238,0.35) 100%)' }} />
        <div className="container" style={{ position: 'relative', zIndex: 2, padding: '2.25rem 1rem' }}>
          <nav aria-label="Breadcrumb" style={{ fontSize: '0.85rem', color: 'var(--muted-text)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <Link to="/">{t.nav.home}</Link>
            <ChevronRight size={14} />
            <Link to="/jyotish">{t.jyotish.rashi2027Title} {year}</Link>
            <ChevronRight size={14} />
            <span style={{ fontWeight: 600, color: 'var(--maroon)' }}>{rashiDisplayName} ({rashiInfo.english_name})</span>
          </nav>
          <h1 className="hero-title" style={{ marginBottom: '0.35rem' }}>{t.nav.jyotish} — {rashiDisplayName} ({rashiInfo.english_name})</h1>
          <p style={{ margin: 0, color: 'var(--deep-text)' }}>{selectedMonth ? `${t.months[selectedMonth.month - 1]} ${year}` : `${t.jyotish.annual} ${year}`} • {rashiInfo.element} • {rashiInfo.ruling_planet}</p>
        </div>
      </section>

      <div className="section">
        <div className="container">
          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
              <div style={{ fontSize: '0.85rem', color: 'var(--muted-text)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <ShieldCheck size={15} color="#C59B27" />
                {t.detail.reviewedBy} {activeEntry?.author_reviewer || t.brandName} • {t.jyotish.disclaimer}
              </div>
              <a href="#jyotish-enquire" className="btn btn-primary">{t.jyotish.seekGuidance}</a>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '1rem' }}>
              <button
                type="button"
                onClick={() => navigate(`/jyotish/rashibhavishya/${year}/${rashi}`)}
                className={`btn ${!month ? 'btn-primary' : 'btn-secondary'}`}
                style={{ minHeight: 36, padding: '0.25rem 0.9rem', fontSize: '0.84rem' }}
              >
                {t.jyotish.annual} {year}
              </button>
              {months.map((m) => (
                <button
                  key={m.month}
                  type="button"
                  onClick={() => navigate(`/jyotish/rashibhavishya/${year}/${rashi}/${m.month}`)}
                  className={`btn ${Number(month) === m.month ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ minHeight: 36, padding: '0.25rem 0.85rem', fontSize: '0.84rem' }}
                >
                  {t.months[m.month - 1].slice(0, 4)}
                </button>
              ))}
            </div>
          </div>

          <div className="detail-sidebar-layout">
            <aside className="detail-sticky" style={{ display: 'grid', gap: '1.25rem' }}>
              <div className="sidebar-menu-card">
                <h2 style={{ fontSize: '1.35rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--gold-soft)', marginBottom: '0.65rem' }}>
                  {t.jyotish.servicesTitle}
                </h2>
                <div style={{ display: 'grid', gap: '0.2rem' }}>
                  <Link to="/jyotish" className="sidebar-menu-link active">{t.nav.rashi2027}</Link>
                  <Link to="/hindu-calendar/2027/1" className="sidebar-menu-link">{t.nav.calendar2027}</Link>
                  <Link to="/puja-vidhi/navagraha-shanti-puja" className="sidebar-menu-link">{t.services.tabGraha}</Link>
                  <Link to="/contact" className="sidebar-menu-link">{t.nav.contact}</Link>
                </div>
              </div>
            </aside>

            <div style={{ display: 'grid', gap: '1rem' }}>
              {Object.entries(activeSections).map(([key, val]) => (
                <section key={key} className="card">
                  <h2 style={{ fontSize: '1.45rem', textTransform: 'capitalize' }}>
                    {key.replace(/_/g, ' ')}
                  </h2>
                  <p style={{ marginBottom: 0 }}>{val}</p>
                </section>
              ))}

              <div id="jyotish-enquire" style={{ marginTop: '0.5rem' }}>
                <EnquiryForm
                  defaultService={`${t.nav.jyotish} (${rashiDisplayName} ${year})`}
                  sourcePage={`/jyotish/rashibhavishya/${year}/${rashi}`}
                  ctaLabel={t.jyotish.getGuidance}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
