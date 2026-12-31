import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Flame, Sparkles } from 'lucide-react';
import { apiGet } from '../api';
import BookGurujiBanner from '../components/BookGurujiBanner';
import { KalashIcon, HavanIcon, PadukaIcon, GaneshaIcon, ChakraIcon, LotusIcon } from '../components/VedicIcons';

const PUJA_TABS = ['All Vidhis', 'Daily & Festival Pujas', '16 Samskaras', 'Special Pujas', 'Grah & Dosha Shanti'];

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

const PUJA_DURATIONS = {
  'griha-pravesh-puja': 'Duration: 3-4 Hours',
  'satyanarayan-puja': 'Duration: 2.5 Hours',
  'vivah-sanskar': 'Duration: 4-5 Hours',
  'ganesh-puja-ganesh-sthapana': 'Duration: 2 Hours',
  'namkaran-sanskar': 'Duration: 1.5 Hours',
  'upanayan-munj-sanskar': 'Duration: 4 Hours',
  'rudrabhishek-puja': 'Duration: 2.5 Hours',
  'navagraha-shanti-puja': 'Duration: 3.5 Hours',
  'lakshmi-puja': 'Duration: 2 Hours',
  'vastu-shanti-puja': 'Duration: 3 Hours',
  'antyeshti-shraddha-vidhi': 'Duration: 2-3 Hours',
  'bhoomi-pujan': 'Duration: 2 Hours',
};

