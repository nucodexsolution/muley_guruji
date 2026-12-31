import { Link } from 'react-router-dom';
import { CheckCircle2, Home, Building2, Compass } from 'lucide-react';
import BookGurujiBanner from '../components/BookGurujiBanner';

export default function VastuPage() {
  return (
    <div>
      {/* Exact Replica of Vastu.png Hero */}
      <section className="hero-section">
        <div
          className="hero-bg-image"
          style={{ backgroundImage: `url('/images/vastu-shastra-hero.png')` }}
          role="img"
          aria-label="Purohit Mukund Muley Vastu Shastra Consultation"
        />
        <div className="hero-bg-fade" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="hero-content" style={{ maxWidth: 600, textAlign: 'left' }}>
            <span className="duration-pill" style={{ marginBottom: '0.75rem', fontWeight: 700, color: 'var(--saffron)' }}>
              HARMONY, PROSPERITY &amp; PEACE • SINCE 1986
            </span>
            <h1 className="hero-title">Vastu Shastra Guidance for Harmony &amp; Prosperity</h1>
            <p style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--deep-text)', margin: '0 0 0.65rem' }}>
              Traditional Vedic Spatial Wisdom to Align Your Living and Working Spaces with Cosmic Energies — Without Structural Demolition
            </p>
            <p style={{ fontSize: '0.94rem', color: 'var(--muted-text)', margin: '0 0 1.15rem' }}>
              Purohit Mukund Muley (Muley Guruji) provides practical, authentic Vastu Shastra consultations in Nashik and remotely across India.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.55rem 1rem', marginBottom: '1.35rem', fontSize: '0.9rem', fontWeight: 600 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><CheckCircle2 size={16} color="#C59B27" /> Ancient Vedic Principles</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><CheckCircle2 size={16} color="#C59B27" /> Non-Destructive Solutions</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><CheckCircle2 size={16} color="#C59B27" /> Site &amp; Floorplan Analysis</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><CheckCircle2 size={16} color="#C59B27" /> Residential &amp; Commercial</span>
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <a href="#vastu-services" className="btn btn-primary">Explore Vastu Services →</a>
              <Link to="/puja-vidhi/vastu-shanti-puja" style={{ fontWeight: 600, color: 'var(--maroon)', textDecoration: 'underline' }}>
                Vastu Shanti Puja
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Our Vastu Services 3-Column Grid */}
      <section id="vastu-services" className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
            <h2 style={{ fontSize: '2.15rem' }}>Our Vastu Services</h2>
            <p style={{ color: 'var(--muted-text)', margin: 0 }}>
              Residential, Commercial &amp; New Construction Consultations
            </p>
          </div>

          <div className="grid-3">
            {[
              {
                title: 'Home Vastu',
                slug: 'residential-vastu',
                Icon: Home,
                desc: 'Entrance & living room placement, kitchen fire element balance, bedroom harmony, and positive energy flow for peaceful family living.',
                pts: ['Entrance Direction', 'Kitchen & Agni Corner', 'Master Bedroom', 'Kids & Study Room'],
              },
              {
                title: 'Office & Commercial Vastu',
                slug: 'commercial-vastu',
                Icon: Building2,
                desc: 'Workplace, factory, retail, and corporate spatial alignments for financial growth, employee productivity, and business success.',
                pts: ['MD & Executive Seating', 'Cash & Accounts Placement', 'Raw Material & Machinery', 'Reception Energy'],
              },
              {
                title: 'Plot Selection & Bhoomi Pujan',
                slug: 'plot-vastu-guidance',
                Icon: Compass,
                desc: 'Traditional land shape evaluation, soil observation, directional orientation, and auspicious foundation ceremonies.',
                pts: ['Soil & Slope Analysis', 'Directional Geometry', 'Bhoomi Pujan Muhurat', 'New Construction Design'],
              },
            ].map(({ title, slug, Icon, desc, pts }) => (
              <article key={slug} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.65rem' }}>
                    <Icon size={24} color="#C59B27" />
                    <h3 style={{ fontSize: '1.35rem', margin: 0 }}>{title}</h3>
                  </div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--muted-text)' }}>{desc}</p>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.35rem', fontSize: '0.82rem', color: 'var(--deep-text)', marginTop: '0.75rem' }}>
                    {pts.map((p) => <span key={p}>• {p}</span>)}
                  </div>
                </div>
                <Link to={`/vastu/${slug}`} style={{ marginTop: '1rem', fontWeight: 600, color: 'var(--maroon)' }}>
                  View Details →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Practical, Non-Destructive Vedic Remedies */}
      <section className="section section-ivory">
        <div className="container legacy-grid">
          <div className="temple-arch-frame">
            <img src="/images/about-section-image.png" alt="Traditional courtyard Vastu harmony" />
          </div>

          <div>
            <div className="hero-eyebrow">Non-Destructive Remedies</div>
            <h2 style={{ fontSize: '2.05rem', marginBottom: '0.85rem' }}>
              Practical, Non-Destructive Vedic Remedies
            </h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.4rem', display: 'grid', gap: '0.65rem', fontSize: '0.92rem' }}>
              <li><CheckCircle2 size={16} color="#C59B27" style={{ verticalAlign: 'middle', marginRight: 6 }} /><strong>Element Balancing:</strong> Rectifying Vastu Doshas using natural arrangements and sacred yantras.</li>
              <li><CheckCircle2 size={16} color="#C59B27" style={{ verticalAlign: 'middle', marginRight: 6 }} /><strong>Color &amp; Energy Harmony:</strong> Aligning directions through thoughtful Vedic tones and natural lighting.</li>
              <li><CheckCircle2 size={16} color="#C59B27" style={{ verticalAlign: 'middle', marginRight: 6 }} /><strong>Sacred Geometry:</strong> Supporting positive directional flow in living and working zones.</li>
              <li><CheckCircle2 size={16} color="#C59B27" style={{ verticalAlign: 'middle', marginRight: 6 }} /><strong>Directional Pujas &amp; Havans:</strong> Vastu Shanti Puja and Navagraha remedies.</li>
            </ul>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn-primary">Schedule Site Visit →</Link>
              <span style={{ fontSize: '0.85rem', color: 'var(--muted-text)' }}>Remote floor plan analysis also available</span>
            </div>
          </div>

          <div className="parchment-scroll">
            <div lang="sa" style={{ fontFamily: "'Noto Sans Devanagari', serif", fontSize: '1.25rem', fontWeight: 700, color: 'var(--maroon)', marginBottom: '0.65rem' }}>
              || वास्तु पूजा प्रशमनं<br />सर्वदोष निवारणम् ||
            </div>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--deep-text)' }}>
              Traditional &amp; Spiritual Corrections Without Demolition
            </p>
          </div>
        </div>
      </section>

      <BookGurujiBanner subtitle="for Your Home, Office, or Land Vastu Consultation" />
    </div>
  );
}
