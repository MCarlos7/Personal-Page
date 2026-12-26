import React from 'react';
import { FiBookOpen, FiGlobe, FiShield } from 'react-icons/fi';
import '../styles/Education.css';
import { useLanguage } from '../i18n/LanguageContext';

const copy = {
  es: {
    eyebrow: '05 — FORMACIÓN',
    headingTop: 'Una base sólida.',
    headingBottom: 'Siempre creciendo.',
    degreeTag: 'LICENCIATURA · EN CURSO',
    graduation: 'EGRESO ESTIMADO · 2027',
    degree: 'Ingeniería en Computación',
    institution: 'Centro Universitario de Ciencias Exactas e Ingenierías · Universidad de Guadalajara',
    internship: 'Prácticas profesionales en curso en Zinois, previas a titulación.',
    courseworkLabel: 'ÁREAS DE ESTUDIO',
    coursework:
      'Machine Learning · Ingeniería de software · Bases de datos · Ciberseguridad · Desarrollo de videojuegos',
    extrasEyebrow: 'CERTIFICACIONES & EXTRAS',
    oracleTitle: 'Bases de datos con Oracle',
    oracleText: 'Programa de Voluntariado Oracle (completado).',
    securityTitle: 'Ciberseguridad & ethical hacking',
    securityText: 'BIG School · Abril 2026 (completado).',
    languagesTitle: 'Idiomas',
    languagesText: 'Español nativo · Inglés B1.',
    interestsLabel: 'ME INTERESA',
    interests: 'Ciencia de datos · IA · redes neuronales · videojuegos',
  },
  en: {
    eyebrow: '05 — EDUCATION',
    headingTop: 'A solid foundation.',
    headingBottom: 'Always growing.',
    degreeTag: 'B.S. · IN PROGRESS',
    graduation: 'EXPECTED GRADUATION · 2027',
    degree: 'B.S. in Computer Engineering',
    institution: 'University Center for Exact Sciences and Engineering · University of Guadalajara',
    internship: 'Completing professional internship at Zinois prior to degree conferral.',
    courseworkLabel: 'RELEVANT COURSEWORK',
    coursework:
      'Software Engineering · Databases · Machine Learning · Cybersecurity · Game Development',
    extrasEyebrow: 'CERTIFICATIONS & EXTRAS',
    oracleTitle: 'Databases with Oracle',
    oracleText: 'Oracle Volunteering Program (completed).',
    securityTitle: 'Cybersecurity & Ethical Hacking',
    securityText: 'BIG School · Apr 2026 (completed).',
    languagesTitle: 'Languages',
    languagesText: 'Spanish (native) · English (B1).',
    interestsLabel: 'INTERESTS',
    interests: 'Data science · AI · neural networks · game development',
  },
};

function Education() {
  const { lang } = useLanguage();
  const t = copy[lang];

  return (
    <section className="content-section section-wrap section-ink" id="education">
      <div className="section-heading">
        <p className="eyebrow"><span className="eyebrow-mark" /> {t.eyebrow}</p>
        <span className="section-index">05</span>
      </div>

      <div className="education-layout">
        <div className="education-main">
          <h2 className="display-heading">{t.headingTop}<span>{t.headingBottom}</span></h2>
          <article className="education-card">
            <div className="education-card-top">
              <span>{t.degreeTag}</span>
              <span>{t.graduation}</span>
            </div>
            <FiBookOpen className="education-icon" aria-hidden="true" />
            <h3>{t.degree}</h3>
            <p>{t.institution}</p>
            <p>{t.internship}</p>
            <div className="education-coursework">
              <span>{t.courseworkLabel}</span>
              <p>{t.coursework}</p>
            </div>
          </article>
        </div>

        <aside className="education-extras">
          <p className="eyebrow"><span className="eyebrow-mark" /> {t.extrasEyebrow}</p>
          <article className="extra-item">
            <FiBookOpen aria-hidden="true" />
            <div>
              <h3>{t.oracleTitle}</h3>
              <p>{t.oracleText}</p>
            </div>
          </article>
          <article className="extra-item">
            <FiShield aria-hidden="true" />
            <div>
              <h3>{t.securityTitle}</h3>
              <p>{t.securityText}</p>
            </div>
          </article>
          <article className="extra-item">
            <FiGlobe aria-hidden="true" />
            <div>
              <h3>{t.languagesTitle}</h3>
              <p>{t.languagesText}</p>
            </div>
          </article>
          <div className="interests">
            <span>{t.interestsLabel}</span>
            <p>{t.interests}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default Education;
