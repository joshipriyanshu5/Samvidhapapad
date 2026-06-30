"use client";

export function Logo({ className = "", size = 48 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Samvidha Papad logo"
      role="img"
    >
      {/* Outer golden circle */}
      <circle cx="60" cy="60" r="58" stroke="#C5993A" strokeWidth="2" fill="none" />
      <circle cx="60" cy="60" r="54" stroke="#E8C56D" strokeWidth="1" fill="none" />

      {/* Inner textured papad circle */}
      <circle cx="60" cy="60" r="48" fill="#FFF8E7" />
      <circle cx="60" cy="60" r="48" fill="url(#papadTexture)" opacity="0.3" />

      {/* Papad dots texture */}
      <circle cx="45" cy="42" r="1.5" fill="#D97706" opacity="0.4" />
      <circle cx="55" cy="38" r="1" fill="#D97706" opacity="0.3" />
      <circle cx="70" cy="45" r="1.5" fill="#D97706" opacity="0.4" />
      <circle cx="48" cy="55" r="1" fill="#D97706" opacity="0.35" />
      <circle cx="65" cy="52" r="1.5" fill="#D97706" opacity="0.3" />
      <circle cx="75" cy="60" r="1" fill="#D97706" opacity="0.4" />
      <circle cx="50" cy="68" r="1.5" fill="#D97706" opacity="0.35" />
      <circle cx="62" cy="72" r="1" fill="#D97706" opacity="0.3" />
      <circle cx="72" cy="70" r="1.5" fill="#D97706" opacity="0.4" />
      <circle cx="55" cy="78" r="1" fill="#D97706" opacity="0.3" />

      {/* Elegant S letterform */}
      <path
        d="M52 40C52 40 58 36 66 38C74 40 72 48 66 50C60 52 54 52 50 56C46 60 48 68 56 70C64 72 70 68 70 68"
        stroke="#1E3A8A"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Left wheat ear */}
      <g transform="translate(22, 50) rotate(-30)">
        <line x1="8" y1="0" x2="8" y2="30" stroke="#C5993A" strokeWidth="1.2" />
        <ellipse cx="4" cy="6" rx="3.5" ry="6" fill="#E8C56D" transform="rotate(-20, 4, 6)" />
        <ellipse cx="12" cy="10" rx="3.5" ry="6" fill="#E8C56D" transform="rotate(20, 12, 10)" />
        <ellipse cx="4" cy="16" rx="3.5" ry="6" fill="#E8C56D" transform="rotate(-20, 4, 16)" />
        <ellipse cx="12" cy="20" rx="3.5" ry="6" fill="#E8C56D" transform="rotate(20, 12, 20)" />
        <ellipse cx="8" cy="2" rx="2.5" ry="5" fill="#E8C56D" />
      </g>

      {/* Right wheat ear */}
      <g transform="translate(82, 50) rotate(30) scale(-1,1)">
        <line x1="8" y1="0" x2="8" y2="30" stroke="#C5993A" strokeWidth="1.2" />
        <ellipse cx="4" cy="6" rx="3.5" ry="6" fill="#E8C56D" transform="rotate(-20, 4, 6)" />
        <ellipse cx="12" cy="10" rx="3.5" ry="6" fill="#E8C56D" transform="rotate(20, 12, 10)" />
        <ellipse cx="4" cy="16" rx="3.5" ry="6" fill="#E8C56D" transform="rotate(-20, 4, 16)" />
        <ellipse cx="12" cy="20" rx="3.5" ry="6" fill="#E8C56D" transform="rotate(20, 12, 20)" />
        <ellipse cx="8" cy="2" rx="2.5" ry="5" fill="#E8C56D" />
      </g>

      {/* Golden sun rays at top */}
      <g transform="translate(60, 18)">
        <line x1="0" y1="-6" x2="0" y2="-2" stroke="#D97706" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="-5" y1="-4" x2="-3" y2="-1" stroke="#D97706" strokeWidth="1" strokeLinecap="round" />
        <line x1="5" y1="-4" x2="3" y2="-1" stroke="#D97706" strokeWidth="1" strokeLinecap="round" />
      </g>

      {/* Bottom brand text arc - simplified */}
      <text
        x="60"
        y="95"
        textAnchor="middle"
        fill="#1E3A8A"
        fontSize="6"
        fontWeight="bold"
        letterSpacing="3"
        fontFamily="Georgia, serif"
      >
        SAMVIDHA
      </text>
      <text
        x="60"
        y="103"
        textAnchor="middle"
        fill="#C5993A"
        fontSize="5"
        letterSpacing="4"
        fontFamily="Georgia, serif"
      >
        PAPAD
      </text>

      <defs>
        <pattern id="papadTexture" patternUnits="userSpaceOnUse" width="8" height="8">
          <circle cx="4" cy="4" r="0.8" fill="#D97706" />
        </pattern>
      </defs>
    </svg>
  );
}

export function LogoFull({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <Logo size={48} />
      <div className="flex flex-col">
        <span className="text-xl font-bold tracking-wider text-royal" style={{ fontFamily: 'Georgia, serif' }}>
          SAMVIDHA
        </span>
        <span className="text-xs tracking-[0.3em] text-gold" style={{ fontFamily: 'Georgia, serif' }}>
          PAPAD
        </span>
      </div>
    </div>
  );
}
