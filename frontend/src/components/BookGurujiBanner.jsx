import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function BookGurujiBanner({
  subtitle = 'for Your Next Puja, Yagna or Astrological Consultation',
}) {
  return (
    <section
      className="book-banner"
      style={{ backgroundImage: `url('/images/cta-banner-background.png')` }}
    >
      <div className="book-banner-overlay">
        <h2 style={{ fontSize: '2.45rem', marginBottom: '0.35rem' }}>Book Guruji</h2>
        <p style={{ fontSize: '1.08rem', margin: '0 0 1.25rem', color: 'var(--deep-text)' }}>
          {subtitle}
        </p>
        <Link to="/contact" className="btn btn-primary">
          Contact Us <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
