/**
 * Badge — small pill/tag component.
 * Adapted from Boletify's brutal-glass badge.
 */

type BadgeVariant = "signal" | "rosa" | "muted" | "glass";

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  signal: "border-signal/30 bg-signal/10 text-signal",
  rosa: "border-rosa/30 bg-rosa/10 text-rosa",
  muted: "border-border-strong bg-surface-raised text-fg-muted",
  glass:
    "border-white/[0.06] bg-white/[0.03] text-fg backdrop-blur-[12px]",
};

export default function Badge({
  variant = "muted",
  className = "",
  children,
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.08em] ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
