import Image from 'next/image';
import ProjectList from './components/ProjectList';
import ContactForm from './components/ContactForm';
import site from '@/data/site.json';
import data from '@/data/projects.json';

const withoutProtocol = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

export default function HomePage() {
  const { headline, intro, availability, contact, name } = site;

  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>{headline}</h1>
          {intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="actions">
            <a className="button button-primary" href="#projects">See projects</a>
            <a className="button button-secondary" href="#contact">Contact me</a>
          </div>
          {availability.open && <p className="badge">{availability.label}</p>}
        </div>
        <div className="hero-photo">
          <Image src="/profile-photo.png" alt={name} width={1024} height={1024} priority />
        </div>
      </section>

      <section id="projects" className="projects" aria-labelledby="projects-title">
        <ProjectList projects={data.projects} categories={data.categories} />
      </section>

      <section id="contact" className="contact" aria-labelledby="contact-title">
        <div className="wrap contact-grid">
          <div>
            <h2 id="contact-title">Get in touch</h2>
            {availability.open && <p className="contact-lead">{availability.text}</p>}
            <dl className="contact-links">
              <div>
                <dt>Email</dt>
                <dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd>
              </div>
              <div>
                <dt>GitHub</dt>
                <dd><a href={contact.github}>{withoutProtocol(contact.github)}</a></dd>
              </div>
              <div>
                <dt>LinkedIn</dt>
                <dd><a href={contact.linkedin}>{withoutProtocol(contact.linkedin)}</a></dd>
              </div>
            </dl>
          </div>
          <ContactForm email={contact.email} />
        </div>
      </section>
    </>
  );
}
