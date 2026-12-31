import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Calendar, CheckSquare, ChevronDown, ChevronRight, ArrowRight, ShieldCheck, Sparkles, Flame } from 'lucide-react';
import { apiGet } from '../api';
import EnquiryForm from '../components/EnquiryForm';
import { useLanguage } from '../i18n/LanguageContext';

export default function RitualDetailPage({ category = 'puja-vidhi' }) {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [sidebarList, setSidebarList] = useState([]);
  const [error, setError] = useState('');
  const [openFaq, setOpenFaq] = useState(0);
  const { t, tService } = useLanguage();

  useEffect(() => {
    setError('');
    apiGet(`/services/${slug}`)
      .then(setData)
      .catch((e) => setError(e.message));
    apiGet(`/services?category=${encodeURIComponent(category)}`)
      .then((d) => setSidebarList(d.services || []))
      .catch(() => {});
  }, [slug, category]);

  if (error) {
    return (
      <div className="section container">
        <div className="card">
          <h1>Ritual Not Found</h1>
          <p>{error}</p>
          <Link to={`/${category}`} className="btn btn-primary">{t.nav.allPujas}</Link>
        </div>
      </div>
    );
  }

  if (!data) {
    return <div className="section container"><p>{t.services.loading}</p></div>;
  }

  const { service, related } = data;
  const tr = tService(service.slug, service.title, service.short_description);
  const catLabel = category === 'yadnya-havan' ? t.nav.yagnasHavans : category === 'vastu' ? t.nav.vastu : t.nav.pujaVidhis;
  const sidebarTitle = category === 'yadnya-havan' ? t.detail.ourYadnyas : category === 'vastu' ? t.detail.ourVastu : t.detail.ourPujaServices;
  const BulletIcon = category === 'yadnya-havan' ? Flame : Sparkles;

  const heroBg =
    category === 'yadnya-havan'
      ? '/images/yagnas-sacred-fire.png'
      : category === 'vastu'
      ? '/images/vastu-shastra-hero.png'
      : '/images/puja-samagri-thali.png';

  return (
    <div>
      <section className="hero-section" style={{ minHeight: 340 }}>
        <div className="hero-bg-image" style={{ backgroundImage: `url('${heroBg}')` }} role="img" aria-label={tr.title} />
        <div className="hero-bg-fade" style={{ background: 'linear-gradient(90deg, rgba(251,246,238,0.94) 0%, rgba(251,246,238,0.85) 55%, rgba(251,246,238,0.35) 100%)' }} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="hero-content" style={{ maxWidth: 620, textAlign: 'left' }}>
            <nav aria-label="Breadcrumb" style={{ fontSize: '0.85rem', color: 'var(--muted-text)', marginBottom: '0.65rem', display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
              <Link to="/">{t.nav.home}</Link>
              <ChevronRight size={14} />
              <Link to={`/${category}`}>{catLabel}</Link>
              <ChevronRight size={14} />
              <span style={{ fontWeight: 600, color: 'var(--maroon)' }}>{tr.title}</span>
            </nav>
            <h1 className="hero-title" style={{ marginBottom: '0.5rem' }}>{tr.title}</h1>
            <p style={{ color: 'var(--deep-text)', marginBottom: '1.25rem' }}>{tr.desc}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <a href="#enquire" className="btn btn-primary">{t.detail.enquirePuja}</a>
              <Link to="/hindu-calendar/2027/1" className="btn btn-secondary">
                <Calendar size={16} /> {t.detail.checkMuhurta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="section">
        <div className="container detail-sidebar-layout">
          <aside className="detail-sticky" style={{ display: 'grid', gap: '1.25rem' }}>
            <div className="sidebar-menu-card">
              <h2 style={{ fontSize: '1.35rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--gold-soft)', marginBottom: '0.65rem' }}>
                {sidebarTitle}
              </h2>
              <div style={{ display: 'grid', gap: '0.2rem' }}>
                {sidebarList.map((item) => {
                  const itemTr = tService(item.slug, item.title, item.short_description);
                  return (
                    <Link
                      key={item.slug}
                      to={`/${category}/${item.slug}`}
                      className={`sidebar-menu-link ${item.slug === slug ? 'active' : ''}`}
                    >
                      <BulletIcon size={14} color="#C59B27" style={{ flexShrink: 0 }} />
                      <span>{itemTr.title}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            {service.last_reviewed && (
              <div className="card" style={{ padding: '1rem', fontSize: '0.82rem', color: 'var(--muted-text)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600, color: 'var(--maroon)', marginBottom: '0.25rem' }}>
                  <ShieldCheck size={15} color="#C59B27" /> {t.detail.verifiedGuidance}
                </div>
                {t.detail.reviewedBy} {service.reviewer_name || t.brandName}<br />
                {t.detail.lastReviewed}: {service.last_reviewed}
              </div>
            )}
          </aside>

          <div style={{ display: 'grid', gap: '1.25rem' }}>
            <section className="card">
              <h2 style={{ fontSize: '1.55rem' }}>{t.detail.overviewTitle}</h2>
              <p style={{ marginBottom: 0 }}>{service.overview}</p>
            </section>

            <section className="card">
              <h2 style={{ fontSize: '1.55rem' }}>{t.detail.whyWhenTitle}</h2>
              <p><strong>{t.detail.significance}</strong> {service.why_performed}</p>
              <p style={{ marginBottom: 0 }}><strong>{t.detail.occasions}</strong> {service.when_performed}</p>
            </section>

            <section className="card">
              <h2 style={{ fontSize: '1.55rem' }}>{t.detail.vidhiTitle}</h2>
              <div style={{ display: 'grid', gap: '0.75rem', marginTop: '0.75rem' }}>
                {(service.vidhi_steps || []).map((st) => (
                  <div key={st.step} style={{ padding: '0.85rem 1rem', borderRadius: 10, background: 'var(--bg-sandalwood)', border: '1px solid var(--gold-soft)' }}>
                    <strong style={{ color: 'var(--maroon)' }}>{t.services.stepLabel} {st.step}: {st.title}</strong>
                    <div style={{ fontSize: '0.93rem', marginTop: '0.2rem' }}>{st.description}</div>
                  </div>
                ))}
              </div>
            </section>

            <section className="card">
              <h2 style={{ fontSize: '1.55rem' }}>{t.detail.samagriTitle}</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginTop: '0.75rem' }}>
                {(service.samagri || []).map((grp) => (
                  <div key={grp.category} style={{ padding: '1rem', borderRadius: 10, background: 'var(--bg-sandalwood)', border: '1px solid var(--gold-soft)' }}>
                    <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>{grp.category}</h3>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.4rem', fontSize: '0.9rem' }}>
                      {(grp.items || []).map((item) => (
                        <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                          <CheckSquare size={15} color="#C59B27" /> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section className="card">
              <h2 style={{ fontSize: '1.55rem' }}>{t.detail.mantrasTitle}</h2>
              {(service.mantras || []).map((m, idx) => (
                <div key={idx} style={{ padding: '1rem', borderRadius: 10, background: '#FBF0D9', border: '1px solid var(--gold)', marginBottom: '1rem' }}>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--maroon)' }}>{m.title}</div>
                  <div lang="sa" style={{ fontFamily: "'Noto Sans Devanagari', serif", fontSize: '1.25rem', fontWeight: 700, margin: '0.35rem 0' }}>{m.sanskrit}</div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--muted-text)' }}>{m.meaning}</div>
                </div>
              ))}
              <p style={{ marginBottom: 0 }}><strong>{t.detail.prepNote}</strong> {service.guruji_guidance}</p>
            </section>

            <section className="card">
              <h2 style={{ fontSize: '1.55rem' }}>{t.detail.faqTitle}</h2>
              <div style={{ display: 'grid', gap: '0.65rem', marginTop: '0.75rem' }}>
                {(service.faqs || []).map((f, i) => (
                  <div key={i} style={{ border: '1px solid var(--gold-soft)', borderRadius: 10, overflow: 'hidden' }}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                      style={{
                        width: '100%', textAlign: 'left', padding: '0.85rem 1rem',
                        background: 'var(--bg-sandalwood)', border: 'none', cursor: 'pointer',
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 600,
                      }}
                    >
                      <span>{f.q}</span>
                      <ChevronDown size={16} style={{ transform: openFaq === i ? 'rotate(180deg)' : 'none', transition: '0.2s' }} />
                    </button>
                    {openFaq === i && (
                      <div style={{ padding: '0.85rem 1rem', fontSize: '0.93rem', background: '#FFFFFF' }}>{f.a}</div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {related && related.length > 0 && (
              <section>
                <h2 style={{ fontSize: '1.55rem', marginBottom: '0.75rem' }}>{t.detail.relatedTitle}</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '1rem' }}>
                  {related.map((rel) => {
                    const relTr = tService(rel.slug, rel.title, rel.short_description);
                    return (
                      <Link key={rel.slug} to={`/${rel.category_slug}/${rel.slug}`} className="card">
                        <strong style={{ color: 'var(--maroon)' }}>{relTr.title}</strong>
                        <p style={{ fontSize: '0.85rem', color: 'var(--muted-text)', margin: '0.35rem 0 0' }}>{relTr.desc}</p>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.6rem', fontSize: '0.85rem', fontWeight: 600, color: 'var(--saffron)' }}>
                          {t.detail.explore} <ArrowRight size={14} />
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </section>
            )}

            <div id="enquire">
              <EnquiryForm
                defaultService={tr.title}
                sourcePage={`/${category}/${service.slug}`}
                ctaLabel={t.detail.enquirePuja}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
