export default function GeoDivider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`mx-auto max-w-6xl px-6 w-full flex items-center gap-0 ${className}`}
    >
      {/* Left line */}
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#2A2E36] to-[#2A2E36]" />

      {/* Center obelisk silhouette */}
      <div className="flex items-center justify-center px-4">
        <svg
          width="20"
          height="24"
          viewBox="0 0 20 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Pyramidion cap */}
          <polygon points="7,2 13,2 17,7 3,7" fill="#4B7CF3" opacity="0.6" />
          {/* Body */}
          <polygon points="3,7 17,7 15,22 5,22" fill="#4B7CF3" opacity="0.18" stroke="#4B7CF3" strokeWidth="0.75" strokeOpacity="0.5" />
          {/* Left edge highlight */}
          <line x1="3" y1="7" x2="5" y2="22" stroke="#4B7CF3" strokeWidth="1" opacity="0.5" />
          {/* Apex dot */}
          <circle cx="10" cy="2" r="1.5" fill="#6B9CF7" opacity="0.8" />
        </svg>
      </div>

      {/* Right line */}
      <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#2A2E36] to-[#2A2E36]" />
    </div>
  );
}
