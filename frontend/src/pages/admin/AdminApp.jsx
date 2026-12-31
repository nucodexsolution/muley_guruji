import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard, Sparkles, Calendar, Compass, BookOpen,
  Inbox, Settings, Users, LogOut, Download, Plus, Save, ExternalLink
} from 'lucide-react';
import { apiGet, apiSend, buildWhatsAppUrl } from '../../api';

export default function AdminApp() {
  const [token, setToken] = useState(() => localStorage.getItem('mg_admin_token') || '');
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('mg_admin_user') || 'null'); } catch { return null; }
  });
  const [tab, setTab] = useState('dashboard');
  const [loginForm, setLoginForm] = useState({ email: 'admin@muleyguruji.com', password: '' });
  const [authError, setAuthError] = useState('');

  // Module states
  const [dashboard, setDashboard] = useState(null);
  const [services, setServices] = useState([]);
  const [editingService, setEditingService] = useState(null);
  const [enquiries, setEnquiries] = useState([]);
  const [enqFilter, setEnqFilter] = useState('All');
  const [calendarDates, setCalendarDates] = useState([]);
  const [calMonth, setCalMonth] = useState(1);
  const [calForm, setCalForm] = useState({
    gregorian_date: '2027-01-26', tithi: 'Chaturthi', paksha: 'Shukla', hindu_month: 'Magha',
    nakshatra: 'Purva Bhadrapada', sunrise: '07:05 AM', sunset: '06:22 PM', rahu_kaal: '01:30 PM – 03:00 PM',
    observance: 'Sample Panchang Entry', date_type: 'important', source: 'Manual Admin Entry', status: 'draft',
  });
  const [predictions, setPredictions] = useState([]);
  const [rashiFilter, setRashiFilter] = useState('mesh');
  const [editingPred, setEditingPred] = useState(null);
  const [articles, setArticles] = useState([]);
  const [articleForm, setArticleForm] = useState({ title: '', slug: '', category: 'Vedic Traditions', summary: '', content: '', status: 'draft' });
  const [settingsForm, setSettingsForm] = useState({});
  const [usersData, setUsersData] = useState({ users: [], logs: [] });
  const [toast, setToast] = useState('');

  function notify(msg) {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  }

  async function handleLogin(e) {
    e.preventDefault();
    setAuthError('');
    try {
      const res = await apiSend('/admin/auth/login', 'POST', loginForm);
      localStorage.setItem('mg_admin_token', res.token);
      localStorage.setItem('mg_admin_user', JSON.stringify(res.user));
      setToken(res.token);
      setUser(res.user);
    } catch (err) {
      setAuthError(err.message);
    }
  }

  function logout() {
    localStorage.removeItem('mg_admin_token');
    localStorage.removeItem('mg_admin_user');
    setToken('');
    setUser(null);
  }

  useEffect(() => {
    if (!token) return;
    if (tab === 'dashboard') {
      apiGet('/admin/dashboard', token).then(setDashboard).catch(() => {});
    } else if (tab === 'services') {
      apiGet('/admin/services', token).then((d) => setServices(d.services || [])).catch(() => {});
    } else if (tab === 'enquiries') {
      apiGet(`/admin/enquiries?status=${encodeURIComponent(enqFilter)}`, token).then((d) => setEnquiries(d.enquiries || [])).catch(() => {});
    } else if (tab === 'calendar') {
      apiGet(`/admin/calendar?year=2027&month=${calMonth}`, token).then((d) => setCalendarDates(d.dates || [])).catch(() => {});
    } else if (tab === 'rashibhavishya') {
      apiGet(`/admin/predictions?year=2027&rashi_slug=${rashiFilter}`, token).then((d) => setPredictions(d.predictions || [])).catch(() => {});
    } else if (tab === 'articles') {
      apiGet('/admin/articles', token).then((d) => setArticles(d.articles || [])).catch(() => {});
    } else if (tab === 'settings') {
      apiGet('/settings').then(setSettingsForm).catch(() => {});
    } else if (tab === 'users') {
      apiGet('/admin/users', token).then(setUsersData).catch(() => {});
    }
  }, [token, tab, enqFilter, calMonth, rashiFilter]);

  if (!token || !user) {
    return (
      <div className="section" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: 'var(--bg-sandalwood)' }}>
        <div className="card" style={{ width: '100%', maxWidth: 420 }}>
          <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
            <div className="brand-om" style={{ margin: '0 auto 0.5rem' }}>ॐ</div>
            <h1 style={{ fontSize: '2rem' }}>Muley Guruji Admin</h1>
            <p style={{ fontSize: '0.88rem', color: 'var(--muted-text)', margin: 0 }}>
              Secure CMS &amp; Enquiry Management Portal
            </p>
          </div>
          {authError && <div style={{ padding: '0.65rem', background: '#FDE8E8', color: '#8A1C1C', borderRadius: 8, marginBottom: '1rem', fontSize: '0.88rem' }}>{authError}</div>}
          <form onSubmit={handleLogin}>
            <div className="form-field">
              <label htmlFor="adm-email">Admin Email</label>
              <input id="adm-email" type="email" className="form-control" required value={loginForm.email} onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })} />
            </div>
            <div className="form-field">
              <label htmlFor="adm-pass">Password</label>
              <input id="adm-pass" type="password" className="form-control" required value={loginForm.password} onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })} placeholder="GurujiAdmin@2027" />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Sign In to Admin</button>
          </form>
          <div style={{ marginTop: '1rem', padding: '0.75rem', borderRadius: 8, background: 'var(--bg-sandalwood)', fontSize: '0.78rem', color: 'var(--muted-text)' }}>
            Demo Roles (pw: <code>GurujiAdmin@2027</code>):<br />
            <code>admin@muleyguruji.com</code> (Super Admin)<br />
            <code>editor@muleyguruji.com</code> (Content Editor)<br />
            <code>reviewer@muleyguruji.com</code> (Reviewer)<br />
            <code>enquiries@muleyguruji.com</code> (Enquiry Manager)
          </div>
          <div style={{ textAlign: 'center', marginTop: '1rem' }}>
            <Link to="/" style={{ fontSize: '0.85rem', color: 'var(--maroon)' }}>← Back to Public Website</Link>
          </div>
        </div>
      </div>
    );
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'services', label: 'Puja & Yadnya', icon: Sparkles },
    { id: 'calendar', label: 'Calendar & Muhurta', icon: Calendar },
    { id: 'rashibhavishya', label: 'Rashibhavishya', icon: Compass },
    { id: 'articles', label: 'Knowledge Centre', icon: BookOpen },
    { id: 'enquiries', label: 'Enquiries', icon: Inbox },
    { id: 'settings', label: 'Website Settings', icon: Settings },
    { id: 'users', label: 'Users & Audit', icon: Users },
  ];

  async function saveService(e) {
    e.preventDefault();
    try {
      await apiSend(`/admin/services/${editingService.id}`, 'PUT', editingService, token);
      notify('Service saved successfully.');
      setEditingService(null);
      const d = await apiGet('/admin/services', token);
      setServices(d.services || []);
    } catch (err) { notify(err.message); }
  }

  async function updateEnquiry(id, patch) {
    try {
      await apiSend(`/admin/enquiries/${id}`, 'PATCH', patch, token);
      notify('Enquiry updated.');
      const d = await apiGet(`/admin/enquiries?status=${encodeURIComponent(enqFilter)}`, token);
      setEnquiries(d.enquiries || []);
    } catch (err) { notify(err.message); }
  }

  async function exportCsv() {
    const res = await fetch('/api/admin/enquiries/export', { headers: { Authorization: `Bearer ${token}` } });
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'muley-guruji-enquiries.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  async function saveCalendar(e) {
    e.preventDefault();
    try {
      await apiSend('/admin/calendar', 'POST', calForm, token);
      notify('Calendar entry saved.');
      const d = await apiGet(`/admin/calendar?year=2027&month=${calMonth}`, token);
      setCalendarDates(d.dates || []);
    } catch (err) { notify(err.message); }
  }

  async function savePrediction(e) {
    e.preventDefault();
    try {
      await apiSend(`/admin/predictions/${editingPred.id}`, 'PUT', editingPred, token);
      notify('Prediction updated.');
      setEditingPred(null);
      const d = await apiGet(`/admin/predictions?year=2027&rashi_slug=${rashiFilter}`, token);
      setPredictions(d.predictions || []);
    } catch (err) { notify(err.message); }
  }

  async function createArticle(e) {
    e.preventDefault();
    try {
      await apiSend('/admin/articles', 'POST', articleForm, token);
      notify('Article saved.');
      setArticleForm({ title: '', slug: '', category: 'Vedic Traditions', summary: '', content: '', status: 'draft' });
      const d = await apiGet('/admin/articles', token);
      setArticles(d.articles || []);
    } catch (err) { notify(err.message); }
  }

  async function saveSettings(e) {
    e.preventDefault();
    try {
      await apiSend('/admin/settings', 'PUT', settingsForm, token);
      notify('Website settings saved.');
    } catch (err) { notify(err.message); }
  }

  return (
    <div className="admin-shell">
      {/* Maroon Sidebar matching Panel 9 of Reference Board */}
      <aside className="admin-sidebar">
        <div>
          <div style={{ padding: '0 0.5rem 1.25rem', borderBottom: '1px solid rgba(255,255,255,0.14)', marginBottom: '1rem' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', fontWeight: 700 }}>ॐ Muley Guruji</div>
            <div style={{ fontSize: '0.78rem', opacity: 0.85 }}>{user.name}</div>
            <span className="badge" style={{ marginTop: '0.4rem', background: 'rgba(255,255,255,0.14)', color: '#F5E3C0', borderColor: 'transparent', fontSize: '0.7rem' }}>
              {user.role}
            </span>
          </div>

          <nav className="admin-nav">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.65rem',
                    padding: '0.65rem 0.85rem', borderRadius: 10, border: 'none', cursor: 'pointer',
                    background: active ? 'rgba(255,253,249,0.18)' : 'transparent',
                    color: '#FFFDF9', fontWeight: active ? 700 : 500, textAlign: 'left',
                  }}
                >
                  <Icon size={17} color={active ? '#E6C770' : '#FFFDF9'} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div style={{ display: 'grid', gap: '0.5rem', borderTop: '1px solid rgba(255,255,255,0.14)', paddingTop: '1rem' }}>
          <Link to="/" className="nav-link" style={{ color: '#F5E3C0', fontSize: '0.88rem' }}>
            <ExternalLink size={15} /> View Public Site
          </Link>
          <button type="button" onClick={logout} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 0.85rem', borderRadius: 10, border: 'none', background: 'rgba(0,0,0,0.2)', color: '#FFFDF9', cursor: 'pointer' }}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        {toast && (
          <div role="status" style={{ position: 'fixed', top: 16, right: 20, zIndex: 90, background: 'var(--maroon)', color: '#FFFDF9', padding: '0.75rem 1.25rem', borderRadius: 10, boxShadow: 'var(--shadow-elevated)' }}>
            {toast}
          </div>
        )}

        {tab === 'dashboard' && dashboard && (
          <div>
            <h1 style={{ fontSize: '2.1rem', marginBottom: '1.25rem' }}>Dashboard</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '1rem', marginBottom: '1.75rem' }}>
              <div className="card"><div style={{ fontSize: '0.85rem', color: 'var(--muted-text)' }}>Total Enquiries</div><div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--maroon)' }}>{dashboard.stats.totalEnquiries}</div></div>
              <div className="card"><div style={{ fontSize: '0.85rem', color: 'var(--muted-text)' }}>New Enquiries</div><div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--saffron)' }}>{dashboard.stats.newEnquiries}</div></div>
              <div className="card"><div style={{ fontSize: '0.85rem', color: 'var(--muted-text)' }}>Published Pages</div><div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--maroon)' }}>{dashboard.stats.publishedPages}</div></div>
              <div className="card"><div style={{ fontSize: '0.85rem', color: 'var(--muted-text)' }}>Calendar Updates</div><div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--maroon)' }}>{dashboard.stats.calendarUpdates}</div></div>
            </div>

            <div className="card">
              <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>Recent Enquiries</h2>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--gold-soft)', textAlign: 'left' }}>
                    <th style={{ padding: '0.6rem' }}>Name</th>
                    <th style={{ padding: '0.6rem' }}>Service</th>
                    <th style={{ padding: '0.6rem' }}>Preferred Date</th>
                    <th style={{ padding: '0.6rem' }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {dashboard.recentEnquiries.map((e) => (
                    <tr key={e.id} style={{ borderBottom: '1px solid rgba(197,155,39,0.15)' }}>
                      <td style={{ padding: '0.6rem', fontWeight: 600 }}>{e.full_name}</td>
                      <td style={{ padding: '0.6rem' }}>{e.interested_service}</td>
                      <td style={{ padding: '0.6rem' }}>{e.preferred_date || '—'}</td>
                      <td style={{ padding: '0.6rem' }}><span className="badge">{e.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'services' && (
          <div>
            <h1 style={{ fontSize: '2.1rem', marginBottom: '1rem' }}>Puja, Vidhi, Yadnya &amp; Vastu Editor</h1>
            {editingService && (
              <form className="card" onSubmit={saveService} style={{ marginBottom: '1.5rem' }}>
                <h2>Editing: {editingService.title}</h2>
                <div className="form-field"><label>Title</label><input className="form-control" value={editingService.title} onChange={(e) => setEditingService({ ...editingService, title: e.target.value })} /></div>
                <div className="form-field"><label>Short Description</label><textarea className="form-control" rows={2} value={editingService.short_description} onChange={(e) => setEditingService({ ...editingService, short_description: e.target.value })} /></div>
                <div className="form-field"><label>Overview</label><textarea className="form-control" rows={3} value={editingService.overview || ''} onChange={(e) => setEditingService({ ...editingService, overview: e.target.value })} /></div>
                <div className="form-field">
                  <label>Publication Status</label>
                  <select className="form-control" value={editingService.status} onChange={(e) => setEditingService({ ...editingService, status: e.target.value })}>
                    <option value="draft">Draft</option>
                    <option value="in_review">In Review</option>
                    <option value="published">Published</option>
                  </select>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <button type="submit" className="btn btn-primary"><Save size={15} /> Save Changes</button>
                  <button type="button" className="btn btn-secondary" onClick={() => setEditingService(null)}>Cancel</button>
                </div>
              </form>
            )}
            <div className="card" style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--gold-soft)', textAlign: 'left' }}>
                    <th style={{ padding: '0.6rem' }}>Title</th>
                    <th style={{ padding: '0.6rem' }}>Category</th>
                    <th style={{ padding: '0.6rem' }}>Status</th>
                    <th style={{ padding: '0.6rem' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {services.map((s) => (
                    <tr key={s.id} style={{ borderBottom: '1px solid rgba(197,155,39,0.15)' }}>
                      <td style={{ padding: '0.6rem', fontWeight: 600 }}>{s.title}</td>
                      <td style={{ padding: '0.6rem' }}>{s.category_slug}</td>
                      <td style={{ padding: '0.6rem' }}><span className="badge">{s.status}</span></td>
                      <td style={{ padding: '0.6rem', display: 'flex', gap: '0.5rem' }}>
                        <button type="button" className="btn btn-secondary" style={{ minHeight: 34, padding: '0.2rem 0.75rem', fontSize: '0.8rem' }} onClick={() => setEditingService(s)}>Edit</button>
                        <Link to={`/${s.category_slug}/${s.slug}`} target="_blank" style={{ fontSize: '0.82rem', color: 'var(--maroon)', alignSelf: 'center' }}>Preview</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'enquiries' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
              <h1 style={{ fontSize: '2.1rem', margin: 0 }}>Enquiries Manager</h1>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <select className="form-control" style={{ width: 'auto' }} value={enqFilter} onChange={(e) => setEnqFilter(e.target.value)}>
                  {['All', 'New', 'Contacted', 'Follow-up', 'Converted', 'Closed'].map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <button type="button" className="btn btn-primary" onClick={exportCsv}><Download size={16} /> Export CSV</button>
              </div>
            </div>

            <div style={{ display: 'grid', gap: '0.85rem' }}>
              {enquiries.map((e) => (
                <div key={e.id} className="card" style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '1rem', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 700, color: 'var(--maroon)', fontSize: '1.05rem' }}>{e.full_name} • {e.mobile}</div>
                    <div style={{ fontSize: '0.88rem', color: 'var(--muted-text)' }}>
                      {e.interested_service} • {e.city || '—'} • Preferred: {e.preferred_date || 'Flexible'} • Source: {e.source_page}
                    </div>
                    {e.message && <p style={{ margin: '0.4rem 0 0', fontSize: '0.9rem' }}>{e.message}</p>}
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    <select className="form-control" style={{ width: 'auto' }} value={e.status} onChange={(ev) => updateEnquiry(e.id, { status: ev.target.value })}>
                      {['New', 'Contacted', 'Follow-up', 'Converted', 'Closed'].map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <a href={buildWhatsAppUrl(e.mobile, `Namaste ${e.full_name}, regarding your enquiry for ${e.interested_service} with Muley Guruji...`)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" style={{ minHeight: 38, padding: '0.3rem 0.85rem', fontSize: '0.82rem' }}>
                      WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'calendar' && (
          <div>
            <h1 style={{ fontSize: '2.1rem', marginBottom: '1rem' }}>Calendar &amp; Panchang Editor (2027)</h1>
            <form className="card" onSubmit={saveCalendar} style={{ marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.45rem' }}>Add / Update Panchang Date</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem' }}>
                <div className="form-field"><label>Date</label><input type="date" className="form-control" value={calForm.gregorian_date} onChange={(e) => setCalForm({ ...calForm, gregorian_date: e.target.value })} /></div>
                <div className="form-field"><label>Observance / Festival</label><input className="form-control" value={calForm.observance} onChange={(e) => setCalForm({ ...calForm, observance: e.target.value })} /></div>
                <div className="form-field"><label>Tithi</label><input className="form-control" value={calForm.tithi} onChange={(e) => setCalForm({ ...calForm, tithi: e.target.value })} /></div>
                <div className="form-field"><label>Nakshatra</label><input className="form-control" value={calForm.nakshatra} onChange={(e) => setCalForm({ ...calForm, nakshatra: e.target.value })} /></div>
                <div className="form-field"><label>Rahu Kaal</label><input className="form-control" value={calForm.rahu_kaal} onChange={(e) => setCalForm({ ...calForm, rahu_kaal: e.target.value })} /></div>
                <div className="form-field"><label>Type</label>
                  <select className="form-control" value={calForm.date_type} onChange={(e) => setCalForm({ ...calForm, date_type: e.target.value })}>
                    <option value="regular">Regular</option><option value="festival">Festival</option><option value="auspicious">Auspicious</option><option value="important">Important</option>
                  </select>
                </div>
                <div className="form-field"><label>Status</label>
                  <select className="form-control" value={calForm.status} onChange={(e) => setCalForm({ ...calForm, status: e.target.value })}>
                    <option value="draft">Draft</option><option value="in_review">In Review</option><option value="published">Published</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="btn btn-primary"><Save size={15} /> Save Panchang Date</button>
            </form>

            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <h2 style={{ fontSize: '1.45rem', margin: 0 }}>2027 Entries</h2>
                <select className="form-control" style={{ width: 'auto' }} value={calMonth} onChange={(e) => setCalMonth(Number(e.target.value))}>
                  {Array.from({ length: 12 }).map((_, i) => <option key={i + 1} value={i + 1}>Month {i + 1}</option>)}
                </select>
              </div>
              {calendarDates.map((d) => (
                <div key={d.id} style={{ padding: '0.6rem 0', borderBottom: '1px solid var(--gold-soft)', display: 'flex', justifyContent: 'space-between' }}>
                  <span><strong>{d.gregorian_date}</strong> — {d.observance} ({d.tithi}, {d.nakshatra})</span>
                  <span className="badge">{d.status}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'rashibhavishya' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h1 style={{ fontSize: '2.1rem', margin: 0 }}>Rashibhavishya 2027 Editor</h1>
              <select className="form-control" style={{ width: 'auto' }} value={rashiFilter} onChange={(e) => setRashiFilter(e.target.value)}>
                {['mesh', 'vrishabh', 'mithun', 'karka', 'simha', 'kanya', 'tula', 'vrishchik', 'dhanu', 'makar', 'kumbha', 'meen'].map((r) => (
                  <option key={r} value={r}>{r.toUpperCase()}</option>
                ))}
              </select>
            </div>
            {editingPred && (
              <form className="card" onSubmit={savePrediction} style={{ marginBottom: '1.5rem' }}>
                <h2>Edit: {editingPred.title}</h2>
                <div className="form-field"><label>Title</label><input className="form-control" value={editingPred.title} onChange={(e) => setEditingPred({ ...editingPred, title: e.target.value })} /></div>
                <div className="form-field"><label>Summary</label><textarea className="form-control" rows={2} value={editingPred.summary || ''} onChange={(e) => setEditingPred({ ...editingPred, summary: e.target.value })} /></div>
                <div className="form-field"><label>Guruji Guidance</label><textarea className="form-control" rows={2} value={editingPred.guruji_guidance || ''} onChange={(e) => setEditingPred({ ...editingPred, guruji_guidance: e.target.value })} /></div>
                <button type="submit" className="btn btn-primary"><Save size={15} /> Save</button>
              </form>
            )}
            <div className="card">
              {predictions.map((p) => (
                <div key={p.id} style={{ padding: '0.6rem 0', borderBottom: '1px solid var(--gold-soft)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span><strong>{p.title}</strong> ({p.month ? `Month ${p.month}` : 'Annual'})</span>
                  <button type="button" className="btn btn-secondary" style={{ minHeight: 34, padding: '0.2rem 0.75rem', fontSize: '0.8rem' }} onClick={() => setEditingPred(p)}>Edit</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'articles' && (
          <div>
            <h1 style={{ fontSize: '2.1rem', marginBottom: '1rem' }}>Knowledge Centre</h1>
            <form className="card" onSubmit={createArticle} style={{ marginBottom: '1.5rem' }}>
              <h2>New Article</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div className="form-field"><label>Title</label><input className="form-control" required value={articleForm.title} onChange={(e) => setArticleForm({ ...articleForm, title: e.target.value })} /></div>
                <div className="form-field"><label>Slug</label><input className="form-control" required value={articleForm.slug} onChange={(e) => setArticleForm({ ...articleForm, slug: e.target.value })} placeholder="my-article-slug" /></div>
              </div>
              <div className="form-field"><label>Summary</label><textarea className="form-control" rows={2} value={articleForm.summary} onChange={(e) => setArticleForm({ ...articleForm, summary: e.target.value })} /></div>
              <button type="submit" className="btn btn-primary"><Plus size={15} /> Create Article</button>
            </form>
            <div className="card">
              {articles.map((a) => (
                <div key={a.id} style={{ padding: '0.65rem 0', borderBottom: '1px solid var(--gold-soft)', display: 'flex', justifyContent: 'space-between' }}>
                  <span><strong>{a.title}</strong> • {a.category}</span>
                  <span className="badge">{a.status}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'settings' && (
          <form className="card" onSubmit={saveSettings}>
            <h1 style={{ fontSize: '2.1rem', marginBottom: '1rem' }}>Website Settings</h1>
            <div className="form-field"><label>Brand Name</label><input className="form-control" value={settingsForm.brand_name || ''} onChange={(e) => setSettingsForm({ ...settingsForm, brand_name: e.target.value })} /></div>
            <div className="form-field"><label>Phone</label><input className="form-control" value={settingsForm.phone || ''} onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })} /></div>
            <div className="form-field"><label>WhatsApp Number (digits only)</label><input className="form-control" value={settingsForm.whatsapp_number || ''} onChange={(e) => setSettingsForm({ ...settingsForm, whatsapp_number: e.target.value })} /></div>
            <div className="form-field"><label>Email</label><input className="form-control" value={settingsForm.email || ''} onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })} /></div>
            <div className="form-field"><label>Address</label><input className="form-control" value={settingsForm.address || ''} onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })} /></div>
            <button type="submit" className="btn btn-primary"><Save size={15} /> Save Settings</button>
          </form>
        )}

        {tab === 'users' && (
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            <div className="card">
              <h1 style={{ fontSize: '2.1rem', marginBottom: '1rem' }}>Admin Users &amp; Roles</h1>
              {usersData.users.map((u) => (
                <div key={u.id} style={{ padding: '0.6rem 0', borderBottom: '1px solid var(--gold-soft)', display: 'flex', justifyContent: 'space-between' }}>
                  <span><strong>{u.name}</strong> ({u.email})</span>
                  <span className="badge">{u.role}</span>
                </div>
              ))}
            </div>
            <div className="card">
              <h2 style={{ fontSize: '1.5rem' }}>Audit Trail</h2>
              {usersData.logs.map((l) => (
                <div key={l.id} style={{ padding: '0.45rem 0', borderBottom: '1px solid rgba(197,155,39,0.15)', fontSize: '0.85rem' }}>
                  <strong>{l.action}</strong> {l.entity_type} #{l.entity_id} by {l.user_name} — {l.details} <span style={{ color: 'var(--muted-text)' }}>({l.created_at})</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
