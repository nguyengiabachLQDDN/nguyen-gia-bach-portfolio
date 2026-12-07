import type { ProgramItem } from '../i18n';
import SectionHeader from './SectionHeader';

function ProgramRow({ program }: { program: ProgramItem }) {
  return (
    <li className="program-compact-row">
      <span className="program-date">{program.date}</span>
      <div className="program-main">
        <h4>{program.title}</h4>
        <p className="program-org">{program.organization}</p>
        <p className="program-desc">{program.summary}</p>
      </div>
      {program.credential ? (
        <a className="program-cred-link" href={program.credential.src} target="_blank" rel="noreferrer">
          Credential <span aria-hidden="true">↗</span>
        </a>
      ) : null}
    </li>
  );
}

export default function EducationPrograms({
  education,
  programs,
}: {
  education: string;
  programs: ProgramItem[];
}) {
  const selected = programs.slice(0, 4);
  const additional = programs.slice(4);

  return (
    <section className="section education-section" id="education" aria-labelledby="education-title">
      <SectionHeader
        label="Education & programs"
        title="Academic background and technical programs."
        description="Specialized physics track, standardized test scores, technical workshops, and mentorship programs."
        headingId="education-title"
      />

      <div className="education-compact-grid">
        {/* Left Column: Academic Foundation Card */}
        <div className="education-school-column">
          <span className="technical-label">Academic institution</span>
          <h3 className="school-name">Le Quy Don High School for the Gifted</h3>
          <p className="school-detail">{education}</p>
          <dl className="school-specs-box">
            <div>
              <dt>Track</dt>
              <dd>Specialized Physics, Class 12A4</dd>
            </div>
            <div>
              <dt>GPA</dt>
              <dd>9.5 / 10.0</dd>
            </div>
            <div>
              <dt>SAT</dt>
              <dd>1520 / 1600 (Math 780, ERW 740)</dd>
            </div>
            <div>
              <dt>IELTS</dt>
              <dd>7.5 / 9.0 (C1 Academic)</dd>
            </div>
            <div>
              <dt>Intended major</dt>
              <dd>Electrical & Aerospace Engineering</dd>
            </div>
          </dl>
        </div>

        {/* Right Column: Selected Programs Open Ledger */}
        <div className="education-programs-column">
          <h3 className="programs-column-title">Workshops & programs</h3>
          <ol className="programs-compact-list">
            {selected.map((program) => (
              <ProgramRow program={program} key={program.title} />
            ))}
          </ol>
          {additional.length ? (
            <details className="programs-additional-details">
              <summary>
                <span>More programs (+{additional.length})</span>
                <span className="toggle-symbol" aria-hidden="true">+</span>
              </summary>
              <ol className="programs-compact-list">
                {additional.map((program) => (
                  <ProgramRow program={program} key={program.title} />
                ))}
              </ol>
            </details>
          ) : null}
        </div>
      </div>
    </section>
  );
}
