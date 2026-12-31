import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Calendar, CheckSquare, ChevronDown, ChevronRight, ArrowRight, ShieldCheck, Sparkles, Flame } from 'lucide-react';
import { apiGet } from '../api';
import EnquiryForm from '../components/EnquiryForm';

export default function RitualDetailPage({ category = 'puja-vidhi' }) {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [sidebarList, setSidebarList] = useState([]);
  const [error, setError] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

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
          <Link to={`/${category}`} className="btn btn-primary">Back to Directory</Link>
        </div>
      </div>
    );
  }

  if (!data) {
    return <div className="section container"><p>Loading ritual details...</p></div>;
  }

  const { service, related } = data;
  const catLabel = category === 'yadnya-havan' ? 'Yadnya & Havan' : category === 'vastu' ? 'Vastu' : 'Puja & Vidhi';
  const sidebarTitle = category === 'yadnya-havan' ? 'Our Yadnyas & Havan' : category === 'vastu' ? 'Vastu Services' : 'Our Puja Services';
  const BulletIcon = category === 'yadnya-havan' ? Flame : Sparkles;

  const heroBg =
    category === 'yadnya-havan'
      ? '/images/yagnas-sacred-fire.png'
      : category === 'vastu'
      ? '/images/vastu-shastra-hero.png'
      : '/images/puja-samagri-thali.png';

  return (
    <div>
      {/* Full-bleed Background Hero */}
      <section className="hero-section" style={{ minHeight: 340 }}>
        <div className="hero-bg-image" style={{ backgroundImage: `url('${heroBg}')` }} role="img" aria-label={service.title} />
        <div className="hero-bg-fade" style={{ background: 'linear-gradient(90deg, rgba(251,246,238,0.94) 0%, rgba(251,246,238,0.85) 55%, rgba(251,246,238,0.35) 100%)' }} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="hero-content" style={{ maxWidth: 620, textAlign: 'left' }}>
            <nav aria-label="Breadcrumb" style={{ fontSize: '0.85rem', color: 'var(--muted-text)', marginBottom: '0.65rem', display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
              <Link to="/">Home</Link>
              <ChevronRight size={14} />
              <Link to={`/${category}`}>{catLabel}</Link>
              <ChevronRight size={14} />
              <span style={{ fontWeight: 600, color: 'var(--maroon)' }}>{service.title}</span>
            </nav>
            <h1 className="hero-title" style={{ marginBottom: '0.5rem' }}>{service.title}</h1>
            <p style={{ color: 'var(--deep-text)', marginBottom: '1.25rem' }}>{service.short_description}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <a href="#enquire" className="btn btn-primary">Enquire for this Puja →</a>
              <Link to="/hindu-calendar/2027/1" className="btn btn-secondary">
                <Calendar size={16} /> Check Muhurta Calendar
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="section">
        <div className="container detail-sidebar-layout">
          {/* Left Sidebar matching Panel 2 & Panel 6 */}
          <aside className="detail-sticky" style={{ display: 'grid', gap: '1.25rem' }}>
            <div className="sidebar-menu-card">
              <h2 style={{ fontSize: '1.35rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--gold-soft)', marginBottom: '0.65rem' }}>
                {sidebarTitle}
              </h2>
              <div style={{ display: 'grid', gap: '0.2rem' }}>
                {sidebarList.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/${category}/${item.slug}`}
                    className={`sidebar-menu-link ${item.slug === slug ? 'active' : ''}`}
                  >
                    <BulletIcon size={14} color="#C59B27" style={{ flexShrink: 0 }} />
                    <span>{item.title}</span>
                  </Link>
                ))}
              </div>
            </div>

            {service.last_reviewed && (
              <div className="card" style={{ padding: '1rem', fontSize: '0.82rem', color: 'var(--muted-text)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600, color: 'var(--maroon)', marginBottom: '0.25rem' }}>
                  <ShieldCheck size={15} color="#C59B27" /> Verified Guidance
                </div>
                Reviewed by {service.reviewer_name || 'Purohit Mukund Muley'}<br />
                Last reviewed: {service.last_reviewed}
              </div>
            )}
          </aside>

          {/* Right Main Content */}
          <div style={{ display: 'grid', gap: '1.25rem' }}>
            <section className="card">
              <h2 style={{ fontSize: '1.55rem' }}>Overview &amp; Religious Context</h2>
              <p style={{ marginBottom: 0 }}>{service.overview}</p>
            </section>

            <section className="card">
              <h2 style={{ fontSize: '1.55rem' }}>Why &amp; When Performed</h2>
              <p><strong>Significance:</strong> {service.why_performed}</p>
              <p style={{ marginBottom: 0 }}><strong>Suitable Occasions:</strong> {service.when_performed}</p>
            </section>

            <section className="card">
              <h2 style={{ fontSize: '1.55rem' }}>Step-by-Step Vidhi</h2>
              <div style={{ display: 'grid', gap: '0.75rem', marginTop: '0.75rem' }}>
                {(service.vidhi_steps || []).map((st) => (
                  <div key={st.step} style={{ padding: '0.85rem 1rem', borderRadius: 10, background: 'var(--bg-sandalwood)', border: '1px solid var(--gold-soft)' }}>
                    <strong style={{ color: 'var(--maroon)' }}>Step {st.step}: {st.title}</strong>
                    <div style={{ fontSize: '0.93rem', marginTop: '0.2rem' }}>{st.description}</div>
                  </div>
                ))}
              </div>
            </section>

            <section className="card">
              <h2 style={{ fontSize: '1.55rem' }}>What Things Are Needed (Samagri)</h2>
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
              <h2 style={{ fontSize: '1.55rem' }}>Mantras &amp; How Guruji Guides You</h2>
              {(service.mantras || []).map((m, idx) => (
                <div key={idx} style={{ padding: '1rem', borderRadius: 10, background: '#FBF0D9', border: '1px solid var(--gold)', marginBottom: '1rem' }}>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--maroon)' }}>{m.title}</div>
                  <div lang="sa" style={{ fontFamily: "'Noto Sans Devanagari', serif", fontSize: '1.25rem', fontWeight: 700, margin: '0.35rem 0' }}>{m.sanskrit}</div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--muted-text)' }}>{m.meaning}</div>
                </div>
              ))}
              <p style={{ marginBottom: 0 }}><strong>Preparation Note:</strong> {service.guruji_guidance}</p>
            </section>

            <section className="card">
              <h2 style={{ fontSize: '1.55rem' }}>Frequently Asked Questions</h2>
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
                <h2 style={{ fontSize: '1.55rem', marginBottom: '0.75rem' }}>Related Services</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '1rem' }}>
                  {related.map((rel) => (
                    <Link key={rel.slug} to={`/${rel.category_slug}/${rel.slug}`} className="card">
                      <strong style={{ color: 'var(--maroon)' }}>{rel.title}</strong>
                      <p style={{ fontSize: '0.85rem', color: 'var(--muted-text)', margin: '0.35rem 0 0' }}>{rel.short_description}</p>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.6rem', fontSize: '0.85rem', fontWeight: 600, color: 'var(--saffron)' }}>
                        Explore <ArrowRight size={14} />
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <div id="enquire">
              <EnquiryForm
                defaultService={service.title}
                sourcePage={`/${category}/${service.slug}`}
                ctaLabel={`Enquire for ${service.title}`}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
