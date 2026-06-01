/**
 * MarqueeBand — infinite horizontal scroll with huge display text.
 * Adapted from Boletify's brutal-glass system.
 *
 * Uses pure CSS animation — no JS. The track is duplicated so the
 * seam is invisible. Respects prefers-reduced-motion.
 */
export default function MarqueeBand({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) {
  const content = items.join(" · ");

  return (
    <div
      className={`overflow-hidden border-y border-border bg-bg py-5 md:py-6 ${className}`}
    >
      <div className="flex w-max animate-marquee whitespace-nowrap">
        <span className="pr-12 font-display text-[48px] font-[850] uppercase tracking-[-0.03em] text-fg/10 md:text-[80px]">
          {content} ·&nbsp;
        </span>
        <span className="pr-12 font-display text-[48px] font-[850] uppercase tracking-[-0.03em] text-fg/10 md:text-[80px]">
          {content} ·&nbsp;
        </span>
      </div>
    </div>
  );
}
