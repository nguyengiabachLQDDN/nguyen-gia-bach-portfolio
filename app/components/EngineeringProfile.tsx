import Link from 'next/link';
import type { CapabilityGroup } from '../content';
import SectionHeader from './SectionHeader';

export default function EngineeringProfile({ groups }: { groups: CapabilityGroup[] }) {
  return (
    <section className="section profile-section" id="profile" aria-labelledby="profile-title">
      <SectionHeader
        label="Engineering profile"
        title="Capabilities, connected to evidence."
        description="Tools are useful here because they make a system possible—not as isolated proficiency claims."
        headingId="profile-title"
      />
      <div className="capability-compact-grid">
        {groups.map((group) => (
          <article className="capability-mini-card" key={group.title}>
            <h3>{group.title}</h3>
            <p className="capability-mini-statement">{group.statement}</p>
            <ul className="capability-mini-tags">
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
            <div className="capability-mini-evidence">
              <small>Validated in:</small>
              <div className="evidence-links-wrap">
                {group.evidence.map((item) => (
                  <Link href={item.href} key={item.href}>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
