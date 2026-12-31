import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Lock, Sparkles, Compass } from 'lucide-react';
import { apiGet, apiSend } from '../api';
import BookGurujiBanner from '../components/BookGurujiBanner';

export default function RashibhavishyaPage() {
  const [rashis, setRashis] = useState([]);
  const [form, setForm] = useState({
    full_name: '',
    mobile: '',
    dob: '',
    tob: '',
    pob: '',
    interested_service: 'Janma Kundali Analysis',
    message: '',
  });
  const [statusMsg, setStatusMsg] = useState('');
  const [errMsg, setErrMsg] = useState('');

  useEffect(() => {
    apiGet('/rashis').then((d) => setRashis(d.rashis || [])).catch(() => {});
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatusMsg('');
    setErrMsg('');
    try {
      const details = `DOB: ${form.dob || 'N/A'} | TOB: ${form.tob || 'N/A'} | POB: ${form.pob || 'N/A'} | Question: ${form.message}`;
      const res = await apiSend('/enquiries', 'POST', {
        full_name: form.full_name,
        mobile: form.mobile,
        city: form.pob,
        interested_service: form.interested_service,
        message: details,
        source_page: '/jyotish',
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
      {/* Exact Replica of Jyotish.png Hero */}
      <section className="hero-section">
        <div
          className="hero-bg-image"
          style={{ backgroundImage: `url('/images/jyotish-kundali-visual.png')` }}
          role="img"
          aria-label="Purohit Mukund Muley consulting Vedic Jyotish Panchang"
        />
        <div className="hero-bg-fade" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="hero-content" style={{ maxWidth: 600 }}>
            <div className="hero-eyebrow">4 Dashak (40+ Years) of Dedicated Service</div>
            <div className="gold-divider" style={{ margin: '0.2rem auto 0.65rem' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Since 1986</span>
            </div>
            <h1 className="hero-title">Authentic Vedic Jyotish Consultation</h1>
            <p style={{ fontSize: '1.08rem', fontWeight: 600, color: 'var(--deep-text)', margin: '0 0 0.65rem' }}>
              Unlock the Wisdom of Your Stars with Personalized Kundali, Matchmaking &amp; Muhurat Guidance
            </p>
            <p style={{ fontSize: '0.94rem', color: 'var(--muted-text)', margin: '0 0 1rem' }}>
              Rooted in decades of authentic Vedic astrological tradition, Purohit Mukund Muley offers precise birth chart analysis, planetary remedies, and auspicious timings to illuminate your life path and decisions.
            </p>
            <div style={{ fontWeight: 600, color: 'var(--maroon)', fontSize: '0.92rem', marginBottom: '1rem' }}>
              Consultation with Purohit Mukund Muley (Muley Guruji)
            </div>
            <a href="#schedule-jyotish" className="btn btn-primary">Book Your Consultation →</a>

            <div className="grid-4" style={{ marginTop: '1.75rem', paddingTop: '1rem', borderTop: '1px solid var(--gold-soft)' }}>
              <div><strong style={{ color: 'var(--maroon)', display: 'block' }}>40+ Years</strong><small style={{ color: 'var(--muted-text)' }}>Experience</small></div>
              <div><strong style={{ color: 'var(--maroon)', display: 'block' }}>Authentic</strong><small style={{ color: 'var(--muted-text)' }}>Vedic Astrologer</small></div>
              <div><strong style={{ color: 'var(--maroon)', display: 'block' }}>10,000+</strong><small style={{ color: 'var(--muted-text)' }}>Charts Studied</small></div>
              <div><strong style={{ color: 'var(--maroon)', display: 'block' }}>Personalized</strong><small style={{ color: 'var(--muted-text)' }}>Remedies</small></div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Sacred Jyotish Services */}
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.15rem' }}>Our Sacred Jyotish Services</h2>
          <p style={{ color: 'var(--muted-text)', margin: '0 0 1.75rem' }}>
            Personalized Astrological Guidance for Every Life Decision
          </p>

          <div className="grid-4" style={{ textAlign: 'left' }}>
            {[
              { title: 'Janma Kundali Analysis', items: ['Detailed Birth Chart Mapping', 'Planetary Dasha & Gochara', 'Career & Financial Insights', 'Health & Family Guidance'] },
              { title: 'Vivah Gun Milan', items: ['36 Guna Compatibility Matching', 'Manglik Dosha Analysis', 'Marital Harmony Assessment', 'Remedial Remedies for Couples'] },
              { title: 'Shubh Muhurat Selection', items: ['Vivah (Marriage) Muhurat', 'Griha Pravesh (Housewarming)', 'Business & Venture Launch', 'Sacred Ceremony Timings'] },
              { title: 'Graha Shanti & Remedies', items: ['Planetary Dosha Pacification', 'Vedic Mantra & Puja Remedies', 'Gemstone Guidance', 'Pitra & Shanti Remedial Pujas'] },
            ].map((srv) => (
              <div key={srv.title} className="card" style={{ padding: '1.25rem' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.65rem', color: 'var(--maroon)' }}>{srv.title}</h3>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.86rem', color: 'var(--muted-text)', display: 'grid', gap: '0.35rem' }}>
                  {srv.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </div>
            ))}
          </div>

          <div className="gold-divider" style={{ marginTop: '1.75rem' }}>
            <Link to="/puja-vidhi/navagraha-shanti-puja" className="btn btn-primary">View All Remedies →</Link>
          </div>
        </div>
      </section>

      {/* Your Consultation Deliverables Scroll */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.05rem' }}>Your Consultation Deliverables</h2>
          <p style={{ color: 'var(--muted-text)', margin: '0 0 1.25rem' }}>
            What you receive during and after your Vedic Jyotish session
          </p>

          <div className="scroll-wide">
            <div lang="sa" style={{ fontFamily: "'Noto Sans Devanagari', serif", fontSize: '1.45rem', fontWeight: 700, color: 'var(--maroon)', marginBottom: '1rem' }}>
              || ज्योतिष फलम् ||
            </div>
            <div className="grid-4" style={{ textAlign: 'center' }}>
              <div><strong style={{ color: 'var(--maroon)', display: 'block', marginBottom: '0.25rem' }}>Detailed Kundali Chart</strong><span style={{ fontSize: '0.84rem' }}>Full birth chart mapping, planetary positions, and dasha analysis.</span></div>
              <div><strong style={{ color: 'var(--maroon)', display: 'block', marginBottom: '0.25rem' }}>Personalized Vedic Remedies</strong><span style={{ fontSize: '0.84rem' }}>Tailored mantras, puja recommendations, and gemstone advice.</span></div>
              <div><strong style={{ color: 'var(--maroon)', display: 'block', marginBottom: '0.25rem' }}>Auspicious Dates &amp; Muhurats</strong><span style={{ fontSize: '0.84rem' }}>Favorable timings for your upcoming decisions and milestones.</span></div>
              <div><strong style={{ color: 'var(--maroon)', display: 'block', marginBottom: '0.25rem' }}>Direct Clarification &amp; Advice</strong><span style={{ fontSize: '0.84rem' }}>Clear answers to your specific life, career, and marriage questions.</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Schedule Your Jyotish Consultation Form */}
      <section id="schedule-jyotish" className="section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 740 }}>
          <form className="ornate-box" onSubmit={handleSubmit}>
            <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '2rem', marginBottom: '0.2rem' }}>Schedule Your Jyotish Consultation</h2>
              <p style={{ color: 'var(--muted-text)', margin: 0, fontSize: '0.92rem' }}>
                Provide your birth details below for an accurate Kundali analysis
              </p>
            </div>

            {errMsg && <div style={{ padding: '0.7rem', background: '#FDE8E8', color: '#8A1C1C', borderRadius: 8, marginBottom: '1rem' }}>{errMsg}</div>}
            {statusMsg && (
              <div style={{ padding: '0.85rem', background: '#E9F4EA', color: '#1B5E20', borderRadius: 8, marginBottom: '1rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <CheckCircle2 size={18} /> {statusMsg}
              </div>
            )}

            <div className="form-grid-2">
              <div className="form-field"><label>Full Name</label><input className="form-control" required value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} placeholder="Enter your full name" /></div>
              <div className="form-field"><label>Phone Number</label><input className="form-control" required value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} placeholder="+91 Mobile Number" /></div>
              <div className="form-field"><label>Date of Birth</label><input type="date" className="form-control" value={form.dob} onChange={(e) => setForm({ ...form, dob: e.target.value })} /></div>
              <div className="form-field"><label>Time of Birth</label><input className="form-control" value={form.tob} onChange={(e) => setForm({ ...form, tob: e.target.value })} placeholder="HH:MM AM/PM (Exact or approx.)" /></div>
              <div className="form-field"><label>Place of Birth</label><input className="form-control" value={form.pob} onChange={(e) => setForm({ ...form, pob: e.target.value })} placeholder="City, State, Country" /></div>
              <div className="form-field">
                <label>Service Needed</label>
                <select className="form-control" value={form.interested_service} onChange={(e) => setForm({ ...form, interested_service: e.target.value })}>
                  <option>Janma Kundali Analysis</option>
                  <option>Vivah Gun Milan (Matchmaking)</option>
                  <option>Shubh Muhurat Selection</option>
                  <option>Graha Shanti &amp; Remedies</option>
                </select>
              </div>
            </div>

            <div className="form-field">
              <label>Your Key Question / Concern</label>
              <textarea className="form-control" rows={2} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Describe what you would like Guruji to focus on..." />
            </div>

            <div style={{ textAlign: 'center' }}>
              <button type="submit" className="btn btn-primary">Request Jyotish Session →</button>
              <div style={{ fontSize: '0.78rem', color: 'var(--muted-text)', marginTop: '0.6rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.35rem' }}>
                <Lock size={13} /> Your birth details are kept strictly sacred, confidential, and secure.
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* Rashibhavishya 2027 (12 Rashis) */}
      <section className="section section-ivory">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <span className="badge" style={{ marginBottom: '0.5rem' }}><Compass size={14} /> 12 Annual &amp; 144 Monthly Records</span>
            <h2 style={{ fontSize: '2.15rem' }}>Rashibhavishya 2027</h2>
            <p style={{ color: 'var(--muted-text)', margin: 0 }}>Select your Rashi for 2027 annual and monthly Vedic guidance</p>
          </div>
          <div className="grid-4">
            {rashis.map((r) => (
              <Link key={r.slug} to={`/jyotish/rashibhavishya/2027/${r.slug}`} className="card" style={{ textAlign: 'center', padding: '1.15rem' }}>
                <div style={{ fontFamily: "'Noto Sans Devanagari', serif", fontSize: '1.25rem', fontWeight: 700, color: 'var(--maroon)' }}>{r.devanagari}</div>
                <div style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--maroon)' }}>{r.name} ({r.english_name})</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--saffron)', marginTop: '0.2rem' }}>{r.ruling_planet}</div>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem', marginTop: '0.45rem', fontSize: '0.82rem', fontWeight: 600, color: 'var(--maroon)' }}>
                  Read 2027 <ArrowRight size={13} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <BookGurujiBanner subtitle="for Your Next Puja, Yagna or Astrological Consultation" />
    </div>
  );
}
