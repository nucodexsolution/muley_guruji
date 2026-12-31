import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Flame, Home, Sparkles, BookOpen, ShieldCheck,
  Users, ArrowRight, CheckCircle2
} from 'lucide-react';
import { apiGet } from '../api';
import { KalashIcon, HavanIcon, PadukaIcon, GaneshaIcon, ChakraIcon, LotusIcon } from '../components/VedicIcons';
import BookGurujiBanner from '../components/BookGurujiBanner';
import { useLanguage } from '../i18n/LanguageContext';

export default function HomePage() {
  const [calendarHighlights, setCalendarHighlights] = useState([]);
  const [rashis, setRashis] = useState([]);
  const { t, tRashi } = useLanguage();

  useEffect(() => {
    apiGet('/calendar/2027/1?locationId=1')
      .then((d) => setCalendarHighlights((d.entries || []).slice(0, 3)))
      .catch(() => {});
    apiGet('/rashis')
      .then((d) => setRashis((d.rashis || []).slice(0, 6)))
      .catch(() => {});
  }, []);

  const sacredCards = [
    { title: t.home.cardPuja, Icon: KalashIcon, to: '/puja-vidhi' },
    { title: t.home.cardYagna, Icon: HavanIcon, to: '/yadnya-havan' },
    { title: t.home.cardSamskara, Icon: PadukaIcon, to: '/puja-vidhi/vivah-sanskar' },
    { title: t.home.cardSpecial, Icon: GaneshaIcon, to: '/puja-vidhi/ganesh-puja-ganesh-sthapana' },
    { title: t.home.cardJyotish, Icon: ChakraIcon, to: '/jyotish' },
    { title: t.home.cardVastu, Icon: () => <Home size={32} color="#C59B27" />, to: '/vastu' },
  ];

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="hero-section">
        <div
          className="hero-bg-image"
          style={{ backgroundImage: `url('/images/home-hero-banner.png')` }}
          role="img"
          aria-label={t.brandName}
        />
        <div className="hero-bg-fade" />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="hero-content">
            <div className="hero-eyebrow">{t.home.eyebrow}</div>
            <div className="gold-divider" style={{ margin: '0.25rem auto 0.7rem' }}>
              <span style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--deep-text)' }}>{t.home.since}</span>
            </div>

            <h1 className="hero-title">
              {t.brandName}
              <span style={{ display: 'block', fontSize: '0.82em', fontWeight: 700 }}>({t.brandAlias})</span>
            </h1>

            <p style={{ fontSize: '1.15rem', color: 'var(--deep-text)', maxWidth: 480, margin: '0 auto 1rem' }}>
              {t.home.heroSubtitle1}<br />{t.home.heroSubtitle2}
            </p>

            <div className="hero-pillars">
              <Link to="/puja-vidhi" className="pillar-item">
                <span className="pillar-circle"><LotusIcon size={30} /></span>
                <span>{t.home.pillarKarmakand}</span>
              </Link>
              <Link to="/jyotish" className="pillar-item">
                <span className="pillar-circle"><ChakraIcon size={30} /></span>
                <span>{t.home.pillarJyotish}</span>
              </Link>
              <Link to="/vastu" className="pillar-item">
                <span className="pillar-circle"><Home size={26} color="#C59B27" /></span>
                <span>{t.home.pillarVastu}</span>
              </Link>
              <Link to="/yadnya-havan" className="pillar-item">
                <span className="pillar-circle"><Flame size={26} color="#C59B27" /></span>
                <span>{t.home.pillarYagnas}</span>
              </Link>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
              <Link to="/puja-vidhi" className="btn btn-primary">
                {t.home.exploreServices}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR SACRED SERVICES */}
      <section className="section">
        <div className="container">
          <div className="sacred-panel" style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: '2.25rem' }}>{t.home.sacredServicesTitle}</h2>
            <p style={{ color: 'var(--muted-text)', margin: '0.2rem 0 0' }}>
              {t.home.sacredServicesSub}
            </p>

            <div className="services-6-grid">
              {sacredCards.map(({ title, Icon, to }) => (
                <Link key={to + title} to={to} className="sacred-card">
                  <span className="sacred-card-icon">
                    <Icon size={34} />
                  </span>
                  <span style={{ fontWeight: 600, fontSize: '0.96rem', color: 'var(--deep-text)' }}>
                    {title}
                  </span>
                </Link>
              ))}
            </div>

            <div className="gold-divider" style={{ marginTop: '1.85rem', marginBottom: 0 }}>
              <Link to="/puja-vidhi" className="btn btn-primary">
                {t.home.viewAllServices}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT MULEY GURUJI */}
      <section className="section" style={{ paddingTop: '1rem' }}>
        <div className="container legacy-grid">
          <div className="temple-arch-frame">
            <img
              src="/images/about-section-image.png"
              alt="Traditional stone temple heritage in Nashik, Maharashtra"
            />
          </div>

          <div>
            <div className="hero-eyebrow" style={{ marginBottom: '0.25rem' }}>{t.home.aboutEyebrow}</div>
            <h2 style={{ fontSize: '2.15rem', marginBottom: '0.75rem' }}>
              {t.home.legacyTitle}
            </h2>
            <p style={{ color: 'var(--deep-text)', marginBottom: '1rem' }}>
              {t.home.legacyBody}
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.4rem', display: 'grid', gap: '0.55rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 500 }}>
                <CheckCircle2 size={18} color="#C59B27" /> {t.home.legacyPoint1}
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 500 }}>
                <CheckCircle2 size={18} color="#C59B27" /> {t.home.legacyPoint2}
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 500 }}>
                <CheckCircle2 size={18} color="#C59B27" /> {t.home.legacyPoint3}
              </li>
            </ul>
            <Link to="/about-guruji" className="btn btn-primary">
              {t.home.knowMore}
            </Link>
          </div>

          <div className="parchment-scroll">
            <div lang="sa" style={{ fontFamily: "'Noto Sans Devanagari', serif", fontSize: '1.38rem', fontWeight: 700, color: 'var(--maroon)', marginBottom: '0.75rem' }}>
              || धर्मो रक्षति रक्षितः ||
            </div>
            <p style={{ fontStyle: 'italic', margin: '0 0 0.75rem', color: 'var(--deep-text)', fontSize: '1rem' }}>
              {t.home.dharmaQuote}
            </p>
            <LotusIcon size={28} />
          </div>
        </div>

        {/* 4. FOUR TRUST PILLARS STRIP */}
        <div className="container" style={{ marginTop: '2.5rem' }}>
          <div className="trust-strip">
            <div className="trust-item">
              <ShieldCheck size={24} color="#C59B27" />
              <span>{t.home.trust1Title}<br /><small style={{ fontWeight: 400, color: 'var(--muted-text)' }}>{t.home.trust1Sub}</small></span>
            </div>
            <div className="trust-item">
              <Users size={24} color="#C59B27" />
              <span>{t.home.trust2Title}<br />{t.home.trust2Sub}</span>
            </div>
            <div className="trust-item">
              <BookOpen size={24} color="#C59B27" />
              <span>{t.home.trust3Title}<br /><small style={{ fontWeight: 400, color: 'var(--muted-text)' }}>{t.home.trust3Sub}</small></span>
            </div>
            <div className="trust-item">
              <Sparkles size={24} color="#C59B27" />
              <span>{t.home.trust4Title}<br />{t.home.trust4Sub}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. USEFUL CONTENT */}
      <section className="section section-ivory">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.6rem', margin: 0 }}>{t.home.calCardTitle}</h3>
                <Link to="/hindu-calendar/2027/1" style={{ color: 'var(--maroon)', fontWeight: 600, fontSize: '0.9rem' }}>
                  {t.home.openCal}
                </Link>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--muted-text)', marginTop: 0 }}>
                {t.home.calCardSub}
              </p>
              <div style={{ display: 'grid', gap: '0.65rem' }}>
                {calendarHighlights.map((item) => (
                  <Link
                    key={item.id}
                    to={`/hindu-calendar/2027/${item.month}`}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '0.65rem 0.85rem',
                      borderRadius: 10,
                      background: 'var(--bg-sandalwood)',
                      border: '1px solid var(--gold-soft)',
                    }}
                  >
                    <div>
                      <strong style={{ color: 'var(--maroon)' }}>{item.gregorian_date}</strong>
                      <div style={{ fontSize: '0.85rem' }}>{item.observance}</div>
                    </div>
                    <span className={`badge badge-${item.date_type}`}>{item.date_type}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.6rem', margin: 0 }}>{t.home.rashiCardTitle}</h3>
                <Link to="/jyotish" style={{ color: 'var(--maroon)', fontWeight: 600, fontSize: '0.9rem' }}>
                  {t.home.allRashis}
                </Link>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--muted-text)', marginTop: 0 }}>
                {t.home.rashiCardSub}
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.6rem' }}>
                {rashis.map((r) => (
                  <Link
                    key={r.slug}
                    to={`/jyotish/rashibhavishya/2027/${r.slug}`}
                    style={{
                      padding: '0.65rem',
                      borderRadius: 10,
                      background: 'var(--bg-sandalwood)',
                      border: '1px solid var(--gold-soft)',
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ fontWeight: 700, color: 'var(--maroon)' }}>{tRashi(r.slug, r.name)}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--muted-text)' }}>{r.english_name}</div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BOOK GURUJI BANNER */}
      <BookGurujiBanner />
    </div>
  );
}
