export default function AIIcon({ size = 36 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      stroke="currentColor"
    >
      {/* Neural network nodes */}
      {/* Input layer */}
      <circle cx="6" cy="12" r="2.5" strokeWidth="1.5" />
      <circle cx="6" cy="24" r="2.5" strokeWidth="1.5" />
      {/* Hidden layer */}
      <circle cx="18" cy="8" r="2.5" strokeWidth="1.5" />
      <circle cx="18" cy="18" r="2.5" strokeWidth="1.5" />
      <circle cx="18" cy="28" r="2.5" strokeWidth="1.5" />
      {/* Output layer */}
      <circle cx="30" cy="14" r="2.5" strokeWidth="1.5" />
      <circle cx="30" cy="24" r="2.5" strokeWidth="1.5" />
      {/* Connections — input to hidden */}
      <line x1="8.5" y1="12" x2="15.5" y2="8" strokeWidth="0.75" opacity="0.3" />
      <line x1="8.5" y1="12" x2="15.5" y2="18" strokeWidth="0.75" opacity="0.3" />
      <line x1="8.5" y1="24" x2="15.5" y2="18" strokeWidth="0.75" opacity="0.3" />
      <line x1="8.5" y1="24" x2="15.5" y2="28" strokeWidth="0.75" opacity="0.3" />
      {/* Connections — hidden to output */}
      <line x1="20.5" y1="8" x2="27.5" y2="14" strokeWidth="0.75" opacity="0.3" />
      <line x1="20.5" y1="18" x2="27.5" y2="14" strokeWidth="0.75" opacity="0.3" />
      <line x1="20.5" y1="18" x2="27.5" y2="24" strokeWidth="0.75" opacity="0.3" />
      <line x1="20.5" y1="28" x2="27.5" y2="24" strokeWidth="0.75" opacity="0.3" />
    </svg>
  );
}
