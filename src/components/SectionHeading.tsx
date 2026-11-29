interface SectionHeadingProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionHeading({
  kicker,
  title,
  subtitle,
  centered = false,
}: SectionHeadingProps) {
  const alignment = centered
    ? "text-center items-center"
    : "text-left items-start";

  return (
    <div className={`flex flex-col gap-4 ${alignment}`}>
      {kicker && (
        <span className="font-mono text-xs tracking-[0.25em] uppercase text-fg-muted">
          {kicker}
        </span>
      )}
      <h2 className="font-display text-4xl font-bold tracking-tight text-fg sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl text-lg leading-relaxed text-fg-muted">
          {subtitle}
        </p>
      )}
    </div>
  );
}
