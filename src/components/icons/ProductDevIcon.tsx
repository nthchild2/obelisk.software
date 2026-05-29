export default function ProductDevIcon({ size = 36 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      stroke="currentColor"
    >
      {/* Monitor */}
      <rect x="3" y="4" width="30" height="20" rx="2" strokeWidth="1.5" />
      {/* Screen content — code lines */}
      <line x1="8" y1="10" x2="14" y2="10" strokeWidth="1.5" opacity="0.5" />
      <line x1="8" y1="14" x2="20" y2="14" strokeWidth="1.5" opacity="0.3" />
      <line x1="8" y1="18" x2="16" y2="18" strokeWidth="1.5" opacity="0.5" />
      {/* Stand */}
      <line x1="18" y1="24" x2="18" y2="28" strokeWidth="1.5" />
      <line x1="12" y1="28" x2="24" y2="28" strokeWidth="1.5" />
      {/* Cursor / indicator */}
      <rect x="24" y="9" width="5" height="5" rx="1" strokeWidth="1" opacity="0.4" />
    </svg>
  );
}
