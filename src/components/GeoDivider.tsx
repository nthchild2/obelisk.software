export default function GeoDivider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`mx-auto max-w-6xl px-6 w-full flex items-center gap-0 py-2 ${className}`}
    >
      {/* Left line — gradient with color */}
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#1E2D4A] to-[#4B7CF3]/30" />

      {/* Center constellation */}
      <div className="flex items-center justify-center px-6">
        <svg width="40" height="16" viewBox="0 0 40 16" fill="none">
          <circle cx="8" cy="8" r="2" fill="#FF6B35" opacity="0.7" />
          <circle cx="20" cy="8" r="3" fill="#4B7CF3" opacity="0.8" />
          <circle cx="32" cy="8" r="2" fill="#2EC4B6" opacity="0.7" />
          <line x1="10" y1="8" x2="17" y2="8" stroke="#1E2D4A" strokeWidth="1" />
          <line x1="23" y1="8" x2="30" y2="8" stroke="#1E2D4A" strokeWidth="1" />
          {/* Tiny accent dots */}
          <circle cx="4" cy="4" r="1" fill="#FFD166" opacity="0.4" />
          <circle cx="36" cy="12" r="1" fill="#7B68EE" opacity="0.4" />
          <circle cx="14" cy="12" r="0.8" fill="#FF6B6B" opacity="0.3" />
          <circle cx="26" cy="4" r="0.8" fill="#FFD166" opacity="0.3" />
        </svg>
      </div>

      {/* Right line — gradient with color */}
      <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#1E2D4A] to-[#2EC4B6]/30" />
    </div>
  );
}
