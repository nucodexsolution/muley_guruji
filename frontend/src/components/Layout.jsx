import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Calendar, ChevronDown, Menu, X, MapPin, Phone, Mail, MessageCircle, Youtube, Facebook, Instagram } from 'lucide-react';
import { apiGet, buildWhatsAppUrl } from '../api';
import { useLanguage } from '../i18n/LanguageContext';
import { LANGUAGES } from '../i18n/translations';

export default function Layout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [settings, setSettings] = useState({});
  const location = useLocation();
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    apiGet('/settings').then(setSettings).catch(() => {});
  }, []);

  const waNumber = settings.whatsapp_number || '919822659451';
  const phoneDisplay = (settings.phone || '+91 9822659451').replace(/\s*\(Placeholder\)/gi, '');
  const emailDisplay = (settings.email || 'Contact@mmuleyguruji.com').replace(/\s*\(Placeholder\)/gi, '');
  const addressDisplay = lang === 'en' ? (settings.address || t.footer.address) : t.footer.address;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand-lockup" aria-label={t.brandName}>
            <span className="brand-om" aria-hidden="true">ॐ</span>
            <div>
              <div className="brand-title">{t.brandName}</div>
              <div className="brand-sub">
                <span>{t.brandAlias}</span>
                <span>•</span>
                <span lang="mr">{t.brandTagline}</span>
              </div>
            </div>
          </Link>

          <nav className="nav-desktop" aria-label="Primary Navigation">
            <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              {t.nav.home}
            </NavLink>

            <div className="nav-item">
              <NavLink to="/puja-vidhi" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                {t.nav.pujaVidhis} <ChevronDown size={14} />
              </NavLink>
              <div className="nav-dropdown">
                <Link to="/puja-vidhi">{t.nav.allPujas}</Link>
                <Link to="/puja-vidhi/ganesh-puja-ganesh-sthapana">Ganesh Puja &amp; Sthapana</Link>
                <Link to="/puja-vidhi/satyanarayan-puja">Satyanarayan Puja</Link>
                <Link to="/puja-vidhi/griha-pravesh-puja">Griha Pravesh Puja</Link>
                <Link to="/puja-vidhi/vastu-shanti-puja">Vastu Shanti Puja</Link>
                <Link to="/puja-vidhi/vivah-sanskar">Vivah Sanskar</Link>
              </div>
            </div>

            <div className="nav-item">
              <NavLink to="/yadnya-havan" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                {t.nav.yagnasHavans} <ChevronDown size={14} />
              </NavLink>
              <div className="nav-dropdown">
                <Link to="/yadnya-havan">{t.nav.allYagnas}</Link>
                <Link to="/yadnya-havan/ganapati-havan">Ganapati Havan</Link>
                <Link to="/yadnya-havan/maha-mrityunjaya-havan">Maha Mrityunjaya Havan</Link>
                <Link to="/yadnya-havan/rudra-yadnya">Rudra Yadnya</Link>
                <Link to="/yadnya-havan/navagraha-havan">Navagraha Havan</Link>
                <Link to="/yadnya-havan/chandi-havan">Chandi Havan</Link>
              </div>
            </div>

            <div className="nav-item">
              <NavLink to="/jyotish" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                {t.nav.jyotish} <ChevronDown size={14} />
              </NavLink>
              <div className="nav-dropdown">
                <Link to="/jyotish">{t.nav.rashi2027}</Link>
                <Link to="/hindu-calendar/2027/1">{t.nav.calendar2027}</Link>
                <Link to="/knowledge-centre">{t.nav.knowledgeCentre}</Link>
              </div>
            </div>

            <NavLink to="/vastu" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              {t.nav.vastu}
            </NavLink>

            <div className="nav-item">
              <NavLink to="/about-guruji" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                {t.nav.about} <ChevronDown size={14} />
              </NavLink>
              <div className="nav-dropdown">
                <Link to="/about-guruji">{t.nav.aboutGuruji}</Link>
                <Link to="/hindu-calendar/2027/1">{t.nav.calendar2027}</Link>
                <Link to="/knowledge-centre">{t.nav.knowledgeCentre}</Link>
                <Link to="/search">{t.nav.searchWebsite}</Link>
              </div>
            </div>

            <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              {t.nav.contact}
            </NavLink>
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
            <div className="lang-switcher" role="group" aria-label="Select Language">
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setLang(l.code)}
                  className={`lang-btn ${lang === l.code ? 'active' : ''}`}
                  aria-pressed={lang === l.code}
                >
                  {l.label}
                </button>
              ))}
            </div>

            <Link to="/contact" className="btn btn-primary header-cta-desktop">
              <Calendar size={16} />
              {t.nav.bookGuruji}
            </Link>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div style={{ background: 'var(--surface-ivory)', borderTop: '1px solid var(--gold-soft)', padding: '1rem 1.25rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <Link to="/" className="nav-link">{t.nav.home}</Link>
              <Link to="/puja-vidhi" className="nav-link">{t.nav.allPujas}</Link>
              <Link to="/yadnya-havan" className="nav-link">{t.nav.allYagnas}</Link>
              <Link to="/jyotish" className="nav-link">{t.nav.rashi2027}</Link>
              <Link to="/hindu-calendar/2027/1" className="nav-link">{t.nav.calendar2027}</Link>
              <Link to="/vastu" className="nav-link">{t.nav.vastu}</Link>
              <Link to="/knowledge-centre" className="nav-link">{t.nav.knowledgeCentre}</Link>
              <Link to="/about-guruji" className="nav-link">{t.nav.aboutGuruji}</Link>
              <Link to="/contact" className="btn btn-primary" style={{ marginTop: '0.5rem' }}>
                <Calendar size={16} /> {t.nav.bookGuruji}
              </Link>
            </div>
          </div>
        )}
      </header>

      <main style={{ flex: 1 }}>{children}</main>

      <div className="maroon-contact-bar">
        <div className="container maroon-contact-inner">
          <div className="maroon-contact-items">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
              <MapPin size={16} color="#E6C770" />
              {addressDisplay}
            </span>
            <span className="maroon-divider" aria-hidden="true" />
            <a href={`tel:${phoneDisplay.replace(/[^\d+]/g, '')}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
              <Phone size={16} color="#E6C770" />
              {phoneDisplay}
            </a>
            <span className="maroon-divider" aria-hidden="true" />
            <a href={`mailto:${emailDisplay.split(' ')[0]}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
              <Mail size={16} color="#E6C770" />
              {emailDisplay}
            </a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
            <a href={settings.social_links?.youtube || '#'} aria-label="YouTube" className="social-circle-btn">
              <Youtube size={16} />
            </a>
            <a href={settings.social_links?.facebook || '#'} aria-label="Facebook" className="social-circle-btn">
              <Facebook size={16} />
            </a>
            <a href={settings.social_links?.instagram || '#'} aria-label="Instagram" className="social-circle-btn">
              <Instagram size={16} />
            </a>
            <a
              href={buildWhatsAppUrl(waNumber, 'Namaste Guruji, I would like to enquire about Vedic services.')}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="social-circle-btn"
            >
              <MessageCircle size={16} />
            </a>
          </div>
        </div>
      </div>

      <footer className="site-footer">
        <div className="container">
          <div className="gold-divider" style={{ margin: '0 0 0.45rem' }}>
            <span style={{ color: 'var(--deep-text)', fontWeight: 500 }}>
              {t.footer.rights}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', fontSize: '0.8rem' }}>
            <Link to="/hindu-calendar/2027/1">{t.footer.calendarLink}</Link>
            <span>•</span>
            <Link to="/jyotish">{t.footer.rashiLink}</Link>
            <span>•</span>
            <Link to="/privacy-policy">{t.footer.privacy}</Link>
            <span>•</span>
            <Link to="/terms">{t.footer.terms}</Link>
          </div>
        </div>
      </footer>

      <a
        href={buildWhatsAppUrl(waNumber, 'Namaste Guruji, I would like to enquire regarding a Puja or consultation.')}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-fab"
        aria-label="Chat on WhatsApp with Muley Guruji"
        title="Chat on WhatsApp"
      >
        <svg width="28" height="28" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
          <path d="M16.01 3.2C8.95 3.2 3.2 8.95 3.2 16.01c0 2.26.6 4.47 1.73 6.41L3.1 29l6.75-1.77a12.76 12.76 0 0 0 6.16 1.58h.01c7.06 0 12.8-5.75 12.8-12.8S23.07 3.2 16.01 3.2zm7.46 18.08c-.31.88-1.82 1.68-2.51 1.78-.65.1-1.47.14-2.37-.15-.55-.18-1.26-.41-2.16-.8-3.8-1.64-6.28-5.46-6.47-5.72-.19-.25-1.55-2.06-1.55-3.93 0-1.87.98-2.79 1.33-3.17.35-.38.76-.48 1.01-.48h.73c.23 0 .55-.09.86.66.31.76 1.07 2.61 1.16 2.8.1.19.16.41.03.66-.13.25-.19.41-.38.63-.19.22-.4.49-.57.66-.19.19-.39.4-.17.78.22.38.98 1.62 2.11 2.62 1.45 1.29 2.67 1.69 3.05 1.88.38.19.6.16.82-.1.22-.25.95-1.11 1.2-1.49.25-.38.51-.31.86-.19.35.13 2.22 1.05 2.6 1.24.38.19.63.28.73.44.1.16.1.92-.21 1.8z" />
        </svg>
      </a>
    </div>
  );
}
