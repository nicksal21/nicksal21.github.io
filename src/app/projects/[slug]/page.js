import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import DemoEmbed from '@/app/components/DemoEmbed';
import data from '@/data/projects.json';

const { projects, categories } = data;
const isLink = (url) => url && url !== '#';

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return { title: project?.title, description: project?.description };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const hasDemo = project.embedType && isLink(project.embedUrl);
  const isApp = hasDemo && ['render', 'flask'].includes(project.embedType);
  const { cover } = project;

  return (
    <article className="wrap detail">
      <header className="detail-head">
        <h1>{project.title}</h1>
        <div className="detail-intro">
          <p className="detail-summary">{project.summary}</p>
          <div className="actions">
            {isLink(project.liveUrl) && (
              <a className={hasDemo ? 'button button-secondary' : 'button button-primary'} href={project.liveUrl}>
                {hasDemo ? 'Open full page' : 'Open the live app'}
              </a>
            )}
            {isLink(project.exampleUrl) && (
              <a className="button button-secondary" href={project.exampleUrl}>See an example, no key needed</a>
            )}
            {isLink(project.githubUrl) && (
              <a className="button button-secondary" href={project.githubUrl}>Source code</a>
            )}
          </div>
        </div>
      </header>

      {project.keyNotice && (
        <aside className="key-notice" aria-labelledby="key-notice-title">
          <h2 id="key-notice-title">{project.keyNotice.title}</h2>
          <p>
            {project.keyNotice.text}{' '}
            <a href={project.keyNotice.linkUrl}>{project.keyNotice.linkText}</a>
          </p>
        </aside>
      )}

      {hasDemo && <DemoEmbed project={project} />}
      {!hasDemo && !project.screenshots?.length && cover && (
        <figure className={cover.bleed ? 'shot shot-plate' : 'shot'}>
          <Image src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} priority />
          {cover.caption && <figcaption>{cover.caption}</figcaption>}
        </figure>
      )}
      {project.screenshots?.map((shot) => (
        <figure key={shot.src} className="shot">
          <Image src={shot.src} alt={shot.alt} width={shot.width ?? 1200} height={shot.height ?? 750} />
          {shot.caption && <figcaption>{shot.caption}</figcaption>}
        </figure>
      ))}

      <div className="detail-body">
        <div className="detail-story">
          {project.challenge && (
            <section>
              <h2>The challenge</h2>
              <p>{project.challenge}</p>
            </section>
          )}
          {project.solution && (
            <section>
              <h2>The solution</h2>
              <p>{project.solution}</p>
            </section>
          )}
          {project.results?.length > 0 && (
            <section>
              <h2>Results</h2>
              <ul>{project.results.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
          )}
          {isApp && cover?.caption && (
            <section>
              <h2>About the image</h2>
              <p>{cover.caption}</p>
            </section>
          )}
        </div>
        <dl className="detail-facts">
          <div>
            <dt>Date</dt>
            <dd>{project.date}</dd>
          </div>
          <div>
            <dt>Type</dt>
            <dd>{categories.find((c) => c.id === project.category)?.name ?? project.category}</dd>
          </div>
          <div>
            <dt>Built with</dt>
            <dd>{project.technologies.join(', ')}</dd>
          </div>
          <div>
            <dt>Features</dt>
            <dd>
              <ul>{project.features.map((item) => <li key={item}>{item}</li>)}</ul>
            </dd>
          </div>
        </dl>
      </div>

      {next !== project && (
        <nav className="next-project" aria-label="Next project">
          <p>Next project</p>
          <Link href={`/projects/${next.slug}/`}>{next.title}</Link>
        </nav>
      )}
    </article>
  );
}
