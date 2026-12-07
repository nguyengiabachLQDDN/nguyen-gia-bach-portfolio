import Link from 'next/link';
import type { Project } from '../content';
import ProjectMediaMosaic from './ProjectMediaMosaic';

const systemFlow = [
  ['Sense', 'Dual HC-SR04 ultrasonic sensors + ESP32-CAM QVGA capture'],
  ['Transfer', 'Framed JPEG bytes sent over UART (921,600 baud)'],
  ['Classify', 'ESP32-S3 runs Edge Impulse MobileNetV2 + checks distances'],
  ['Alert', 'ERM coin vibration motor scales PWM intensity inversely with range'],
] as const;

export default function FlagshipProject({ project }: { project: Project }) {
  const external = project.links.find((link) => link.cardRole === 'primary');
  const statusLabel =
    project.status.trim().toLowerCase() === project.date.trim().toLowerCase()
      ? project.status
      : `${project.status} · ${project.date}`;

  return (
    <article className="flagship-compact-card" aria-labelledby="flagship-title">
      <div className="flagship-compact-grid">
        {/* Left Column: Media & Quick links */}
        <div className="flagship-compact-media">
          <div className="flagship-badge-row">
            <span className="flagship-primary-tag">{project.label}</span>
            <span className="flagship-status-tag">{statusLabel}</span>
          </div>
          <ProjectMediaMosaic cover={project.cover} gallery={project.gallery} />
          <div className="flagship-action-links">
            <Link className="button button-primary" href={`/projects/${project.slug}`}>
              Read case study
            </Link>
            {external ? (
              <a className="button button-secondary" href={external.href} target="_blank" rel="noreferrer">
                {external.label} <span aria-hidden="true">↗</span>
              </a>
            ) : null}
          </div>
        </div>

        {/* Right Column: Dossier & Engineering flow */}
        <div className="flagship-compact-details">
          <div className="flagship-overview-block">
            <p className="technical-label">{project.role}</p>
            <h3 className="flagship-card-title" id="flagship-title">{project.title}</h3>
            <p className="flagship-lead-summary">{project.summary}</p>
          </div>

          <dl className="flagship-dossier-compact">
            <div>
              <dt>Problem</dt>
              <dd>{project.formula.problem}</dd>
            </div>
            <div>
              <dt>Hardware approach</dt>
              <dd>{project.formula.product}</dd>
            </div>
            <div>
              <dt>Result & status</dt>
              <dd>{project.formula.application}</dd>
            </div>
            <div className="flagship-ownership-row">
              <dt>My role</dt>
              <dd>{project.formula.personalOwnership}</dd>
            </div>
          </dl>

          <div className="flagship-flow-compact">
            <p className="technical-label">Signal path</p>
            <div className="flagship-flow-steps">
              {systemFlow.map(([label, value], index) => (
                <div className="flagship-flow-pill" key={label}>
                  <div className="flow-pill-head">
                    <span>0{index + 1}</span>
                    <strong>{label}</strong>
                  </div>
                  <p>{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
