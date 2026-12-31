import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './i18n/LanguageContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import RitualDetailPage from './pages/RitualDetailPage';
import RashibhavishyaPage from './pages/RashibhavishyaPage';
import RashiDetailPage from './pages/RashiDetailPage';
import CalendarPage from './pages/CalendarPage';
import VastuPage from './pages/VastuPage';
import { AboutPage, ContactPage, KnowledgeCentrePage, SearchPage, LegalPage } from './pages/StaticPages';
import AdminApp from './pages/admin/AdminApp';

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/admin/*" element={<AdminApp />} />
          <Route
            path="*"
            element={
              <Layout>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/puja-vidhi" element={<ServicesPage category="puja-vidhi" />} />
                  <Route path="/puja-vidhi/:slug" element={<RitualDetailPage category="puja-vidhi" />} />
                  <Route path="/yadnya-havan" element={<ServicesPage category="yadnya-havan" />} />
                  <Route path="/yadnya-havan/:slug" element={<RitualDetailPage category="yadnya-havan" />} />
                  <Route path="/vastu" element={<VastuPage />} />
                  <Route path="/vastu/:slug" element={<RitualDetailPage category="vastu" />} />
                  <Route path="/jyotish" element={<RashibhavishyaPage />} />
                  <Route path="/jyotish/rashibhavishya/:year/:rashi" element={<RashiDetailPage />} />
                  <Route path="/jyotish/rashibhavishya/:year/:rashi/:month" element={<RashiDetailPage />} />
                  <Route path="/hindu-calendar/:year/:month" element={<CalendarPage />} />
                  <Route path="/about-guruji" element={<AboutPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/knowledge-centre" element={<KnowledgeCentrePage />} />
                  <Route path="/search" element={<SearchPage />} />
                  <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
                  <Route path="/terms" element={<LegalPage type="terms" />} />
                </Routes>
              </Layout>
            }
          />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
