interface ServiceCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  accentColor?: string;
}

export default function ServiceCard({ title, description, icon, accentColor = "#4B7CF3" }: ServiceCardProps) {
  return (
    <div className="group relative border border-[#1E2D4A] bg-[#111A2E] p-8 transition-all duration-500 hover:border-transparent overflow-hidden"
      style={{ ["--card-accent" as string]: accentColor }}
    >
      {/* Colored top accent line — full width on hover */}
      <div
        className="absolute top-0 left-0 h-[2px] w-0 transition-all duration-500 group-hover:w-full"
        style={{ backgroundColor: accentColor }}
      />
      {/* Bottom accent line on hover */}
      <div
        className="absolute bottom-0 right-0 h-[2px] w-0 transition-all duration-700 group-hover:w-full"
        style={{ backgroundColor: accentColor, opacity: 0.4 }}
      />
      {/* Corner glow — larger and more vivid */}
      <div
        className="absolute top-0 left-0 w-40 h-40 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at top left, ${accentColor}20, transparent 70%)`,
        }}
      />
      {/* Subtle full background tint on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `linear-gradient(135deg, ${accentColor}08, transparent 60%)`,
        }}
      />

      {icon && (
        <div className="relative mb-5">{icon}</div>
      )}

      <h3 className="relative mb-3 text-lg font-bold tracking-wide text-[#E0E4EA]">
        {title}
      </h3>
      <p className="relative text-sm leading-relaxed text-[#7A8494]">{description}</p>
    </div>
  );
}
