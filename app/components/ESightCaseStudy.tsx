import Link from 'next/link';
import type { Project } from '../content';
import MediaFrame from './MediaFrame';
import SiteHeader from './SiteHeader';

const architecture = [
  ['01', 'Sense', 'Dual HC-SR04 ultrasonic sensors and ESP32-CAM JPEG capture'],
  ['02', 'Transfer', 'Framed JPEG bytes sent over UART at 921,600 baud'],
  ['03', 'Classify', 'ESP32-S3 runs 8-bit Edge Impulse MobileNetV2 and distance checks'],
  ['04', 'Alert', 'ERM coin vibration motor scales PWM intensity inversely with range'],
] as const;

export default function ESightCaseStudy({ project, nextProject }: { project: Project; nextProject: Project }) {
  const validGallery = project.gallery.filter((asset) => Boolean(asset.src));

  return (
    <main>
      <SiteHeader />
      <article className="case-study esight-case">
        <header className="case-hero hero-enter">
          <div className="case-breadcrumb"><Link href="/#work">Projects</Link><span>/</span><span>eSight Smart Cane</span></div>
          <p className="eyebrow">Hardware prototype · {project.date}</p>
          <h1>eSight Smart Cane</h1>
          <p className="case-deck">{project.summary}</p>
          <dl className="case-facts">
            <div><dt>Role</dt><dd>{project.role}</dd></div>
            <div><dt>System</dt><dd>Dual-ESP32 smart cane</dd></div>
            <div><dt>Timeline</dt><dd>{project.date}</dd></div>
            <div><dt>Stage</dt><dd>Breadboard prototype</dd></div>
          </dl>
        </header>

        <div className="case-cover-wrap">
          <MediaFrame asset={project.cover} label="eSight / Prototype" variant={project.variant} ratio="cover" eager showCaption />
        </div>

        <section className="design-document-section">
          <p className="section-index">00 / Overview</p>
          <div className="design-document-copy">
            <h2>Dual-board sensing and haptic alert pipeline.</h2>
            <p>{project.approach}</p>
          </div>
        </section>

        <section className="design-document-section">
          <p className="section-index">01 / Problem</p>
          <div className="design-document-copy two-column-copy">
            <div><h2>The problem</h2><p>{project.challenge}</p></div>
            <div>
              <h3>Design priorities</h3>
              <ul>
                <li>Detect low (&lt; 40 cm) and overhead (&lt; 70 cm) obstacles without expensive cameras.</li>
                <li>Stagger ultrasonic triggers by 50 ms to avoid echoing interference in real hallways.</li>
                <li>Deliver discreet distance-scaled PWM vibration that street noise cannot drown out.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="design-document-section">
          <p className="section-index">02 / System architecture</p>
          <div className="design-document-copy">
            <h2>From environmental input to user feedback.</h2>
            <ol className="architecture-flow">
              {architecture.map(([number, title, description]) => (
                <li key={title}><span>{number}</span><strong>{title}</strong><p>{description}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="design-document-section">
          <p className="section-index">03 / Contribution</p>
          <div className="design-document-copy">
            <h2>My contribution</h2>
            <ol className="contribution-list">
              {project.contributions.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, '0')}</span><p>{item}</p></li>)}
            </ol>
          </div>
        </section>

        <section className="design-document-section">
          <p className="section-index">04 / Engineering decisions</p>
          <div className="design-document-copy">
            <h2>Decisions that shaped the prototype.</h2>
            <div className="engineering-decisions">
              {project.decisions.map((decision, index) => <article key={decision.title}><span>0{index + 1}</span><h3>{decision.title}</h3><p>{decision.description}</p></article>)}
            </div>
          </div>
        </section>

        {validGallery.length > 0 ? (
          <section className="case-gallery-section" aria-labelledby="esight-gallery-title">
            <div className="case-gallery-heading"><p className="section-index">05 / Prototype evidence</p><h2 id="esight-gallery-title">Build, integration, and presentation.</h2></div>
            <div className="case-gallery">
              {validGallery.map((asset, index) => <MediaFrame key={asset.src || asset.alt} asset={asset} label={`eSight / ${String(index + 1).padStart(2, '0')}`} variant={project.variant} ratio="gallery" showCaption />)}
            </div>
          </section>
        ) : null}

        <section className="design-document-section">
          <p className="section-index">06 / Current evidence</p>
          <div className="design-document-copy outcome-layout">
            <div><h2>Outcomes</h2><ul className="outcome-list">{project.outcomes.map((item) => <li key={item}>{item}</li>)}</ul></div>
            <aside><p className="technical-label">Next development cycle</p><p>The current prototype is assembled on a breadboard, and its split ABS protective housing (central control pod plus compact lower sensor pod) is still a design concept. Next steps are transferring onto a soldered PCB with a compact 3D-printed shell, optimizing battery draw, collecting a larger outdoor dataset, and running safety-checked field trials with visually impaired volunteers.</p></aside>
          </div>
        </section>

        <section className="design-document-section">
          <p className="section-index">07 / Takeaway</p>
          <div className="design-document-copy">
            <div className="lesson-card">
              <p className="kicker">What I learned</p>
              <p>{project.lessons}</p>
            </div>
          </div>
        </section>

        <section className="case-footer-section">
          <div><p className="technical-label">System stack</p><ul className="technical-tags">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul></div>
          <div className="case-actions">{project.links.map((link) => <a className="button button-primary" key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label}<span aria-hidden="true">↗</span></a>)}</div>
        </section>

        <Link className="next-project" href={`/projects/${nextProject.slug}`}><span>Next project / {nextProject.number}</span><strong>{nextProject.title}</strong><i aria-hidden="true">→</i></Link>
      </article>
    </main>
  );
}
