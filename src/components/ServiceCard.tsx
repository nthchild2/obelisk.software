interface ServiceCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export default function ServiceCard({ title, description, icon }: ServiceCardProps) {
  return (
    <div className="group relative border border-[#2A2E36] bg-[#0F0F0F] p-8 transition-all duration-300 hover:border-[#4B7CF3]/50 hover:bg-[#111111]">
      {/* Gold top accent line */}
      <div className="absolute top-0 left-0 h-px w-0 bg-[#4B7CF3] transition-all duration-500 group-hover:w-full" />

      {icon && (
        <div className="mb-5 text-[#4B7CF3]">{icon}</div>
      )}

      <h3 className="mb-3 text-lg font-semibold tracking-wide text-[#E0E4EA]">
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-[#7A8494]">{description}</p>
    </div>
  );
}
