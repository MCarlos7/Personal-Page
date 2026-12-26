import React from 'react';
import '../styles/Skills.css';
import { useLanguage } from '../i18n/LanguageContext';

const copy = {
  es: {
    eyebrow: '03 — CAJA DE HERRAMIENTAS',
    headingTop: 'Tecnología al servicio',
    headingBottom: 'de una buena idea.',
    intro: 'Un stack diverso para elegir la herramienta correcta según el problema.',
    groups: [
      {
        number: '01',
        title: 'Lenguajes',
        skills: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'Java', 'C', 'C++', 'C#'],
      },
      {
        number: '02',
        title: 'Frontend y móvil',
        skills: ['React', 'Next.js', 'Vue', 'MUI', 'Tailwind CSS', 'Bootstrap', 'Flutter'],
      },
      {
        number: '03',
        title: 'Backend y datos',
        skills: ['FastAPI', 'Node.js', 'Prisma', 'Supabase', 'PostgreSQL', 'MongoDB'],
      },
      {
        number: '04',
        title: 'DevOps y herramientas',
        skills: ['Docker', 'Git', 'GitHub', 'Linux', 'Figma', 'Vitest'],
      },
      {
        number: '05',
        title: 'IA, datos y automatización',
        skills: ['Agentes de IA', 'Automatización de flujos', 'OpenCode', 'Antigravity', 'Scikit-learn'],
      },
      {
        number: '06',
        title: 'Videojuegos y 3D',
        skills: ['Unity', 'Blender'],
      },
    ],
  },
  en: {
    eyebrow: '03 — TOOLKIT',
    headingTop: 'Technology at the service',
    headingBottom: 'of a good idea.',
    intro: 'A diverse stack to pick the right tool for the problem.',
    groups: [
      {
        number: '01',
        title: 'Languages',
        skills: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'Java', 'C', 'C++', 'C#'],
      },
      {
        number: '02',
        title: 'Frontend & mobile',
        skills: ['React', 'Next.js', 'Vue', 'MUI', 'Tailwind CSS', 'Bootstrap', 'Flutter'],
      },
      {
        number: '03',
        title: 'Backend & data',
        skills: ['FastAPI', 'Node.js', 'Prisma', 'Supabase', 'PostgreSQL', 'MongoDB'],
      },
      {
        number: '04',
        title: 'DevOps & tools',
        skills: ['Docker', 'Git', 'GitHub', 'Linux', 'Figma', 'Vitest'],
      },
      {
        number: '05',
        title: 'AI, data & automation',
        skills: ['AI agents', 'Workflow automation', 'OpenCode', 'Antigravity', 'Scikit-learn'],
      },
      {
        number: '06',
        title: 'Game dev & 3D',
        skills: ['Unity', 'Blender'],
      },
    ],
  },
};

function Skills() {
  const { lang } = useLanguage();
  const t = copy[lang];

  return (
    <section className="content-section section-wrap" id="skills">
      <div className="section-heading">
        <p className="eyebrow"><span className="eyebrow-mark" /> {t.eyebrow}</p>
        <span className="section-index">03</span>
      </div>

      <div className="skills-intro">
        <h2 className="display-heading">{t.headingTop}<span>{t.headingBottom}</span></h2>
        <p>{t.intro}</p>
      </div>

      <div className="skill-groups">
        {t.groups.map((group) => (
          <article className="skill-group" key={group.number}>
            <span className="skill-number">{group.number}</span>
            <h3>{group.title}</h3>
            <ul className="tag-list">
              {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Skills;
