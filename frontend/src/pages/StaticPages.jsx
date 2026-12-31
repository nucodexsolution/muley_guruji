import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Search as SearchIcon, Phone, MapPin, Mail, Clock, Star, Award, BookOpen } from 'lucide-react';
import { apiGet, apiSend } from '../api';
import BookGurujiBanner from '../components/BookGurujiBanner';

export function AboutPage() {
  return (
    <div>
      {/* Exact Replica of About.png */}
      <section className="section" style={{ paddingBottom: '2rem' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2.25rem' }}>
            <div className="hero-eyebrow">4 Dashak (40+ Years) of Dedicated Vedic Service • Since 1986</div>
            <h1 style={{ fontSize: 'clamp(2rem, 3.6vw, 2.9rem)', maxWidth: 820, margin: '0.35rem auto 0' }}>
              Purohit Mukund Muley — A Legacy of Faith, Lineage &amp; Vedic Wisdom
            </h1>
          </div>

          <div className="about-split">
            <div className="temple-arch-frame">
              <img src="/images/guruji-legacy-portrait.png" alt="Purohit Mukund Muley (Muley Guruji) Portrait" />
            </div>

            <div>
              <h2 style={{ fontSize: '2rem', marginBottom: '0.65rem' }}>About Muley Guruji</h2>
              <p>
                Born into a traditional Vedic family in Nashik, Maharashtra, Purohit Mukund Muley (Muley Guruji) has dedicated over four decades to preserving and practicing authentic Vedic Karmakand, Jyotish, and Vastu Shastra.
              </p>
              <p>
                Trained under revered scholars in ancient scriptural rituals, he guides families across generations with genuine devotion, profound knowledge, and spiritual humility.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', margin: '1rem 0 1.35rem' }}>
                <span className="duration-pill"><Award size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} /> 40+ Years of Sadhana</span>
                <span className="duration-pill"><BookOpen size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} /> Rigveda &amp; Karmakand Scholar</span>
                <span className="duration-pill"><MapPin size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} /> Nashik Kshetra Heritage</span>
              </div>
              <a href="#journey" className="btn btn-primary">Explore Our Journey →</a>
            </div>
          </div>
        </div>
      </section>

      {/* Our 40-Year Journey of Dedicated Service */}
      <section id="journey" className="section section-ivory">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.1rem' }}>Our 40-Year Journey of Dedicated Service</h2>
          <p style={{ color: 'var(--muted-text)', margin: '0 0 1.75rem' }}>4 Dashak Milestones (1986 – Present)</p>
          <div className="grid-4" style={{ textAlign: 'left' }}>
            {[
              { yr: '1986', title: 'Foundation in Nashik', desc: 'Established traditional Vedic Karmakand and ritual practices at sacred Godavari kshetra.' },
              { yr: '1998', title: 'Vedic Karmakand Mastery', desc: 'Deepening of Yagna & Sanskar vidhis, earning trust across Maharashtra.' },
              { yr: '2012', title: 'Thousands of Families Guided', desc: 'Expanded ritual services, guiding families through life’s sacred transitions.' },
              { yr: 'Present', title: 'Global & Online Consultations', desc: 'Blending ancient wisdom with modern reach, serving devotees digitally.' },
            ].map((m) => (
              <div key={m.yr} className="card">
                <div style={{ fontWeight: 700, color: 'var(--saffron)', fontSize: '0.95rem' }}>{m.yr}</div>
                <h3 style={{ fontSize: '1.25rem', margin: '0.2rem 0 0.45rem' }}>{m.title}</h3>
                <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--muted-text)' }}>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Core Philosophy of Sanatan Dharma */}
      <section className="section">
        <div className="container">
          <div className="gold-divider"><h2 style={{ fontSize: '2.1rem', margin: 0 }}>The Core Philosophy of Sanatan Dharma</h2></div>
          <div className="philosophy-split">
            <div className="parchment-scroll">
              <div lang="sa" style={{ fontFamily: "'Noto Sans Devanagari', serif", fontSize: '1.45rem', fontWeight: 700, color: 'var(--maroon)', marginBottom: '0.5rem' }}>
                || धर्मो रक्षति रक्षितः ||
              </div>
              <p style={{ fontStyle: 'italic', margin: 0 }}>“Dharma protects those who protect it.”</p>
              <small style={{ color: 'var(--muted-text)' }}>— Manusmriti</small>
            </div>

            <div className="grid-3">
              {[
                { title: 'Parampara (Tradition)', desc: 'Preserving ancient Vedic lineage and authentic scriptural rituals passed down through generations.' },
                { title: 'Shraddha (Faith)', desc: 'Conducting every Vidhi, Puja, and Havan with pure intention, devotion, and reverence.' },
                { title: 'Samskara (Sanctification)', desc: 'Guiding individuals and families through sacred life transitions for peace and prosperity.' },
              ].map((p) => (
                <div key={p.title} className="card" style={{ textAlign: 'center' }}>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.4rem' }}>{p.title}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--muted-text)', margin: 0 }}>{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Words of Gratitude & Blessings (Clearly labeled sample quotes awaiting permission) */}
      <section className="section section-ivory">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.05rem' }}>Words of Gratitude &amp; Blessings</h2>
          <p style={{ color: 'var(--muted-text)', margin: '0 0 1.5rem' }}>Sample Devotee Experiences (Awaiting Client Permission)</p>
          <div className="grid-3" style={{ textAlign: 'left' }}>
            {[
              { quote: 'Guiding our family for generations. His presence brings profound peace and ritual clarity.', name: 'Rajesh Kulkarni, Pune', ritual: 'Maha Rudrabhishek Puja' },
              { quote: 'Deeply knowledgeable and humble. The Vastu Shanti puja brought calm to our new home.', name: 'Meera Deshpande, Mumbai', ritual: 'Vastu & Griha Pravesh' },
              { quote: 'A patient spiritual guide. His explanations of every mantra made our ceremony meaningful.', name: 'Dr. Anand Joshi, Nashik', ritual: 'Navagraha Shanti Havan' },
            ].map((t) => (
              <div key={t.name} className="card">
                <p style={{ fontStyle: 'italic', fontSize: '0.9rem', marginTop: 0 }}>“{t.quote}”</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong style={{ color: 'var(--maroon)', fontSize: '0.9rem' }}>{t.name}</strong>
                    <div style={{ fontSize: '0.78rem', color: 'var(--muted-text)' }}>{t.ritual}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 2 }}>{[1,2,3,4,5].map((i) => <Star key={i} size={13} fill="#C59B27" color="#C59B27" />)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BookGurujiBanner />
    </div>
  );
}

export function ContactPage() {
  const [form, setForm] = useState({
    full_name: '',
    mobile: '',
    email: '',
    interested_service: 'Puja Vidhi (Satyanarayan, Navagraha, etc.)',
    preferred_date: '',
    mode: 'In-Person (Nashik, Maharashtra)',
    message: '',
  });
  const [statusMsg, setStatusMsg] = useState('');
  const [errMsg, setErrMsg] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setStatusMsg('');
    setErrMsg('');
    try {
      const res = await apiSend('/enquiries', 'POST', {
        full_name: form.full_name,
        mobile: form.mobile,
        city: form.mode,
        interested_service: form.interested_service,
        preferred_date: form.preferred_date,
        message: `${form.email ? `Email: ${form.email} | ` : ''}${form.message}`,
        source_page: '/contact',
        consent_accepted: true,
      });
      setStatusMsg(res.message);
      setForm({ ...form, full_name: '', mobile: '', message: '' });
    } catch (err) {
      setErrMsg(err.message);
    }
  }

  return (
    <div>
      {/* Exact Replica of Contact page.png with Full-bleed Background */}
      <section className="hero-section" style={{ minHeight: 280, textAlign: 'center' }}>
        <div className="hero-bg-image" style={{ backgroundImage: `url('/images/cta-banner-background.png')`, backgroundPosition: 'center' }} />
        <div className="hero-bg-fade" style={{ background: 'rgba(251, 246, 238, 0.72)' }} />
        <div className="container" style={{ padding: '2.5rem 1rem', position: 'relative', zIndex: 2 }}>
          <div className="gold-divider" style={{ margin: '0 auto 0.5rem' }}>
            <span style={{ color: 'var(--gold)', fontSize: '1.25rem' }}>ॐ</span>
          </div>
          <h1 style={{ fontSize: 'clamp(2rem, 3.6vw, 2.85rem)', marginBottom: '0.5rem' }}>
            Book Guruji for Your Next Sacred Ritual
          </h1>
          <p style={{ maxWidth: 620, margin: '0 auto 1rem', color: 'var(--deep-text)' }}>
            Schedule a Puja Vidhi, Yagna, Jyotish, or Vastu Consultation with Muley Guruji in Nashik or Online.
          </p>
          <span className="duration-pill" style={{ fontWeight: 700, color: 'var(--saffron)' }}>
            CONTACT &amp; SACRED BOOKINGS • SINCE 1986
          </span>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container contact-split">
          <form className="ornate-box" onSubmit={handleSubmit}>
            <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.9rem', marginBottom: '0.2rem' }}>Sacred Booking Request Form</h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--muted-text)', margin: 0 }}>
                Fill the details below to schedule your ritual or consultation.
              </p>
            </div>

            {errMsg && <div style={{ padding: '0.7rem', background: '#FDE8E8', color: '#8A1C1C', borderRadius: 8, marginBottom: '1rem' }}>{errMsg}</div>}
            {statusMsg && <div style={{ padding: '0.85rem', background: '#E9F4EA', color: '#1B5E20', borderRadius: 8, marginBottom: '1rem' }}><CheckCircle2 size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />{statusMsg}</div>}

            <div className="form-field"><label>Full Name</label><input className="form-control" required value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} placeholder="Enter your full name" /></div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <div className="form-field"><label>Phone / WhatsApp</label><input className="form-control" required value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} placeholder="+91 9822659451" /></div>
              <div className="form-field"><label>Email Address</label><input type="email" className="form-control" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="name@example.com" /></div>
            </div>
            <div className="form-field">
              <label>Select Sacred Service</label>
              <select className="form-control" value={form.interested_service} onChange={(e) => setForm({ ...form, interested_service: e.target.value })}>
                <option>Puja Vidhi (Satyanarayan, Navagraha, etc.)</option>
                <option>Yagna &amp; Havan</option>
                <option>Jyotish Consultation</option>
                <option>Vastu Guidance</option>
              </select>
            </div>
            <div className="form-grid-2">
              <div className="form-field"><label>Preferred Date</label><input type="date" className="form-control" value={form.preferred_date} onChange={(e) => setForm({ ...form, preferred_date: e.target.value })} /></div>
              <div className="form-field">
                <label>Mode of Ritual</label>
                <select className="form-control" value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value })}>
                  <option>In-Person (Nashik, Maharashtra)</option>
                  <option>Online / Virtual</option>
                </select>
              </div>
            </div>
            <div className="form-field"><label>Message &amp; Special Requirements</label><textarea className="form-control" rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Mention specific puja, family details, or astrological queries..." /></div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Submit Booking Request →</button>
            <div style={{ textAlign: 'center', fontSize: '0.82rem', color: 'var(--muted-text)', marginTop: '0.65rem' }}>
              ✓ Guruji’s team will confirm availability personally.
            </div>
          </form>

          <div style={{ display: 'grid', gap: '1rem' }}>
            <div className="card">
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', fontWeight: 700, color: 'var(--maroon)', marginBottom: '0.35rem' }}>
                <Phone size={18} color="#C59B27" /> Direct Helpline &amp; Support
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--maroon)' }}>
                <a href="tel:+919822659451">+91 9822659451</a>
              </div>
              <div style={{ fontSize: '0.88rem', color: 'var(--muted-text)', marginTop: '0.25rem' }}>
                <Mail size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                <a href="mailto:Contact@mmuleyguruji.com">Contact@mmuleyguruji.com</a>
              </div>
            </div>

            <div className="card">
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', fontWeight: 700, color: 'var(--maroon)', marginBottom: '0.35rem' }}>
                <MapPin size={18} color="#C59B27" /> Sacred Venue Address
              </div>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--muted-text)' }}>
                Purohit Mukund Muley Niwas, Near Ramkund, Panchavati, Nashik, Maharashtra - 422003
              </p>
            </div>

            <div className="card">
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', fontWeight: 700, color: 'var(--maroon)', marginBottom: '0.35rem' }}>
                <Clock size={18} color="#C59B27" /> Consultation Timings
              </div>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--muted-text)' }}>
                Monday – Sunday: 8:00 AM – 7:30 PM (Prior appointment recommended)
              </p>
            </div>

            <div className="parchment-scroll" style={{ padding: '1.25rem' }}>
              <div lang="sa" style={{ fontFamily: "'Noto Sans Devanagari', serif", fontSize: '1.15rem', fontWeight: 700, color: 'var(--maroon)' }}>
                || धर्मो रक्षति रक्षितः ||
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--deep-text)' }}>Dharma protects those who protect it.</div>
            </div>
          </div>
        </div>

        {/* Our Sacred Abode in Nashik Map */}
        <div className="container" style={{ marginTop: '2.5rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '0.2rem' }}>Our Sacred Abode in Nashik</h2>
          <p style={{ color: 'var(--muted-text)', margin: '0 0 1.25rem' }}>Visit us at the holy banks of Godavari River, Panchavati</p>
          <div className="ornate-box" style={{ padding: '0.75rem', overflow: 'hidden' }}>
            <iframe
              title="Purohit Mukund Muley (Muley Guruji) Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1347.2581596493665!2d73.80047251817264!3d20.013035648210153!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddeb0f081bd287%3A0x5ca377922f6d2164!2z4KS24KS_4KS14KS-4KSy4KSvIOCkhuCkp-CljeCkr-CkvuCkpOCljeCkruCkv-CklSDgpKrgpY3gpLDgpKTgpL_gpLfgpY3gpKDgpL7gpKg!5e1!3m2!1sen!2sin!4v1798706377719!5m2!1sen!2sin"
              width="100%"
              height="420"
              style={{ border: 0, borderRadius: 12, display: 'block' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export function KnowledgeCentrePage() {
  const [articles, setArticles] = useState([]);
  useEffect(() => {
    apiGet('/articles').then((d) => setArticles(d.articles || [])).catch(() => {});
  }, []);

  return (
    <div className="section">
      <div className="container">
        <h1 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '0.5rem' }}>Vedic Knowledge Centre</h1>
        <p style={{ textAlign: 'center', color: 'var(--muted-text)', marginBottom: '2rem' }}>
          Articles, festival explainers, and practical preparation guides.
        </p>
        <div className="grid-3">
          {articles.map((a) => (
            <article key={a.id} className="card">
              <span className="badge" style={{ marginBottom: '0.6rem' }}>{a.category}</span>
              <h2 style={{ fontSize: '1.45rem' }}>{a.title}</h2>
              <p style={{ fontSize: '0.92rem', color: 'var(--muted-text)' }}>{a.summary}</p>
              <div style={{ fontSize: '0.8rem', color: 'var(--muted-text)' }}>
                Reviewed by {a.reviewer} • {a.publish_date}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SearchPage() {
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState(params.get('q') || '');
  const [results, setResults] = useState({ services: [], articles: [], rashis: [] });

  useEffect(() => {
    const query = params.get('q') || '';
    if (query) {
      apiGet(`/search?q=${encodeURIComponent(query)}`).then(setResults).catch(() => {});
    }
  }, [params]);

  function onSubmit(e) {
    e.preventDefault();
    setParams({ q });
  }

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: 820 }}>
        <h1 style={{ fontSize: '2.35rem', textAlign: 'center' }}>Search Muley Guruji</h1>
        <form onSubmit={onSubmit} style={{ display: 'flex', gap: '0.5rem', margin: '1.25rem 0 2rem' }}>
          <input
            type="search"
            className="form-control"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search Pujas, Havans, Rashis, or articles..."
          />
          <button type="submit" className="btn btn-primary"><SearchIcon size={16} /> Search</button>
        </form>

        {results.services.length > 0 && (
          <div style={{ marginBottom: '1.5rem' }}>
            <h2>Services</h2>
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              {results.services.map((s) => (
                <Link key={s.slug} to={`/${s.category_slug}/${s.slug}`} className="card">
                  <strong style={{ color: 'var(--maroon)' }}>{s.title}</strong>
                  <p style={{ margin: '0.25rem 0 0', fontSize: '0.9rem' }}>{s.short_description}</p>
                </Link>
              ))}
            </div>
          </div>
        )}

        {results.rashis.length > 0 && (
          <div>
            <h2>Rashibhavishya 2027</h2>
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              {results.rashis.map((r) => (
                <Link key={r.slug} to={`/jyotish/rashibhavishya/2027/${r.slug}`} className="card">
                  <strong>{r.name} ({r.english_name})</strong>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function LegalPage({ type = 'privacy' }) {
  return (
    <div className="section">
      <div className="container" style={{ maxWidth: 820 }}>
        <div className="card">
          <h1>{type === 'privacy' ? 'Privacy Policy' : 'Terms of Use'}</h1>
          <p>
            {type === 'privacy'
              ? 'Muley Guruji collects enquiry details (name, mobile number, city, and message) solely to respond to your personal consultation or ritual enquiry. No payment details are collected on this website.'
              : 'All ritual descriptions, Hindu Calendar Panchang entries, and Rashibhavishya content are provided as traditional guidance and require personal confirmation with Purohit Mukund Muley.'}
          </p>
        </div>
      </div>
    </div>
  );
}
