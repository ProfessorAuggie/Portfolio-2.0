export function SectionHeader({
  code,
  title,
  subtitle,
}: {
  code: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="section-heading">
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-sm text-accent" aria-hidden="true">{code}</span>
        <h2>{title}</h2>
      </div>
      {subtitle && <p className="max-w-xl text-muted leading-relaxed">{subtitle}</p>}
    </div>
  );
}
