export default function ProductDevIcon({ size = 48 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Back window — leftmost, behind */}
      <rect x="4" y="14" width="24" height="18" rx="1" stroke="#2A2E36" strokeWidth="1.25" fill="#0F0F0F" />
      <line x1="4" y1="19" x2="28" y2="19" stroke="#2A2E36" strokeWidth="1" />
      <circle cx="8" cy="16.5" r="1" fill="#2A2E36" />
      <circle cx="11.5" cy="16.5" r="1" fill="#2A2E36" />
      {/* Code lines inside back window */}
      <line x1="7" y1="23" x2="17" y2="23" stroke="#2A2E36" strokeWidth="1" />
      <line x1="7" y1="26" x2="22" y2="26" stroke="#2A2E36" strokeWidth="1" />
      <line x1="7" y1="29" x2="14" y2="29" stroke="#2A2E36" strokeWidth="1" />

      {/* Mid window */}
      <rect x="10" y="19" width="26" height="20" rx="1" stroke="#3A3E46" strokeWidth="1.25" fill="#111111" />
      <line x1="10" y1="24" x2="36" y2="24" stroke="#3A3E46" strokeWidth="1" />
      <circle cx="14" cy="21.5" r="1" fill="#3A3E46" />
      <circle cx="17.5" cy="21.5" r="1" fill="#3A3E46" />
      {/* Code lines inside mid window */}
      <line x1="13" y1="28" x2="26" y2="28" stroke="#3A3E46" strokeWidth="1" />
      <line x1="13" y1="31" x2="32" y2="31" stroke="#3A3E46" strokeWidth="1" />
      <line x1="13" y1="34" x2="21" y2="34" stroke="#3A3E46" strokeWidth="1" />

      {/* Front window — foreground, blue accent */}
      <rect x="17" y="24" width="27" height="20" rx="1" stroke="#4B7CF3" strokeWidth="1.5" fill="#0A0D14" />
      <line x1="17" y1="29.5" x2="44" y2="29.5" stroke="#4B7CF3" strokeWidth="1" opacity="0.7" />
      <circle cx="21" cy="27" r="1.2" fill="#4B7CF3" opacity="0.8" />
      <circle cx="24.8" cy="27" r="1.2" fill="#4B7CF3" opacity="0.5" />
      <circle cx="28.6" cy="27" r="1.2" fill="#4B7CF3" opacity="0.3" />
      {/* Blue accent code lines */}
      <line x1="20" y1="33" x2="35" y2="33" stroke="#4B7CF3" strokeWidth="1.25" opacity="0.7" />
      <line x1="20" y1="36.5" x2="40" y2="36.5" stroke="#4B7CF3" strokeWidth="1" opacity="0.4" />
      <line x1="20" y1="40" x2="30" y2="40" stroke="#6B9CF7" strokeWidth="1" opacity="0.5" />
    </svg>
  );
}
