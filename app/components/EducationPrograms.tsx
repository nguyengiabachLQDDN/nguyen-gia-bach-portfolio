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
        label="Education & selected programs"
        title="Academic foundation and continued learning."
        description="Core high school institution, specialized physics curriculum, and independent university-level coursework."
        headingId="education-title"
      />

      <div className="education-compact-grid">
        {/* Left Column: Academic Foundation Card */}
        <div className="education-school-column">
          <span className="technical-label">Academic Institution</span>
          <h3 className="school-name">Le Quy Don High School for the Gifted</h3>
          <p className="school-detail">{education}</p>
          <dl className="school-specs-box">
            <div>
              <dt>Curriculum</dt>
              <dd>Specialized Physics Class</dd>
            </div>
            <div>
              <dt>Academic Standing</dt>
              <dd>GPA 9.5 / 10.0 · Excellent Student</dd>
            </div>
            <div>
              <dt>Focus Field</dt>
              <dd>Aerospace & Electrical Engineering</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>Da Nang, Vietnam</dd>
            </div>
          </dl>
        </div>

        {/* Right Column: Selected Programs Open Ledger */}
        <div className="education-programs-column">
          <h3 className="programs-column-title">Selected Coursework & Programs</h3>
          <ol className="programs-compact-list">
            {selected.map((program) => (
              <ProgramRow program={program} key={program.title} />
            ))}
          </ol>
          {additional.length ? (
            <details className="programs-additional-details">
              <summary>
                <span>Additional technical coursework (+{additional.length})</span>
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
