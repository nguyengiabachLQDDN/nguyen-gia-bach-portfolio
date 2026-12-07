import Image from 'next/image';
import Link from 'next/link';
import {
  getAdditionalRecognitionItems,
  getCapabilityGroups,
  getEngineeringExperience,
  getFlagshipProject,
  getLeadershipActivities,
  getRecognitionItems,
  getSelectedEngineeringWork,
} from '../content';
import { homeCopy, homeIntro } from '../i18n';
import EducationPrograms from './EducationPrograms';
import EngineeringProfile from './EngineeringProfile';
import ExperienceCaseStudy from './ExperienceCaseStudy';
import FlagshipProject from './FlagshipProject';
import LeadershipList from './LeadershipList';
import RecognitionList from './RecognitionList';
import SectionHeader from './SectionHeader';
import SelectedEngineeringWork from './SelectedEngineeringWork';
import SiteHeader from './SiteHeader';

const proofPoints = [
  { label: 'NASA Space Apps 2025', value: 'Global Nominee (top 10%)', href: '#honors' },
  { label: 'RMIT Tech Camp 2026', value: 'National 2nd Place', href: '#honors' },
  { label: 'GDG DevFest 2026', value: 'Top 30 / 109 regional teams', href: '#honors' },
  { label: 'D&D Internship', value: 'Technical consulting, ENSURE Da Nang', href: '#experience' },
] as const;

export default function HomePage() {
  const flagship = getFlagshipProject();
  const projects = getSelectedEngineeringWork();
  const experience = getEngineeringExperience();
  const recognition = getRecognitionItems();
  const additionalRecognition = getAdditionalRecognitionItems();
  const capabilities = getCapabilityGroups();
  const leadership = getLeadershipActivities();

  return (
    <main id="top">
      <SiteHeader home />

      {/* Hero Engineering Identity */}
      <section className="section hero-section" aria-labelledby="hero-title">
        <div className="hero-shell">
          <div className="hero-identity-main">
            <div className="hero-copy hero-enter">
              <p className="eyebrow">Da Nang, Vietnam</p>
              <h1 id="hero-title">Nguyen Gia Bach</h1>
              <p className="hero-discipline">Physics student aiming for electrical and aerospace engineering</p>
              <p className="hero-statement">I build embedded hardware prototypes, autonomous robots, and Python web tools for real scientific datasets. I am currently a Grade 12 student in the Specialized Physics cohort at Le Quy Don High School for the Gifted, graduating in May 2027.</p>
              <div className="hero-actions">
                <Link className="button button-primary" href="#work">View projects</Link>
                <Link className="button button-secondary" href="#honors">Competition honors</Link>
                <a className="text-link" href="https://github.com/nguyengiabachLQDDN" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
                <a className="text-link" href="https://www.linkedin.com/in/nguyengiabach/" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
              </div>
            </div>

            <aside className="hero-profile-card hero-orbit-enter" aria-label="Student profile">
              <div className="hero-portrait-frame">
                <Image src={homeIntro.image.src} alt={homeIntro.image.alt} fill preload sizes="(max-width: 768px) 180px, 260px" />
              </div>
              <dl className="hero-profile-meta">
                <div><dt>School</dt><dd>Le Quy Don High School for the Gifted (Class 12A4)</dd></div>
                <div><dt>Track</dt><dd>Electrical & aerospace engineering</dd></div>
                <div><dt>Expected graduation</dt><dd>May 2027</dd></div>
              </dl>
            </aside>
          </div>

          <nav className="hero-proof-strip" aria-label="Key milestones">
            {proofPoints.map((item) => (
              <a href={item.href} key={item.label}>
                <strong>{item.label}</strong>
                <small>{item.value}</small>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Academic Honors & Awards */}
      <RecognitionList items={recognition} additionalItems={additionalRecognition} />

      {/* Featured Engineering Projects */}
      <section className="section projects-section" id="work" aria-labelledby="projects-title">
        <SectionHeader
          label="Selected projects"
          title="Hardware prototypes and scientific web tools."
          headingId="projects-title"
        />
        <div className="projects-stack">
          <FlagshipProject project={flagship} />
          <SelectedEngineeringWork projects={projects} />
        </div>
      </section>

      {/* Leadership & Extracurricular Activities */}
      <LeadershipList items={leadership} />

      {/* Engineering Experience, Capabilities & Education */}
      <ExperienceCaseStudy experience={experience} />
      <EngineeringProfile groups={capabilities} />
      <EducationPrograms education={homeCopy.educationLine} programs={homeCopy.programItems} />

      {/* Contact & Collaboration Footer */}
      <footer className="section footer-section" id="contact">
        <div className="contact-compact-card">
          <div className="contact-header">
            <span className="contact-index">Contact</span>
            <h2 className="contact-title">Get in touch.</h2>
            <p className="contact-desc">Open to undergraduate research opportunities, technical internships, and hardware or software collaborations.</p>
          </div>
          <div className="contact-channels-grid">
            <a className="contact-channel-item" href="mailto:gbachnguyen@gmail.com">
              <span className="channel-label">Email</span>
              <strong className="channel-value">gbachnguyen@gmail.com</strong>
              <span className="channel-arrow" aria-hidden="true">↗</span>
            </a>
            <a className="contact-channel-item" href="tel:+84795551811">
              <span className="channel-label">Phone</span>
              <strong className="channel-value">+84 795 551 811</strong>
              <span className="channel-arrow" aria-hidden="true">↗</span>
            </a>
            <a className="contact-channel-item" href="https://github.com/nguyengiabachLQDDN" target="_blank" rel="noreferrer">
              <span className="channel-label">GitHub</span>
              <strong className="channel-value">nguyengiabachLQDDN</strong>
              <span className="channel-arrow" aria-hidden="true">↗</span>
            </a>
            <a className="contact-channel-item" href="https://www.linkedin.com/in/nguyengiabach/" target="_blank" rel="noreferrer">
              <span className="channel-label">LinkedIn</span>
              <strong className="channel-value">nguyengiabach</strong>
              <span className="channel-arrow" aria-hidden="true">↗</span>
            </a>
            <a className="contact-channel-item" href="https://www.facebook.com/gbachnguyen/" target="_blank" rel="noreferrer">
              <span className="channel-label">Facebook</span>
              <strong className="channel-value">gbachnguyen</strong>
              <span className="channel-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="contact-card-footer">
            <span className="contact-status-indicator"><span className="status-dot" aria-hidden="true"></span> Based in Da Nang, Vietnam</span>
            <a className="footer-back" href="#top">Back to top</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
