'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

function ProjectText({ project, category }) {
  return (
    <div className="project-text">
      <h3>
        <Link href={`/projects/${project.slug}/`}>{project.title}</Link>
      </h3>
      <p>{project.description}</p>
      {project.requirement && <p className="project-requirement">{project.requirement}</p>}
      <p className="project-meta">
        <span>{category}</span>
        <span>{project.libraries.join(', ')}</span>
      </p>
    </div>
  );
}

function Cover({ cover, ...props }) {
  return <Image src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} {...props} />;
}

export default function ProjectList({ projects, categories }) {
  const [selected, setSelected] = useState('all');
  const categoryName = (id) => categories.find((c) => c.id === id)?.name ?? id;

  // The first project in projects.json leads the page. Filtered views use an even grid.
  const lead = selected === 'all' && projects[0]?.cover ? projects[0] : null;
  const rest = projects.filter((p) => p !== lead && (selected === 'all' || p.category === selected));

  return (
    <>
      <div className="wrap projects-head">
        <h2 id="projects-title">Projects</h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {categories.map((c) => (
            <button key={c.id} type="button" aria-pressed={selected === c.id} onClick={() => setSelected(c.id)}>
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {lead && (
        <article className="lead">
          <div className="wrap lead-inner">
            <ProjectText project={lead} category={categoryName(lead.category)} />
            <Cover cover={lead.cover} className={lead.cover.bleed ? 'lead-cover lead-cover-bleed' : 'lead-cover'} />
          </div>
        </article>
      )}

      <div className={lead ? 'wrap project-grid project-grid-mixed' : 'wrap project-grid'}>
        {rest.map((project) => (
          <article key={project.slug} className="project">
            {project.cover && (
              <div className={project.cover.bleed ? 'project-cover project-cover-dark' : 'project-cover'}>
                <Cover cover={project.cover} />
              </div>
            )}
            <ProjectText project={project} category={categoryName(project.category)} />
          </article>
        ))}
      </div>
    </>
  );
}
