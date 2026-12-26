import React from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import '../styles/About.css';
import { useLanguage } from '../i18n/LanguageContext';

const copy = {
  es: {
    eyebrow: '01 — PERFIL',
    headingTop: 'Curiosidad técnica.',
    headingBottom: 'Visión práctica.',
    lead: 'Soy Desarrollador Full Stack con experiencia construyendo y desplegando aplicaciones web completas para clientes reales, y estudiante de Ingeniería en Computación en CUCEI.',
    body: 'Participo en todo el ciclo del software: levantamiento de requerimientos, interfaces responsivas, APIs REST, bases de datos, pruebas, documentación y puesta en producción. Me adapto con rapidez a nuevos stacks (React, Vue, TypeScript, FastAPI, PostgreSQL, Docker, Git/GitHub) y colaboro de cerca tanto con el equipo técnico como con el cliente. Abierto a oportunidades de desarrollo de software donde aportar valor y seguir creciendo.',
    link: 'Mi experiencia',
    facts: [
      { number: '01', title: 'Ingeniería', detail: 'CUCEI · UdeG' },
      { number: '02', title: 'Enfoque', detail: 'Ingeniería de software' },
      { number: '03', title: 'Ubicación', detail: 'Guadalajara, México' },
    ],
  },
  en: {
    eyebrow: '01 — PROFILE',
    headingTop: 'Technical curiosity.',
    headingBottom: 'Practical vision.',
    lead: "I'm a Full Stack Developer experienced in building and shipping complete web applications for real clients, and a Computer Engineering student at CUCEI.",
    body: 'I take ownership across the software lifecycle: requirements, responsive interfaces, REST APIs, relational databases, testing, documentation, and production deployment. Fast to ramp up on unfamiliar stacks (React, Vue, TypeScript, FastAPI, PostgreSQL, Docker, Git/GitHub) and comfortable working closely with both engineering teams and clients. Open to roles where I can deliver impact and keep growing.',
    link: 'My experience',
    facts: [
      { number: '01', title: 'Engineering', detail: 'CUCEI · UdeG' },
      { number: '02', title: 'Focus', detail: 'Software Engineering' },
      { number: '03', title: 'Location', detail: 'Guadalajara, Mexico' },
    ],
  },
};

function About() {
  const { lang } = useLanguage();
  const t = copy[lang];

  return (
    <section className="content-section section-wrap" id="about">
      <div className="section-heading">
        <p className="eyebrow"><span className="eyebrow-mark" /> {t.eyebrow}</p>
        <span className="section-index">01</span>
      </div>

      <div className="about-grid">
        <h2 className="display-heading">
          {t.headingTop}
          <span>{t.headingBottom}</span>
        </h2>
        <div className="about-copy">
          <p className="about-lead">{t.lead}</p>
          <p>{t.body}</p>
          <a className="text-link" href="#experience">
            {t.link} <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="about-facts">
        {t.facts.map((fact) => (
          <div key={fact.number}>
            <span>{fact.number}</span><strong>{fact.title}</strong><small>{fact.detail}</small>
          </div>
        ))}
      </div>
    </section>
  );
}

export default About;
