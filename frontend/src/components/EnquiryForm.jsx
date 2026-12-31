import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Send, CheckCircle2 } from 'lucide-react';
import { apiSend, buildWhatsAppUrl } from '../api';

export default function EnquiryForm({
  defaultService = 'General Vedic Guidance',
  defaultDate = '',
  sourcePage = '/',
  ctaLabel = 'Send Enquiry to Guruji',
  whatsappNumber = '919822659451',
  compact = false,
}) {
  const [form, setForm] = useState({
    full_name: '',
    mobile: '',
    city: 'Nashik',
    interested_service: defaultService,
    preferred_date: defaultDate,
    message: '',
    consent_accepted: true,
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      interested_service: defaultService || prev.interested_service,
      preferred_date: defaultDate || prev.preferred_date,
    }));
  }, [defaultService, defaultDate]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSubmitting(true);
    try {
      const res = await apiSend('/enquiries', 'POST', { ...form, source_page: sourcePage });
      setSuccess(res.message);
      setForm((prev) => ({ ...prev, full_name: '', mobile: '', message: '' }));
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  const waText = `Namaste Guruji, I would like to enquire about ${form.interested_service}${
    form.preferred_date ? ` (Preferred date: ${form.preferred_date})` : ''
  }.`;

  return (
    <form className="card" onSubmit={handleSubmit} aria-label="Personal Enquiry Form">
      <h3 style={{ fontSize: compact ? '1.35rem' : '1.6rem', marginBottom: '0.35rem' }}>
        Personal Guidance &amp; Enquiry
      </h3>
      <p style={{ fontSize: '0.9rem', color: 'var(--muted-text)', marginTop: 0 }}>
        No online payments or fixed price lists. Share your details for personal guidance from Guruji.
      </p>

      {error && (
        <div role="alert" style={{ padding: '0.75rem', borderRadius: 8, background: '#FDE8E8', color: '#8A1C1C', marginBottom: '1rem', fontSize: '0.9rem' }}>
          {error}
        </div>
      )}
      {success && (
        <div role="status" style={{ padding: '0.85rem', borderRadius: 8, background: '#E9F4EA', color: '#1B5E20', marginBottom: '1rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <CheckCircle2 size={18} />
          <span>{success}</span>
        </div>
      )}

      <div className="form-field">
        <label htmlFor="enq-name">Full Name *</label>
        <input
          id="enq-name"
          className="form-control"
          required
          value={form.full_name}
          onChange={(e) => setForm({ ...form, full_name: e.target.value })}
          placeholder="Enter your full name"
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : '1fr 1fr', gap: '0.75rem' }}>
        <div className="form-field">
          <label htmlFor="enq-mobile">Mobile Number *</label>
          <input
            id="enq-mobile"
            className="form-control"
            required
            type="tel"
            value={form.mobile}
            onChange={(e) => setForm({ ...form, mobile: e.target.value })}
            placeholder="+91 98XXXXXXXX"
          />
        </div>
        <div className="form-field">
          <label htmlFor="enq-city">City / Location</label>
          <input
            id="enq-city"
            className="form-control"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            placeholder="Nashik / Pune / Other"
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : '1fr 1fr', gap: '0.75rem' }}>
        <div className="form-field">
          <label htmlFor="enq-service">Interested Service</label>
          <input
            id="enq-service"
            className="form-control"
            value={form.interested_service}
            onChange={(e) => setForm({ ...form, interested_service: e.target.value })}
          />
        </div>
        <div className="form-field">
          <label htmlFor="enq-date">Preferred Date (Optional)</label>
          <input
            id="enq-date"
            type="date"
            className="form-control"
            value={form.preferred_date}
            onChange={(e) => setForm({ ...form, preferred_date: e.target.value })}
          />
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="enq-msg">Message / Requirements</label>
        <textarea
          id="enq-msg"
          rows={3}
          className="form-control"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Share family Gotra, venue, or questions for Guruji..."
        />
      </div>

      <label style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', fontSize: '0.84rem', marginBottom: '1rem', cursor: 'pointer' }}>
        <input
          type="checkbox"
          checked={form.consent_accepted}
          onChange={(e) => setForm({ ...form, consent_accepted: e.target.checked })}
          style={{ marginTop: 4 }}
        />
        <span>
          I consent to be contacted by Muley Guruji’s team regarding this enquiry. View{' '}
          <Link to="/privacy-policy" style={{ color: 'var(--maroon)', textDecoration: 'underline' }}>
            Privacy Policy
          </Link>.
        </span>
      </label>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          <Send size={16} />
          {submitting ? 'Sending...' : ctaLabel}
        </button>
        <a
          href={buildWhatsAppUrl(whatsappNumber, waText)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-whatsapp"
        >
          <MessageCircle size={16} />
          WhatsApp Guruji
        </a>
      </div>
    </form>
  );
}
