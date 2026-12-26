import React from 'react';
import { FiArrowDownRight, FiArrowUpRight, FiMapPin } from 'react-icons/fi';
import '../styles/Home.css';
import { useLanguage } from '../i18n/LanguageContext';

const copy = {
  es: {
    topline: 'PORTAFOLIO · 2026',
    location: 'GUADALAJARA, MÉXICO',
    eyebrow: 'INGENIERÍA EN COMPUTACIÓN',
    intro: (
      <>
        Construyo aplicaciones web completas, de la interfaz al servidor, con{' '}
        <strong>buenos fundamentos</strong> y atención a los problemas que vale la pena resolver.
      </>
    ),
    projects: 'Ver proyectos',
    profile: 'Conocer mi perfil',
    profileLabel: 'Perfil profesional',
    captionTop: 'DESARROLLADOR FULL STACK',
    captionBottom: 'WEB · DATOS · IA',
    availability: 'Abierto a nuevas oportunidades de desarrollo de software.',
    talk: 'Hablemos',
    stack: 'REACT · VUE · TYPESCRIPT · FASTAPI · POSTGRESQL · DOCKER',
    explore: 'DESLIZA PARA EXPLORAR ↓',
    exploreLabel: 'Desplazarse a la siguiente sección',
  },
  en: {
    topline: 'PORTFOLIO · 2026',
    location: 'GUADALAJARA, MEXICO',
    eyebrow: 'COMPUTER ENGINEERING',
    intro: (
      <>
        I build complete web applications, from interface to server, with{' '}
        <strong>solid fundamentals</strong> and attention to problems worth solving.
      </>
    ),
    projects: 'View projects',
    profile: 'Get to know me',
    profileLabel: 'Professional profile',
    captionTop: 'FULL STACK DEVELOPER',
    captionBottom: 'WEB · DATA · AI',
    availability: 'Open to new software development opportunities.',
    talk: "Let's talk",
    stack: 'REACT · VUE · TYPESCRIPT · FASTAPI · POSTGRESQL · DOCKER',
    explore: 'SCROLL TO EXPLORE ↓',
    exploreLabel: 'Scroll to the next section',
  },
};

function Home() {
  const { lang } = useLanguage();
  const t = copy[lang];

  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-topline">
        <span>{t.topline}</span>
        <span><FiMapPin aria-hidden="true" /> {t.location}</span>
      </div>

      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-mark" /> {t.eyebrow}</p>
          <h1>
            CARLOS
            <span className="hero-name-block">MARISCAL</span>
          </h1>
          <div className="hero-intro">
            <span className="hero-index">01 / 07</span>
            <p>{t.intro}</p>
          </div>
          <div className="hero-actions">
            <a className="button button-dark" href="#projects">
              {t.projects} <FiArrowUpRight aria-hidden="true" />
            </a>
            <a className="text-link" href="#about">
              {t.profile} <FiArrowDownRight aria-hidden="true" />
            </a>
          </div>
        </div>

        <aside className="hero-aside" aria-label={t.profileLabel}>
          <div className="hero-aside-head">
            <span>CM / 26</span>
            <span className="status-dot" />
          </div>
          <div className="hero-monogram" aria-hidden="true">CM</div>
          <div className="hero-aside-caption">
            <span>{t.captionTop}</span>
            <span>{t.captionBottom}</span>
          </div>
          <div className="hero-availability">
            <span className="availability-mark" />
            <p>{t.availability}</p>
          </div>
          <a className="hero-aside-link" href="#contact">
            {t.talk} <FiArrowUpRight aria-hidden="true" />
          </a>
        </aside>
      </div>

      <div className="hero-bottomline">
        <span>{t.stack}</span>
        <a href="#about" aria-label={t.exploreLabel}>{t.explore}</a>
      </div>
    </section>
  );
}

export default Home;
