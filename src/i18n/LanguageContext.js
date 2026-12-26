import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const meta = {
  es: {
    title: 'Carlos Mariscal | Desarrollador Full Stack',
    description:
      'Portfolio de Carlos Mariscal: Desarrollador Full Stack — experiencia, proyectos, stack y contacto.',
  },
  en: {
    title: 'Carlos Mariscal | Full Stack Developer',
    description:
      'Carlos Mariscal portfolio: Full Stack Developer — experience, projects, stack and contact.',
  },
};

export const LanguageContext = createContext({ lang: 'es', setLang: () => {} });

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('lang') === 'en' ? 'en' : 'es';
    } catch {
      return 'es';
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = meta[lang].title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', meta[lang].description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta[lang].title);
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute('content', meta[lang].description);
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.setAttribute('content', meta[lang].title);
    const twitterDescription = document.querySelector('meta[name="twitter:description"]');
    if (twitterDescription) twitterDescription.setAttribute('content', meta[lang].description);
    try {
      localStorage.setItem('lang', lang);
    } catch {
      // localStorage no disponible: el idioma simplemente no persiste.
    }
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang }), [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
