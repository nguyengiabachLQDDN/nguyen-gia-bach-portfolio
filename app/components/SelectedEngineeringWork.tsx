import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '../content';

function ProjectImage({ project, sizes }: { project: Project; sizes: string }) {
  if (!project.cover.src) {
    return (
      <div className="work-image work-image-placeholder">
        <span>Image placeholder</span>
      </div>
    );
  }
  return (
    <div className="work-image">
      <Image
        src={project.cover.src}
        alt={project.cover.alt}
        fill
        sizes={sizes}
        style={{ objectFit: project.cover.objectFit ?? 'cover', objectPosition: project.cover.objectPosition ?? 'center' }}
      />
    </div>
  );
}

function ExternalLinks({ project }: { project: Project }) {
  const links = project.links.filter((link) => link.cardRole === 'primary' || link.cardRole === 'secondary');
  return (
    <div className="work-links">
      <Link href={`/projects/${project.slug}`}>Read case study</Link>
      {links.map((link) => (
        <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label} <span aria-hidden="true">↗</span></a>
      ))}
    </div>
  );
}

function SupportingProjectCard({ project }: { project: Project }) {
  return (
    <article className="supporting-compact-card">
      <div className="supporting-card-media">
        <ProjectImage project={project} sizes="(max-width: 768px) 100vw, 50vw" />
      </div>
      <div className="supporting-card-content">
        <div className="work-meta">
          <span className="project-role-badge">{project.role}</span>
          <span className="project-status-tag">{project.status} · {project.date}</span>
        </div>
        <h3 className="supporting-card-title">{project.title}</h3>
        <p className="supporting-card-summary">{project.summary}</p>
        <div className="project-ownership-callout">
          <strong>My role:</strong> <span>{project.formula.personalOwnership}</span>
        </div>
        <ul className="technical-tags" aria-label={`${project.title} stack`}>
          {project.stack.slice(0, 4).map((item) => <li key={item}>{item}</li>)}
        </ul>
        <div className="supporting-card-footer">
          <ExternalLinks project={project} />
        </div>
      </div>
    </article>
  );
}

export default function SelectedEngineeringWork({ projects }: { projects: Project[] }) {
  const [jwst, ...supporting] = projects;

  return (
    <div className="selected-work-stack" id="projects">
      {jwst ? (
        <article className="jwst-compact-card jwst-observatory-card" aria-labelledby="selected-work-title">
          <div className="jwst-compact-grid">
            <div className="jwst-media-column">
              <div className="jwst-badge-row">
                <span className="flagship-primary-tag">Scientific computing</span>
                <span className="flagship-status-tag">{jwst.status} · NASA Global Nominee</span>
              </div>
              <div className="jwst-image-frame">
                <ProjectImage project={jwst} sizes="(max-width: 1024px) 100vw, 46vw" />
              </div>
              <div className="jwst-actions">
                <ExternalLinks project={jwst} />
              </div>
            </div>

            <div className="jwst-info-column">
              <div className="jwst-header-block">
                <p className="technical-label">{jwst.label}</p>
                <h3 id="selected-work-title">{jwst.title}</h3>
                <p className="jwst-summary">{jwst.summary}</p>
              </div>

              <dl className="jwst-dossier-compact">
                <div>
                  <dt>My role</dt>
                  <dd>{jwst.formula.personalOwnership}</dd>
                </div>
                <div>
                  <dt>Outcome</dt>
                  <dd>{jwst.formula.teamOutcome}</dd>
                </div>
              </dl>

              <div className="jwst-pipeline-compact">
                <p className="technical-label">Data & AI pipeline</p>
                <div className="jwst-pipeline-steps">
                  {['NASA MAST API', 'FastAPI + ZScale', 'pyvips Deep Zoom', 'OpenSeadragon + Gemini'].map((step, index) => (
                    <div className="pipeline-step-pill" key={step}>
                      <span>0{index + 1}</span>
                      <strong>{step}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </article>
      ) : null}

      <div className="supporting-compact-grid">
        {supporting.map((project) => <SupportingProjectCard key={project.slug} project={project} />)}
      </div>
    </div>
  );
}
