import React from 'react';
import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail, FiPhone } from 'react-icons/fi';
import '../styles/Contact.css';
import { useLanguage } from '../i18n/LanguageContext';

const copy = {
  es: {
    eyebrow: '06 — CONTACTO',
    headingTop: '¿Construimos',
    headingBottom: 'algo bueno?',
    intro:
      'Estoy abierto a nuevas oportunidades de desarrollo de software. Si tienes un proyecto interesante o quieres conversar, escríbeme.',
    mailButton: 'Envíame un correo',
    bottomLeft: 'GUADALAJARA, MÉXICO',
    bottomRight: 'DISPONIBLE PARA CONVERSAR',
    links: [
      { label: 'Correo', value: 'cmariscal102@gmail.com', href: 'mailto:cmariscal102@gmail.com', icon: FiMail },
      { label: 'Teléfono', value: '+52 33 1276 7594', href: 'tel:+523312767594', icon: FiPhone },
      { label: 'LinkedIn', value: '/in/mcarlos7', href: 'https://www.linkedin.com/in/mcarlos7', icon: FiLinkedin },
      { label: 'GitHub', value: '/MCarlos7', href: 'https://github.com/MCarlos7', icon: FiGithub },
    ],
  },
  en: {
    eyebrow: '06 — CONTACT',
    headingTop: 'Shall we build',
    headingBottom: 'something good?',
    intro:
      "I'm open to new software development opportunities. If you have an interesting project or just want to talk, reach out.",
    mailButton: 'Send me an email',
    bottomLeft: 'GUADALAJARA, MEXICO',
    bottomRight: 'AVAILABLE TO TALK',
    links: [
      { label: 'Email', value: 'cmariscal102@gmail.com', href: 'mailto:cmariscal102@gmail.com', icon: FiMail },
      { label: 'Phone', value: '+52 33 1276 7594', href: 'tel:+523312767594', icon: FiPhone },
      { label: 'LinkedIn', value: '/in/mcarlos7', href: 'https://www.linkedin.com/in/mcarlos7', icon: FiLinkedin },
      { label: 'GitHub', value: '/MCarlos7', href: 'https://github.com/MCarlos7', icon: FiGithub },
    ],
  },
};

function Contact() {
  const { lang } = useLanguage();
  const t = copy[lang];

  return (
    <section className="content-section section-wrap contact-section" id="contact">
      <div className="section-heading">
        <p className="eyebrow"><span className="eyebrow-mark" /> {t.eyebrow}</p>
        <span className="section-index">06</span>
      </div>

      <div className="contact-layout">
        <div className="contact-copy">
          <h2 className="display-heading">{t.headingTop}<span>{t.headingBottom}</span></h2>
          <p>{t.intro}</p>
          <a className="button button-dark" href="mailto:cmariscal102@gmail.com">
            {t.mailButton} <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>

        <div className="contact-list">
          {t.links.map(({ label, value, href, icon: Icon }) => (
            <a
              className="contact-item"
              href={href}
              key={label}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
            >
              <span className="contact-icon"><Icon aria-hidden="true" /></span>
              <span className="contact-label">{label}</span>
              <span className="contact-value">{value}</span>
              <FiArrowUpRight className="contact-arrow" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      <div className="contact-bottom">
        <span>{t.bottomLeft}</span>
        <span>{t.bottomRight}</span>
      </div>
    </section>
  );
}

export default Contact;
