import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { apiGet } from '../api';
import BookGurujiBanner from '../components/BookGurujiBanner';
import { KalashIcon, HavanIcon, PadukaIcon, GaneshaIcon, ChakraIcon, LotusIcon } from '../components/VedicIcons';
import { useLanguage } from '../i18n/LanguageContext';

const YADNYA_TAGS = {
  'maha-mrityunjaya-havan': ['Health & Longevity', 'Healing'],
  'navagraha-havan': ['Planetary Harmony', 'Obstacles'],
  'rudra-yadnya': ['Inner Peace', 'Prosperity'],
  'vastu-shanti-havan': ['Home Blessings', 'New Premises'],
  'chandi-havan': ['Protection', 'Victory'],
  'ganapati-havan': ['Wisdom', 'Auspicious Start'],
  'lakshmi-narayan-yadnya': ['Wealth & Abundance', 'Business'],
  'ayushya-havan': ['Family Blessings', 'Longevity'],
  'navchandi-yadnya': ['Negative Energy Removal', 'Shielding'],
};

export default function ServicesPage({ category = 'puja-vidhi' }) {
  const [services, setServices] = useState([]);
  const [activeTab, setActiveTab] = useState('all');
  const [loading, setLoading] = useState(true);
  const { t, tService } = useLanguage();

  useEffect(() => {
    setLoading(true);
    apiGet(`/services?category=${encodeURIComponent(category)}`)
      .then((d) => setServices(d.services || []))
      .finally(() => setLoading(false));
  }, [category]);

  const isYadnya = category === 'yadnya-havan';
  const icons = [KalashIcon, GaneshaIcon, PadukaIcon, HavanIcon, ChakraIcon, LotusIcon];

  const PUJA_TABS = [
    { key: 'all', label: t.services.tabAll },
    { key: 'daily', label: t.services.tabDaily },
    { key: 'samskara', label: t.services.tabSamskara },
    { key: 'special', label: t.services.tabSpecial },
    { key: 'graha', label: t.services.tabGraha },
  ];

  const filtered = services.filter((s) => {
    if (isYadnya || activeTab === 'all') return true;
    const title = s.title.toLowerCase();
    if (activeTab === 'samskara') return title.includes('sanskar');
    if (activeTab === 'graha') return title.includes('navagraha') || title.includes('vastu') || title.includes('rudra');
    if (activeTab === 'special') return title.includes('griha') || title.includes('bhoomi') || title.includes('lakshmi');
    return title.includes('ganesh') || title.includes('satyanarayan');
  });

  if (isYadnya) {
    return (
      <div>
        <section className="hero-section" style={{ minHeight: 430 }}>
          <div
            className="hero-bg-image"
            style={{ backgroundImage: `url('/images/yagnas-sacred-fire.png')`, backgroundPosition: 'center right' }}
            role="img"
            aria-label={t.services.yadnyaTitle}
          />
          <div className="hero-bg-fade" />
          <div className="container" style={{ position: 'relative', zIndex: 2 }}>
            <div className="hero-content" style={{ maxWidth: 580, textAlign: 'left' }}>
              <div className="hero-eyebrow">{t.services.yadnyaEyebrow}</div>
              <div className="gold-divider" style={{ justifyContent: 'flex-start', margin: '0.2rem 0 0.65rem' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{t.home.since}</span>
              </div>
              <h1 style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.1rem)', marginBottom: '0.75rem' }}>
                {t.services.yadnyaTitle}
              </h1>
              <p style={{ maxWidth: 520, margin: '0 0 1.5rem', color: 'var(--deep-text)' }}>
                {t.services.yadnyaSubtitle}
              </p>
              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                <Link to="/hindu-calendar/2027/1" className="btn btn-primary">{t.services.consultMuhurat}</Link>
                <a href="#yadnya-grid" className="btn btn-secondary">{t.services.explore9Yagnas}</a>
              </div>
            </div>
          </div>
        </section>

        <section id="yadnya-grid" className="section">
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
              <h2 style={{ fontSize: '2.15rem' }}>{t.services.fireOfferings}</h2>
              <p style={{ color: 'var(--muted-text)', margin: 0 }}>
                {t.services.fireOfferingsSub}
              </p>
            </div>

            {loading ? (
              <p style={{ textAlign: 'center' }}>{t.services.loading}</p>
            ) : (
              <div className="grid-3">
                {filtered.map((s, idx) => {
                  const Icon = icons[idx % icons.length];
                  const tags = YADNYA_TAGS[s.slug] || ['Vedic Fire Ritual', 'Shastric Vidhi'];
                  const tr = tService(s.slug, s.title, s.short_description);
                  return (
                    <article key={s.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '1.25rem' }}>
                      <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                        <span className="sacred-card-icon" style={{ width: 52, height: 52, flexShrink: 0 }}>
                          <Icon size={30} />
                        </span>
                        <div>
                          <h3 style={{ fontSize: '1.3rem', marginBottom: '0.25rem' }}>{tr.title}</h3>
                          <p style={{ fontSize: '0.86rem', color: 'var(--muted-text)', margin: '0 0 0.65rem' }}>{tr.desc}</p>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '0.75rem' }}>
                            {tags.map((tag) => (
                              <span key={tag} className="duration-pill">{tag}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <Link to={`/yadnya-havan/${s.slug}`} className="btn btn-secondary" style={{ minHeight: 36, padding: '0.25rem 0.9rem', fontSize: '0.84rem', alignSelf: 'center' }}>
                        {t.services.bookThisYagna}
                      </Link>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        <section className="section" style={{ paddingTop: '0.5rem' }}>
          <div className="container" style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: '2.05rem' }}>{t.services.processTitle}</h2>
            <p style={{ color: 'var(--muted-text)', marginBottom: '2rem' }}>
              {t.services.processSub}
            </p>
            <div className="grid-4">
              {[
                { n: '01', title: t.services.s1Title, desc: t.services.s1Desc },
                { n: '02', title: t.services.s2Title, desc: t.services.s2Desc },
                { n: '03', title: t.services.s3Title, desc: t.services.s3Desc },
                { n: '04', title: t.services.s4Title, desc: t.services.s4Desc },
              ].map((st) => (
                <div key={st.n}>
                  <div className="step-badge-circle">
                    <span>{t.services.stepLabel}<br />{st.n}</span>
                  </div>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.3rem' }}>{st.title}</h3>
                  <p style={{ fontSize: '0.86rem', color: 'var(--muted-text)', margin: 0 }}>{st.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <BookGurujiBanner />
      </div>
    );
  }

  return (
    <div>
      <section className="hero-section" style={{ minHeight: 410 }}>
        <div
          className="hero-bg-image"
          style={{
            backgroundImage: `url('/images/puja-vidhis-header-bg.png')`,
            backgroundPosition: 'center',
            transform: 'scaleX(-1)',
          }}
          role="img"
          aria-label={t.services.pujaTitle}
        />
        <div className="hero-bg-fade" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="hero-content" style={{ maxWidth: 580, textAlign: 'left' }}>
            <div style={{ fontSize: '0.86rem', color: 'var(--muted-text)', marginBottom: '0.6rem' }}>
              <Link to="/">{t.nav.home}</Link> / <span style={{ color: 'var(--maroon)', fontWeight: 600 }}>{t.services.pujaBreadcrumb}</span>
            </div>
            <h1 style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.1rem)', marginBottom: '0.6rem' }}>
              {t.services.pujaTitle}
            </h1>
            <p style={{ fontSize: '1.05rem', color: 'var(--deep-text)', marginBottom: '1.15rem', maxWidth: 520 }}>
              {t.services.pujaSubtitle}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span className="duration-pill">{t.services.pill12}</span>
              <span className="duration-pill">{t.services.pill16}</span>
              <span className="duration-pill">{t.services.pillVedic}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="pill-tabs" role="tablist" aria-label="Filter Puja Vidhis">
            {PUJA_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.key}
                className={`pill-tab ${activeTab === tab.key ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {loading ? (
            <p style={{ textAlign: 'center' }}>{t.services.loading}</p>
          ) : (
            <div className="grid-3">
              {filtered.map((s, idx) => {
                const Icon = icons[idx % icons.length];
                const tr = tService(s.slug, s.title, s.short_description);
                return (
                  <article key={s.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '1.25rem' }}>
                    <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                      <span className="sacred-card-icon" style={{ width: 52, height: 52, flexShrink: 0 }}>
                        <Icon size={30} />
                      </span>
                      <div>
                        <h2 style={{ fontSize: '1.3rem', marginBottom: '0.25rem' }}>{tr.title}</h2>
                        <p style={{ fontSize: '0.86rem', color: 'var(--muted-text)', margin: 0 }}>{tr.desc}</p>
                      </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(197,155,39,0.2)' }}>
                      <Link to={`/puja-vidhi/${s.slug}`} style={{ color: 'var(--maroon)', fontWeight: 600, fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                        {t.services.inquireBook} <ArrowRight size={14} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          <div className="ornate-box" style={{ marginTop: '2.5rem', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.2rem' }}>{t.services.guidanceTitle}</h2>
            <p style={{ color: 'var(--muted-text)', margin: '0 0 1.5rem' }}>
              {t.services.guidanceSub}
            </p>
            <div className="grid-4" style={{ textAlign: 'left' }}>
              {[
                { title: t.services.g1Title, desc: t.services.g1Desc },
                { title: t.services.g2Title, desc: t.services.g2Desc },
                { title: t.services.g3Title, desc: t.services.g3Desc },
                { title: t.services.g4Title, desc: t.services.g4Desc },
              ].map((g) => (
                <div key={g.title} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                  <CheckCircle2 size={18} color="#C59B27" style={{ flexShrink: 0, marginTop: 3 }} />
                  <div>
                    <strong style={{ color: 'var(--maroon)', display: 'block', fontSize: '0.95rem' }}>{g.title}</strong>
                    <span style={{ fontSize: '0.84rem', color: 'var(--muted-text)' }}>{g.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <BookGurujiBanner />
    </div>
  );
}
