interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  centered = false,
}: SectionHeadingProps) {
  const alignment = centered ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-3 ${alignment}`}>
      {eyebrow && (
        <span className="text-xs font-medium tracking-[0.3em] uppercase text-[#4B7CF3]">
          {eyebrow}
        </span>
      )}
      <h2 className="text-4xl font-bold tracking-tight text-[#E0E4EA] sm:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-xl text-base leading-relaxed text-[#7A8494]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
