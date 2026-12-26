import React, { useState } from 'react';
import { FiDownload, FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import '../styles/Sidebar.css';
import { useLanguage } from '../i18n/LanguageContext';

const copy = {
  es: {
    brandLabel: 'Carlos Mariscal, inicio',
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
    navLabel: 'Navegación principal',
    themeToDark: 'Activar tema oscuro',
    themeToLight: 'Activar tema claro',
    themeDarkTitle: 'Tema oscuro',
    themeLightTitle: 'Tema claro',
    languageLabel: 'Cambiar a inglés',
    languageTitle: 'Ver en inglés',
    items: [
      { label: 'Perfil', href: '#about', id: 'about' },
      { label: 'Experiencia', href: '#experience', id: 'experience' },
      { label: 'Stack', href: '#skills', id: 'skills' },
      { label: 'Proyectos', href: '#projects', id: 'projects' },
      { label: 'Formación', href: '#education', id: 'education' },
      { label: 'Contacto', href: '#contact', id: 'contact' },
    ],
  },
  en: {
    brandLabel: 'Carlos Mariscal, home',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    navLabel: 'Main navigation',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    themeDarkTitle: 'Dark theme',
    themeLightTitle: 'Light theme',
    languageLabel: 'Switch to Spanish',
    languageTitle: 'Ver en español',
    items: [
      { label: 'Profile', href: '#about', id: 'about' },
      { label: 'Experience', href: '#experience', id: 'experience' },
      { label: 'Stack', href: '#skills', id: 'skills' },
      { label: 'Projects', href: '#projects', id: 'projects' },
      { label: 'Education', href: '#education', id: 'education' },
      { label: 'Contact', href: '#contact', id: 'contact' },
    ],
  },
};

function Sidebar({ activeSection, theme, setTheme }) {
  const { lang, setLang } = useLanguage();
  const t = copy[lang];
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleTheme = () => {
    setTheme((currentTheme) => currentTheme === 'light' ? 'dark' : 'light');
  };

  const toggleLanguage = () => {
    setLang(lang === 'es' ? 'en' : 'es');
  };

  const cvFile = `CV-Carlos-Mariscal-${lang.toUpperCase()}.pdf`;

  return (
    <header className="site-header">
      <div className="nav-inner">
        <a className="brand-mark" href="#home" aria-label={t.brandLabel}>
          <span>CM</span>
          <small>CARLOS<br />MARISCAL</small>
        </a>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          aria-label={menuOpen ? t.menuClose : t.menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>

        <nav
          id="site-navigation"
          className={`site-navigation${menuOpen ? ' is-open' : ''}`}
          aria-label={t.navLabel}
        >
          {t.items.map((item) => (
            <a
              href={item.href}
              key={item.id}
              className={activeSection === item.id ? 'is-active' : ''}
              aria-current={activeSection === item.id ? 'location' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="language-toggle"
            type="button"
            onClick={toggleLanguage}
            aria-label={t.languageLabel}
            title={t.languageTitle}
          >
            {lang === 'es' ? 'EN' : 'ES'}
          </button>
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? t.themeToDark : t.themeToLight}
            title={theme === 'light' ? t.themeDarkTitle : t.themeLightTitle}
          >
            {theme === 'light'
              ? <FiMoon aria-hidden="true" />
              : <FiSun aria-hidden="true" />}
          </button>
          <a
            className="nav-cv"
            href={`${process.env.PUBLIC_URL}/${cvFile}`}
            download={cvFile}
          >
            <span>CV</span><FiDownload aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}

export default Sidebar;
