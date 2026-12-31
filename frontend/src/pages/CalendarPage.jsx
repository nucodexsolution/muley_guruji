import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, MapPin, Sun, Sunset, Clock, Calendar as CalIcon } from 'lucide-react';
import { apiGet } from '../api';
import EnquiryForm from '../components/EnquiryForm';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export default function CalendarPage() {
  const { year = '2027', month = '1' } = useParams();
  const navigate = useNavigate();
  const yNum = Number(year);
  const mNum = Number(month);

  const [locations, setLocations] = useState([]);
  const [locationId, setLocationId] = useState(1);
  const [filterType, setFilterType] = useState('all');
  const [entries, setEntries] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    apiGet('/calendar/locations').then((d) => setLocations(d.locations || [])).catch(() => {});
  }, []);

  useEffect(() => {
    apiGet(`/calendar/${yNum}/${mNum}?locationId=${locationId}&type=${filterType}`)
      .then((d) => {
        const list = d.entries || [];
        setEntries(list);
        setSelected(list[0] || null);
      })
      .catch(() => {});
  }, [yNum, mNum, locationId, filterType]);

  const daysInMonth = new Date(yNum, mNum, 0).getDate();
  const firstDayOfWeek = new Date(yNum, mNum - 1, 1).getDay();
  const entryByDay = Object.fromEntries(entries.map((e) => [e.day, e]));

  function changeMonth(delta) {
    let nextM = mNum + delta;
    let nextY = yNum;
    if (nextM < 1) { nextM = 12; nextY -= 1; }
    if (nextM > 12) { nextM = 1; nextY += 1; }
    navigate(`/hindu-calendar/${nextY}/${nextM}`);
  }

  return (
    <div>
      {/* Full-bleed Background Hero */}
      <section className="hero-section" style={{ minHeight: 260, textAlign: 'center' }}>
        <div className="hero-bg-image" style={{ backgroundImage: `url('/images/puja-vidhis-header-bg.png')`, backgroundPosition: 'center', transform: 'scaleX(-1)' }} />
        <div className="hero-bg-fade" style={{ background: 'rgba(251, 246, 238, 0.82)' }} />
        <div className="container" style={{ position: 'relative', zIndex: 2, padding: '2.25rem 1rem' }}>
          <span className="duration-pill" style={{ marginBottom: '0.6rem', fontWeight: 700, color: 'var(--saffron)' }}>
            <MapPin size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} /> Reference City: {locations.find((l) => l.id === locationId)?.name || 'Nashik'}, Maharashtra
          </span>
          <h1 className="hero-title" style={{ marginBottom: '0.35rem' }}>Hindu Calendar {yNum}</h1>
          <p style={{ margin: 0, color: 'var(--deep-text)', fontSize: '1.05rem' }}>Panchang, Muhurta &amp; Auspicious Dates</p>
        </div>
      </section>

      <div className="section">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
            <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--maroon)' }}>
              Select any highlighted date to inspect Panchang &amp; Muhurta
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
              <select
                className="form-control"
                style={{ width: 'auto' }}
                value={locationId}
                onChange={(e) => setLocationId(Number(e.target.value))}
                aria-label="Reference Location"
              >
                {locations.map((loc) => (
                  <option key={loc.id} value={loc.id}>{loc.name}, {loc.state}</option>
                ))}
              </select>

              <select
                className="form-control"
                style={{ width: 'auto' }}
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                aria-label="Filter dates"
              >
                <option value="all">All Dates</option>
                <option value="festival">Festivals</option>
                <option value="auspicious">Auspicious / Muhurta</option>
                <option value="important">Important Tithis</option>
              </select>
            </div>
          </div>

          <div className="calendar-layout">
            {/* Calendar Grid with Maroon Month Header */}
            <div className="card">
              <div className="calendar-maroon-head">
                <button type="button" onClick={() => changeMonth(-1)} aria-label="Previous Month" style={{ background: 'transparent', border: 'none', color: '#FFFDF9', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontWeight: 600 }}>
                  <ChevronLeft size={18} /> Prev
                </button>
                <h2>{MONTH_NAMES[mNum - 1]} {yNum}</h2>
                <button type="button" onClick={() => changeMonth(1)} aria-label="Next Month" style={{ background: 'transparent', border: 'none', color: '#FFFDF9', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontWeight: 600 }}>
                  Next <ChevronRight size={18} />
                </button>
              </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.35rem', textAlign: 'center', fontSize: '0.8rem', fontWeight: 700, color: 'var(--muted-text)', marginBottom: '0.45rem' }}>
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => <div key={d}>{d}</div>)}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.35rem' }}>
              {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                <div key={`empty-${i}`} style={{ minHeight: 62 }} />
              ))}
              {Array.from({ length: daysInMonth }).map((_, idx) => {
                const day = idx + 1;
                const entry = entryByDay[day];
                const isSelected = selected?.day === day;
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => entry && setSelected(entry)}
                    disabled={!entry}
                    style={{
                      minHeight: 62,
                      padding: '0.35rem',
                      borderRadius: 10,
                      border: isSelected ? '2px solid var(--maroon)' : '1px solid var(--gold-soft)',
                      background: isSelected ? '#F7EDE0' : entry ? '#FFFDF9' : '#FBF6EE',
                      cursor: entry ? 'pointer' : 'default',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      opacity: entry ? 1 : 0.55,
                    }}
                  >
                    <span style={{ fontWeight: 700, color: isSelected ? 'var(--maroon)' : 'var(--deep-text)' }}>{day}</span>
                    {entry && (
                      <span
                        className={`badge badge-${entry.date_type}`}
                        style={{ fontSize: '0.62rem', padding: '0.1rem 0.35rem', maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
                      >
                        {entry.date_type === 'festival' ? '★ Fest' : entry.date_type === 'auspicious' ? '● Shubh' : 'Tithi'}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1rem', fontSize: '0.8rem' }}>
              <span className="badge badge-festival">★ Festival</span>
              <span className="badge badge-auspicious">● Auspicious / Muhurta</span>
              <span className="badge badge-important">Important Tithi</span>
            </div>
          </div>

          {/* Date Detail Panel */}
          <div style={{ display: 'grid', gap: '1.25rem' }}>
            {selected ? (
              <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <span className={`badge badge-${selected.date_type}`}>{selected.date_type}</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--muted-text)' }}>{selected.convention}</span>
                </div>
                <h2 style={{ fontSize: '1.75rem', marginBottom: '0.2rem' }}>{selected.gregorian_date}</h2>
                <p style={{ fontWeight: 600, color: 'var(--saffron)', marginTop: 0 }}>{selected.observance}</p>

                <div style={{ display: 'grid', gap: '0.5rem', fontSize: '0.92rem', borderTop: '1px solid var(--gold-soft)', paddingTop: '0.75rem' }}>
                  <div><strong>Hindu Date:</strong> {selected.hindu_month} • {selected.paksha} Paksha • {selected.tithi}</div>
                  <div><strong>Nakshatra / Yoga / Karana:</strong> {selected.nakshatra} • {selected.yoga} • {selected.karana}</div>
                  <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}><Sun size={15} color="#D96B1B" /> Sunrise: {selected.sunrise}</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}><Sunset size={15} color="#6E1414" /> Sunset: {selected.sunset}</span>
                  </div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Clock size={15} color="#6E1414" /> <strong>Rahu Kaal:</strong> {selected.rahu_kaal}
                  </div>
                  <div><strong>Abhijit Muhurta:</strong> {selected.abhijit_muhurta}</div>
                </div>

                {selected.related_service_slug && (
                  <div style={{ marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid var(--gold-soft)' }}>
                    <Link to={`/puja-vidhi/${selected.related_service_slug}`} style={{ color: 'var(--maroon)', fontWeight: 600 }}>
                      View Related Ritual Guide →
                    </Link>
                  </div>
                )}
                <div style={{ fontSize: '0.76rem', color: 'var(--muted-text)', marginTop: '0.75rem' }}>
                  Source: {selected.source} • Verified by: {selected.reviewer}
                </div>
              </div>
            ) : (
              <div className="card">
                <CalIcon size={24} color="#C59B27" />
                <p>Select a highlighted date on the calendar to view Panchang and Muhurta details.</p>
              </div>
            )}

          </div>
          </div>

          <div style={{ marginTop: '2rem', maxWidth: 760, marginInline: 'auto' }}>
            <EnquiryForm
              defaultService={selected ? `Muhurta Guidance (${selected.observance})` : 'Muhurta Guidance'}
              defaultDate={selected?.gregorian_date || ''}
              sourcePage={`/hindu-calendar/${yNum}/${mNum}`}
              ctaLabel="Ask Guruji about this Muhurta"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
