import { createContext, useContext, useEffect, useState } from 'react';
import { UI_TRANSLATIONS, SERVICE_TRANSLATIONS, RASHI_TRANSLATIONS } from './translations';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('mg_lang') || 'en');

  useEffect(() => {
    localStorage.setItem('mg_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const t = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.en;

  function tService(slug, fallbackTitle, fallbackDesc) {
    if (lang === 'en') return { title: fallbackTitle, desc: fallbackDesc };
    const entry = SERVICE_TRANSLATIONS[slug]?.[lang];
    return {
      title: entry?.title || fallbackTitle,
      desc: entry?.desc || fallbackDesc,
    };
  }

  function tRashi(slug, fallbackName) {
    if (lang === 'en') return fallbackName;
    return RASHI_TRANSLATIONS[slug]?.[lang] || fallbackName;
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, tService, tRashi }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
