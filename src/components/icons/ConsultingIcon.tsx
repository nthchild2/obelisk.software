export default function ConsultingIcon({ size = 36 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      stroke="currentColor"
    >
      {/* Outer ring */}
      <circle cx="18" cy="18" r="14" strokeWidth="1.5" />
      {/* Inner ring */}
      <circle cx="18" cy="18" r="8" strokeWidth="1" opacity="0.3" />
      {/* Crosshairs */}
      <line x1="18" y1="2" x2="18" y2="10" strokeWidth="1" opacity="0.5" />
      <line x1="18" y1="26" x2="18" y2="34" strokeWidth="1" opacity="0.5" />
      <line x1="2" y1="18" x2="10" y2="18" strokeWidth="1" opacity="0.5" />
      <line x1="26" y1="18" x2="34" y2="18" strokeWidth="1" opacity="0.5" />
      {/* Center dot */}
      <circle cx="18" cy="18" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}
