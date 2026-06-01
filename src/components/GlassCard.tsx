/**
 * GlassCard — frosted glass surface with configurable blur intensity.
 * Adapted from Boletify's @boletify/ui glass-card component.
 */

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  intensity?: "sm" | "md" | "lg";
}

const blurStyles = {
  sm: "backdrop-blur-[8px]",
  md: "backdrop-blur-[12px]",
  lg: "backdrop-blur-[20px]",
} as const;

export default function GlassCard({
  intensity = "md",
  className = "",
  children,
  ...props
}: GlassCardProps) {
  return (
    <div
      className={`relative border border-white/[0.06] bg-white/[0.03] p-6 text-fg ${blurStyles[intensity]} ${className}`}
      {...props}
    >
      {/* Top edge highlight */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      {children}
    </div>
  );
}
