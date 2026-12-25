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
    <div className="mb-10 sm:mb-12">
      <div className="flex items-center gap-3 mb-3">
        <span className="h-[2px] w-8 bg-[var(--accent)]" aria-hidden="true" />
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
          {code}
        </span>
      </div>
      <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-[0.02em] text-[var(--ink-strong)] leading-[0.98]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base text-[var(--muted)] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
