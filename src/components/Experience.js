import React from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import '../styles/Experience.css';
import { useLanguage } from '../i18n/LanguageContext';

const copy = {
  es: {
    eyebrow: '02 — EXPERIENCIA',
    headingTop: 'Trabajo con propósito.',
    headingBottom: 'Aprendizaje continuo.',
    intro: 'Experiencia construyendo software para clientes reales, del requerimiento a producción.',
    tagsLabel: 'Habilidades relacionadas',
    items: [
      {
        period: 'NOV 2026 — ACTUAL',
        title: 'Desarrollador Full Stack',
        organization: 'Zinois',
        description:
          'Desarrollo aplicaciones web de extremo a extremo para distintos clientes (interfaces responsivas, lógica de negocio, APIs REST y bases de datos relacionales), llevando entregas revisadas directo a producción. Colaboro con mi equipo y en sesiones con clientes para definir requerimientos, mejorar flujos de usuario y entregar servicios probados, documentados y contenerizados con Docker y Git/GitHub, integrando agentes de IA para automatizar procesos.',
        tags: ['React · Vue · MUI', 'FastAPI · PostgreSQL', 'Docker · Agentes de IA'],
      },
      {
        period: 'ENE — JUN 2026',
        title: 'Soporte de TI (Servicio Social)',
        organization: 'UDG',
        description:
          'Brindé soporte técnico a estudiantes y docentes mediante diagnóstico de hardware y software, mantenimiento preventivo y actualización de sistemas operativos en laboratorios de cómputo.',
        tags: ['Soporte técnico', 'Mantenimiento preventivo', 'Sistemas operativos'],
      },
      {
        period: '2022 — ACTUAL',
        title: 'Courier Internacional (Freelance)',
        organization: 'Easyflyers',
        description:
          'Coordino entregas internacionales críticas bajo plazos estrictos, gestionando logística e imprevistos en tiempo real.',
        tags: ['Logística internacional', 'Resolución de imprevistos', 'Gestión del tiempo'],
      },
    ],
  },
  en: {
    eyebrow: '02 — EXPERIENCE',
    headingTop: 'Purposeful work.',
    headingBottom: 'Continuous learning.',
    intro: 'Experience building software for real clients, from requirements to production.',
    tagsLabel: 'Related skills',
    items: [
      {
        period: 'NOV 2026 — PRESENT',
        title: 'Full Stack Developer',
        organization: 'Zinois',
        description:
          'Build end-to-end web applications across client engagements — responsive interfaces, business logic, REST APIs, and relational databases — shipping reviewed code directly to production. Collaborate with the engineering team and meet directly with clients to define requirements, improve user flows, and deliver tested, documented, containerized services with Docker and Git/GitHub, integrating AI agents to automate operational workflows.',
        tags: ['React · Vue · MUI', 'FastAPI · PostgreSQL', 'Docker · AI Agents'],
      },
      {
        period: 'JAN — JUN 2026',
        title: 'IT Support (Social Service)',
        organization: 'UDG',
        description:
          'Provided technical support to students and faculty through hardware/software diagnostics, preventive maintenance, and OS updates across university computer labs.',
        tags: ['Technical Support', 'Preventive Maintenance', 'Operating Systems'],
      },
      {
        period: '2022 — PRESENT',
        title: 'On Board Courier (Freelance)',
        organization: 'Easyflyers',
        description:
          'Coordinate time-critical international deliveries under strict deadlines, managing logistics and real-time contingencies.',
        tags: ['International Logistics', 'Contingency Management', 'Time Management'],
      },
    ],
  },
};

function Experience() {
  const { lang } = useLanguage();
  const t = copy[lang];

  return (
    <section className="content-section section-wrap section-ink" id="experience">
      <div className="section-heading">
        <p className="eyebrow"><span className="eyebrow-mark" /> {t.eyebrow}</p>
        <span className="section-index">02</span>
      </div>

      <div className="experience-intro">
        <h2 className="display-heading">
          {t.headingTop}
          <span>{t.headingBottom}</span>
        </h2>
        <p>{t.intro}</p>
      </div>

      <div className="experience-list">
        {t.items.map((item, index) => (
          <article className="experience-item" key={item.title}>
            <span className="experience-number">0{index + 1}</span>
            <span className="experience-period">{item.period}</span>
            <div className="experience-detail">
              <div className="experience-title-row">
                <h3>{item.title}</h3>
                <span>{item.organization}</span>
              </div>
              <p>{item.description}</p>
              <ul className="tag-list" aria-label={t.tagsLabel}>
                {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </div>
            <FiArrowUpRight className="experience-arrow" aria-hidden="true" />
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
