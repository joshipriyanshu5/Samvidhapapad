export function PapadIllustration({ className = "", variant = "moong" }: { className?: string; variant?: string }) {
  const colors: Record<string, { base: string; accent: string; dots: string }> = {
    moong: { base: "#FEF3C7", accent: "#F59E0B", dots: "#D97706" },
    urad: { base: "#F5F0E8", accent: "#5B3A29", dots: "#7C5A47" },
    jeera: { base: "#FFF8E7", accent: "#92400E", dots: "#B45309" },
    blackpepper: { base: "#FFF8E7", accent: "#1F2937", dots: "#374151" },
    masala: { base: "#FEE2E2", accent: "#DC2626", dots: "#EF4444" },
    special: { base: "#EDE9FE", accent: "#7C3AED", dots: "#8B5CF6" },
  };

  const c = colors[variant] || colors.moong;

  return (
    <svg
      width="200"
      height="200"
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={`${variant} papad illustration`}
    >
      {/* Shadow */}
      <ellipse cx="100" cy="170" rx="60" ry="8" fill="black" opacity="0.06" />

      {/* Main papad circle */}
      <circle cx="100" cy="95" r="70" fill={c.base} />
      <circle cx="100" cy="95" r="70" stroke={c.accent} strokeWidth="1.5" fill="none" opacity="0.3" />

      {/* Texture bumps */}
      <circle cx="80" cy="70" r="3" fill={c.dots} opacity="0.2" />
      <circle cx="95" cy="65" r="2" fill={c.dots} opacity="0.25" />
      <circle cx="115" cy="75" r="3" fill={c.dots} opacity="0.2" />
      <circle cx="85" cy="90" r="2.5" fill={c.dots} opacity="0.15" />
      <circle cx="110" cy="85" r="2" fill={c.dots} opacity="0.2" />
      <circle cx="120" cy="100" r="3" fill={c.dots} opacity="0.18" />
      <circle cx="90" cy="110" r="2" fill={c.dots} opacity="0.22" />
      <circle cx="105" cy="115" r="2.5" fill={c.dots} opacity="0.15" />
      <circle cx="75" cy="100" r="2" fill={c.dots} opacity="0.2" />
      <circle cx="130" cy="90" r="1.5" fill={c.dots} opacity="0.25" />
      <circle cx="70" cy="80" r="1.5" fill={c.dots} opacity="0.18" />
      <circle cx="100" cy="100" r="2" fill={c.dots} opacity="0.12" />
      <circle cx="115" cy="110" r="1.5" fill={c.dots} opacity="0.2" />

      {/* Crispy edge texture */}
      <circle cx="100" cy="95" r="65" stroke={c.accent} strokeWidth="0.5" fill="none" opacity="0.15" strokeDasharray="3 5" />

      {/* Highlight */}
      <ellipse cx="85" cy="75" rx="25" ry="20" fill="white" opacity="0.15" transform="rotate(-20, 85, 75)" />
    </svg>
  );
}

export function WheatIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      width="80"
      height="120"
      viewBox="0 0 80 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Wheat illustration"
    >
      <line x1="40" y1="20" x2="40" y2="110" stroke="#C5993A" strokeWidth="2" />

      <ellipse cx="32" cy="25" rx="8" ry="14" fill="#E8C56D" transform="rotate(-15, 32, 25)" />
      <ellipse cx="48" cy="35" rx="8" ry="14" fill="#E8C56D" transform="rotate(15, 48, 35)" />
      <ellipse cx="32" cy="48" rx="8" ry="14" fill="#E8C56D" transform="rotate(-15, 32, 48)" />
      <ellipse cx="48" cy="58" rx="8" ry="14" fill="#E8C56D" transform="rotate(15, 48, 58)" />
      <ellipse cx="32" cy="70" rx="8" ry="14" fill="#E8C56D" transform="rotate(-15, 32, 70)" />
      <ellipse cx="48" cy="78" rx="8" ry="14" fill="#E8C56D" transform="rotate(15, 48, 78)" />

      <ellipse cx="40" cy="15" rx="5" ry="12" fill="#F59E0B" />
    </svg>
  );
}

