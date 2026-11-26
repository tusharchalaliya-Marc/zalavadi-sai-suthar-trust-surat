import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../i18n/translations';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  // Default language is Gujarati ('gu')
  const [language, setLanguageState] = useState(() => {
    return localStorage.getItem('samaj_language') || 'gu';
  });

  const setLanguage = (lang) => {
    setLanguageState(lang);
    localStorage.setItem('samaj_language', lang);
    document.documentElement.lang = lang;
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const t = (key, fallback = '') => {
    if (translations[language] && translations[language][key] !== undefined) {
      return translations[language][key];
    }
    if (translations['en'] && translations['en'][key] !== undefined) {
      return translations['en'][key];
    }
    return fallback || key;
  };

  const isGujarati = language === 'gu';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isGujarati }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