export default function ServicesPage({ category = 'puja-vidhi' }) {
  const [services, setServices] = useState([]);
  const [activeTab, setActiveTab] = useState('All Vidhis');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    apiGet(`/services?category=${encodeURIComponent(category)}`)
      .then((d) => setServices(d.services || []))
      .finally(() => setLoading(false));
  }, [category]);

  const isYadnya = category === 'yadnya-havan';
  const icons = [KalashIcon, GaneshaIcon, PadukaIcon, HavanIcon, ChakraIcon, LotusIcon];

  const filtered = services.filter((s) => {
    if (isYadnya || activeTab === 'All Vidhis') return true;
    const t = s.title.toLowerCase();
    if (activeTab === '16 Samskaras') return t.includes('sanskar');
    if (activeTab === 'Grah & Dosha Shanti') return t.includes('navagraha') || t.includes('vastu') || t.includes('rudra');
    if (activeTab === 'Special Pujas') return t.includes('griha') || t.includes('bhoomi') || t.includes('lakshmi');
    return t.includes('ganesh') || t.includes('satyanarayan');
  });

  if (isYadnya) {
    return (
      <div>
        {/* Full-bleed Background Hero */}
        <section className="hero-section" style={{ minHeight: 430 }}>
          <div
            className="hero-bg-image"
            style={{ backgroundImage: `url('/images/yagnas-sacred-fire.png')`, backgroundPosition: 'center right' }}
            role="img"
            aria-label="Sacred Vedic Yagnas and Havans"
          />
          <div className="hero-bg-fade" />
          <div className="container" style={{ position: 'relative', zIndex: 2 }}>
            <div className="hero-content" style={{ maxWidth: 580, textAlign: 'left' }}>
              <div className="hero-eyebrow">Sacred Vedic Rituals for Peace, Health &amp; Prosperity</div>
              <div className="gold-divider" style={{ justifyContent: 'flex-start', margin: '0.2rem 0 0.65rem' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Since 1986</span>
              </div>
              <h1 style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.1rem)', marginBottom: '0.75rem' }}>
                9 Vedic Yagnas &amp; Havans
              </h1>
              <p style={{ maxWidth: 520, margin: '0 0 1.5rem', color: 'var(--deep-text)' }}>
                Invoke divine blessings, purify your surroundings, and restore cosmic balance through authentic Vedic fire rituals conducted according to ancient Shastras.
              </p>
              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                <Link to="/hindu-calendar/2027/1" className="btn btn-primary">Consult for Muhurat →</Link>
                <a href="#yadnya-grid" className="btn btn-secondary">Explore All 9 Yagnas</a>
              </div>
            </div>
          </div>
        </section>

        {/* Sacred Fire Offerings 3x3 Grid */}
        <section id="yadnya-grid" className="section">
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
              <h2 style={{ fontSize: '2.15rem' }}>Sacred Fire Offerings</h2>
              <p style={{ color: 'var(--muted-text)', margin: 0 }}>
                The 9 Principal Vedic Yagnas Prescribed for Life’s Milestones &amp; Remedies
              </p>
            </div>

            {loading ? (
              <p style={{ textAlign: 'center' }}>Loading Yagnas...</p>
            ) : (
              <div className="grid-3">
                {filtered.map((s, idx) => {
                  const Icon = icons[idx % icons.length];
                  const tags = YADNYA_TAGS[s.slug] || ['Vedic Fire Ritual', 'Shastric Vidhi'];
                  return (
                    <article key={s.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '1.25rem' }}>
                      <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                        <span className="sacred-card-icon" style={{ width: 52, height: 52, flexShrink: 0 }}>
                          <Icon size={30} />
                        </span>
                        <div>
                          <h3 style={{ fontSize: '1.3rem', marginBottom: '0.25rem' }}>{s.title}</h3>
                          <p style={{ fontSize: '0.86rem', color: 'var(--muted-text)', margin: '0 0 0.65rem' }}>{s.short_description}</p>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '0.75rem' }}>
                            {tags.map((tag) => (
                              <span key={tag} className="duration-pill">{tag}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <Link to={`/yadnya-havan/${s.slug}`} className="btn btn-secondary" style={{ minHeight: 36, padding: '0.25rem 0.9rem', fontSize: '0.84rem', alignSelf: 'center' }}>
                        Book This Yagna →
                      </Link>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* The Authentic Vedic Process */}
        <section className="section" style={{ paddingTop: '0.5rem' }}>
          <div className="container" style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: '2.05rem' }}>The Authentic Vedic Process</h2>
            <p style={{ color: 'var(--muted-text)', marginBottom: '2rem' }}>
              Conducted with Complete Shastric Vidhi &amp; Purified Samagri
            </p>
            <div className="grid-4">
              {[
                { n: '01', title: 'Sankalp & Muhurat', desc: 'Personalized intention and astrologically auspicious timing.' },
                { n: '02', title: 'Samagri Preparation', desc: 'Pure herbs, desi cow ghee, medicinal wood, and havan dravya.' },
                { n: '03', title: 'Vedic Mantra Chanting', desc: 'Precise recitation by Guruji and experienced Brahmins.' },
                { n: '04', title: 'Purnahuti & Prasad', desc: 'Final offering, sacred Bhasma, and blessed Prasad.' },
              ].map((st) => (
                <div key={st.n}>
                  <div className="step-badge-circle">
                    <span>Step<br />{st.n}</span>
                  </div>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.3rem' }}>{st.title}</h3>
                  <p style={{ fontSize: '0.86rem', color: 'var(--muted-text)', margin: 0 }}>{st.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <BookGurujiBanner subtitle="for Your Next Puja, Yagna or Astrological Consultation" />
      </div>
    );
  }

  // Full-bleed Background Hero for Puja Vidhis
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
          aria-label="Sacred Puja Vidhis and Samskaras"
        />
        <div className="hero-bg-fade" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="hero-content" style={{ maxWidth: 580, textAlign: 'left' }}>
            <div style={{ fontSize: '0.86rem', color: 'var(--muted-text)', marginBottom: '0.6rem' }}>
              <Link to="/">Home</Link> / <span style={{ color: 'var(--maroon)', fontWeight: 600 }}>Puja Vidhis &amp; Samskaras</span>
            </div>
            <h1 style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.1rem)', marginBottom: '0.6rem' }}>
              Sacred Puja Vidhis &amp; Samskaras
            </h1>
            <p style={{ fontSize: '1.05rem', color: 'var(--deep-text)', marginBottom: '1.15rem', maxWidth: 520 }}>
              Authentic Vedic Rituals, 16 Samskaras, and Special Ceremonies Conducted with Purity and Devotion
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span className="duration-pill">12 Traditional Puja Vidhis</span>
              <span className="duration-pill">16 Sacred Samskaras</span>
              <span className="duration-pill">Authentic Vedic Vidhi</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="pill-tabs" role="tablist" aria-label="Filter Puja Vidhis">
            {PUJA_TABS.map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={activeTab === t}
                className={`pill-tab ${activeTab === t ? 'active' : ''}`}
                onClick={() => setActiveTab(t)}
              >
                {t}
              </button>
            ))}
          </div>

          {loading ? (
            <p style={{ textAlign: 'center' }}>Loading Puja Vidhis...</p>
          ) : (
            <div className="grid-3">
              {filtered.map((s, idx) => {
                const Icon = icons[idx % icons.length];
                return (
                  <article key={s.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '1.25rem' }}>
                    <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                      <span className="sacred-card-icon" style={{ width: 52, height: 52, flexShrink: 0 }}>
                        <Icon size={30} />
                      </span>
                      <div>
                        <h2 style={{ fontSize: '1.3rem', marginBottom: '0.25rem' }}>{s.title}</h2>
                        <p style={{ fontSize: '0.86rem', color: 'var(--muted-text)', margin: 0 }}>{s.short_description}</p>
                      </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(197,155,39,0.2)' }}>
                      <Link to={`/puja-vidhi/${s.slug}`} style={{ color: 'var(--maroon)', fontWeight: 600, fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                        Inquire / Book <ArrowRight size={14} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Complete Ritual Guidance Box */}
          <div className="ornate-box" style={{ marginTop: '2.5rem', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.2rem' }}>Complete Ritual Guidance</h2>
            <p style={{ color: 'var(--muted-text)', margin: '0 0 1.5rem' }}>
              (Why, How &amp; Samagri Provided for Every Vidhi)
            </p>
            <div className="grid-4" style={{ textAlign: 'left' }}>
              {[
                { title: 'Authentic Shastra Vidhi', desc: 'Conducted strictly according to ancient Vedic scriptures' },
                { title: 'Detailed Samagri List', desc: 'Complete checklist of items provided in advance' },
                { title: 'Spiritual Significance', desc: 'Full guidance on rituals, mantras, and their meaning' },
                { title: 'Muhurat Selection', desc: 'Auspicious timings calculated based on Panchang' },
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

      <BookGurujiBanner subtitle="for Your Next Puja, Yagna or Astrological Consultation" />
    </div>
  );
}
