import React from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import '../styles/Projects.css';
import { useLanguage } from '../i18n/LanguageContext';

const copy = {
  es: {
    eyebrow: '04 — PROYECTOS SELECCIONADOS',
    headingTop: 'Ideas que toman',
    headingBottom: 'forma y función.',
    intro: 'Una selección de proyectos personales, académicos y colaborativos.',
    techLabel: (name) => `Tecnologías de ${name}`,
    projects: [
      {
        number: '01',
        name: 'Anfitrión',
        type: 'SAAS · GESTIÓN DE ESPACIOS',
        year: '2025 — ACTUAL',
        description:
          'Aplicación web full stack en producción y mejora continua para administrar espacios de eventos (clientes, calendario de reservas, inventario y finanzas), con control de acceso por roles, pruebas automatizadas e integración continua.',
        stack: ['Next.js 16', 'React 19', 'TypeScript', 'Prisma', 'Supabase', 'Tailwind CSS', 'Vitest'],
        href: 'https://anfitrion-one.vercel.app',
        action: 'Visitar proyecto',
        featured: true,
      },
      {
        number: '02',
        name: 'RAT-OUT',
        type: 'VIDEOJUEGO 3D · UNITY',
        year: '2026',
        description:
          'Videojuego 3D jugable en navegador y Windows a través de itch.io, con laberintos generados proceduralmente, modo individual y partidas multijugador 1v1 en línea.',
        stack: ['Unity', 'C#', 'HTML5', 'Multijugador'],
        href: 'https://b3tox.itch.io/rat-out',
        action: 'Jugar en itch.io',
        featured: false,
      },
      {
        number: '03',
        name: 'EnergIA',
        type: 'EDUCACIÓN · EFICIENCIA ENERGÉTICA',
        year: '2025',
        description:
          'Desarrollé como parte de un equipo, en una iniciativa de UdeG CUCEI, trabajando directamente con consultores de IBM para crear un sitio web interactivo que enseña eficiencia energética.',
        stack: ['HTML5', 'CSS3', 'JavaScript'],
        href: 'https://github.com/rogeliovc/EnergIA',
        action: 'Ver en GitHub',
        featured: false,
      },
    ],
  },
  en: {
    eyebrow: '04 — SELECTED PROJECTS',
    headingTop: 'Ideas that take',
    headingBottom: 'shape and function.',
    intro: 'A selection of personal, academic, and collaborative projects.',
    techLabel: (name) => `Technologies of ${name}`,
    projects: [
      {
        number: '01',
        name: 'Anfitrion',
        type: 'SAAS · VENUE MANAGEMENT',
        year: '2025 — PRESENT',
        description:
          'Production full-stack web application, actively maintained, for managing event venues (clients, booking calendar, inventory, and finances) with role-based access control, automated tests, and continuous integration.',
        stack: ['Next.js 16', 'React 19', 'TypeScript', 'Prisma', 'Supabase', 'Tailwind CSS', 'Vitest'],
        href: 'https://anfitrion-one.vercel.app',
        action: 'Visit project',
        featured: true,
      },
      {
        number: '02',
        name: 'RAT-OUT',
        type: '3D GAME · UNITY',
        year: '2026',
        description:
          'Playable 3D game on itch.io for browser and Windows featuring procedurally generated mazes, single-player mode, and online 1v1 multiplayer matches.',
        stack: ['Unity', 'C#', 'HTML5', 'Multiplayer'],
        href: 'https://b3tox.itch.io/rat-out',
        action: 'Play on itch.io',
        featured: false,
      },
      {
        number: '03',
        name: 'EnergIA',
        type: 'EDUCATION · ENERGY EFFICIENCY',
        year: '2025',
        description:
          'Developed as part of a team within a UdeG CUCEI initiative, working directly with IBM consultants to create an interactive website that teaches energy efficiency.',
        stack: ['HTML5', 'CSS3', 'JavaScript'],
        href: 'https://github.com/rogeliovc/EnergIA',
        action: 'View on GitHub',
        featured: false,
      },
    ],
  },
};

function Projects() {
  const { lang } = useLanguage();
  const t = copy[lang];

  return (
    <section className="content-section section-wrap" id="projects">
      <div className="section-heading">
        <p className="eyebrow"><span className="eyebrow-mark" /> {t.eyebrow}</p>
        <span className="section-index">04</span>
      </div>

      <div className="projects-intro">
        <h2 className="display-heading">{t.headingTop}<span>{t.headingBottom}</span></h2>
        <p>{t.intro}</p>
      </div>

      <div className="project-grid">
        {t.projects.map((project) => (
          <article
            className={`project-card${project.featured ? ' project-card-featured' : ''}`}
            key={project.number}
          >
            <div className="project-card-top">
              <span className="project-number">{project.number} / 03</span>
              <span className="project-year">{project.year}</span>
            </div>
            <div className="project-card-body">
              <p className="project-type">{project.type}</p>
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>
            </div>
            <ul className="tag-list project-tags" aria-label={t.techLabel(project.name)}>
              {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
            <a
              className="project-link"
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.action}: ${project.name}`}
            >
              {project.action} <FiArrowUpRight aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