export function SpiceIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      width="100"
      height="100"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Spice illustration"
    >
      {/* Cumin seeds */}
      <ellipse cx="30" cy="50" rx="4" ry="10" fill="#92400E" transform="rotate(-30, 30, 50)" />
      <ellipse cx="45" cy="40" rx="4" ry="10" fill="#B45309" transform="rotate(20, 45, 40)" />
      <ellipse cx="60" cy="55" rx="4" ry="10" fill="#92400E" transform="rotate(-10, 60, 55)" />
      <ellipse cx="70" cy="42" rx="4" ry="10" fill="#B45309" transform="rotate(35, 70, 42)" />
      <ellipse cx="50" cy="60" rx="4" ry="10" fill="#92400E" transform="rotate(-25, 50, 60)" />

      {/* Chili */}
      <path d="M20 75 Q30 65 35 72 Q32 80 20 75Z" fill="#DC2626" />
      <line x1="35" y1="72" x2="38" y2="70" stroke="#15803D" strokeWidth="1.5" />

      {/* Pepper corns */}
      <circle cx="75" cy="70" r="4" fill="#1F2937" />
      <circle cx="82" cy="75" r="3.5" fill="#374151" />
      <circle cx="78" cy="80" r="3" fill="#1F2937" />

      {/* Highlight on pepper */}
      <circle cx="74" cy="69" r="1" fill="white" opacity="0.3" />
    </svg>
  );
}

export function DecorativeBorder({ className = "" }: { className?: string }) {
  return (
    <svg
      width="100%"
      height="20"
      viewBox="0 0 800 20"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="presentation"
    >
      <path
        d="M0 10 Q50 0 100 10 Q150 20 200 10 Q250 0 300 10 Q350 20 400 10 Q450 0 500 10 Q550 20 600 10 Q650 0 700 10 Q750 20 800 10"
        stroke="#E8C56D"
        strokeWidth="1.5"
        fill="none"
        opacity="0.5"
      />
      <circle cx="0" cy="10" r="2" fill="#C5993A" />
      <circle cx="200" cy="10" r="2" fill="#C5993A" />
      <circle cx="400" cy="10" r="2" fill="#C5993A" />
      <circle cx="600" cy="10" r="2" fill="#C5993A" />
      <circle cx="800" cy="10" r="2" fill="#C5993A" />
    </svg>
  );
}

export function RajasthaniPattern({ className = "" }: { className?: string }) {
  return (
    <svg
      width="200"
      height="200"
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="presentation"
    >
      <defs>
        <pattern id="rajPattern" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
          {/* Central flower */}
          <circle cx="25" cy="25" r="3" fill="#E8C56D" opacity="0.15" />
          <circle cx="25" cy="25" r="8" stroke="#E8C56D" strokeWidth="0.5" fill="none" opacity="0.1" />

          {/* Petals */}
          <ellipse cx="25" cy="15" rx="3" ry="5" fill="#E8C56D" opacity="0.06" />
          <ellipse cx="25" cy="35" rx="3" ry="5" fill="#E8C56D" opacity="0.06" />
          <ellipse cx="15" cy="25" rx="5" ry="3" fill="#E8C56D" opacity="0.06" />
          <ellipse cx="35" cy="25" rx="5" ry="3" fill="#E8C56D" opacity="0.06" />

          {/* Corner dots */}
          <circle cx="0" cy="0" r="1.5" fill="#1E3A8A" opacity="0.05" />
          <circle cx="50" cy="0" r="1.5" fill="#1E3A8A" opacity="0.05" />
          <circle cx="0" cy="50" r="1.5" fill="#1E3A8A" opacity="0.05" />
          <circle cx="50" cy="50" r="1.5" fill="#1E3A8A" opacity="0.05" />
        </pattern>
      </defs>
      <rect width="200" height="200" fill="url(#rajPattern)" />
    </svg>
  );
}

export function SunIcon({ className = "", size = 24 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} role="presentation">
      <circle cx="12" cy="12" r="5" fill="#F59E0B" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <line
          key={angle}
          x1="12"
          y1="3"
          x2="12"
          y2="1"
          stroke="#F59E0B"
          strokeWidth="1.5"
          strokeLinecap="round"
          transform={`rotate(${angle}, 12, 12)`}
        />
      ))}
    </svg>
  );
}
