export default function SectionHeader({
  label,
  title,
  description,
  headingId,
}: {
  index?: string;
  label: string;
  title: string;
  description?: string;
  headingId?: string;
}) {
  return (
    <header className="editorial-heading">
      <p className="section-label">{label}</p>
      <div className="editorial-heading-body">
        <h2 id={headingId}>{title}</h2>
        {description ? <p className="section-desc">{description}</p> : null}
      </div>
    </header>
  );
}
