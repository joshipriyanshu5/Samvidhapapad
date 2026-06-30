"use client";

import { ScrollReveal } from "./ScrollReveal";

const qualityPoints = [
  { label: "FSSAI Compliant", icon: "✓" },
  { label: "100% Vegetarian", icon: "✓" },
  { label: "No Artificial Colors", icon: "✓" },
  { label: "No Preservatives", icon: "✓" },
  { label: "Gluten-Free Options", icon: "✓" },
  { label: "Hygienic Production", icon: "✓" },
];

export function Quality() {
  return (
    <section
      id="quality"
      className="relative py-24 sm:py-32 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0F1B3D 0%, #1E3A8A 50%, #1E2D5B 100%)",
      }}
      aria-label="Quality Promise"
    >
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-5" aria-hidden="true">
        <svg width="100%" height="100%" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="qualityPattern" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <circle cx="40" cy="40" r="1.5" fill="#E8C56D" />
              <circle cx="0" cy="0" r="1" fill="#E8C56D" />
              <circle cx="80" cy="0" r="1" fill="#E8C56D" />
              <circle cx="0" cy="80" r="1" fill="#E8C56D" />
              <circle cx="80" cy="80" r="1" fill="#E8C56D" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#qualityPattern)" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text content */}
          <ScrollReveal>
            <div className="space-y-6">
              <span className="text-saffron text-sm tracking-[0.3em] uppercase font-medium">Our Commitment</span>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight" style={{ fontFamily: "Georgia, serif" }}>
                The Quality
                <br />
                <span className="gradient-gold">Promise</span>
              </h2>

              <p className="text-white/70 text-lg leading-relaxed">
                At Samvidha Papad, quality is not just a standard — it is our sacred promise.
                Every papad that leaves our facility has undergone rigorous checks and meets
                the highest benchmarks of taste, texture, and hygiene.
              </p>

              <p className="text-white/60 leading-relaxed">
                We believe in transparency and take pride in maintaining complete traceability
                of our ingredients from farm to your plate. Our commitment to purity means
                you can trust every bite.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4">
                {qualityPoints.map((point, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-white/80"
                  >
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-saffron/20 text-saffron text-xs font-bold">
                      {point.icon}
                    </span>
                    <span className="text-sm">{point.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Visual */}
          <ScrollReveal delay={300}>
            <div className="relative flex justify-center">
              {/* Quality badge SVG */}
              <svg width="360" height="360" viewBox="0 0 360 360" fill="none" className="w-full max-w-sm" aria-label="Quality certification badge" role="img">
                {/* Outer ring */}
                <circle cx="180" cy="180" r="170" stroke="#E8C56D" strokeWidth="1" fill="none" opacity="0.2" />
                <circle cx="180" cy="180" r="160" stroke="#E8C56D" strokeWidth="0.5" fill="none" opacity="0.15" />

                {/* Main badge circle */}
                <circle cx="180" cy="180" r="140" fill="#1E3A8A" stroke="#E8C56D" strokeWidth="2" />
                <circle cx="180" cy="180" r="130" stroke="#E8C56D" strokeWidth="0.5" fill="none" opacity="0.3" />
                <circle cx="180" cy="180" r="120" stroke="#E8C56D" strokeWidth="0.5" fill="none" opacity="0.2" />

                {/* Inner decorative ring */}
                <circle cx="180" cy="180" r="105" stroke="#E8C56D" strokeWidth="1" fill="none" opacity="0.4" strokeDasharray="4 6" />

                {/* Shield in center */}
                <path
                  d="M180 90L220 115V170C220 200 200 225 180 240C160 225 140 200 140 170V115L180 90Z"
                  fill="#E8C56D"
                  opacity="0.15"
                  stroke="#E8C56D"
                  strokeWidth="1.5"
                />

                {/* Checkmark */}
                <path
                  d="M160 165L175 180L200 150"
                  stroke="#F59E0B"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />

                {/* Text arc - top */}
                <text fill="#E8C56D" fontSize="11" fontWeight="bold" letterSpacing="3" fontFamily="Georgia, serif">
                  <textPath href="#topArc" startOffset="50%" textAnchor="middle">
                    QUALITY ASSURED
                  </textPath>
                </text>

                {/* Text arc - bottom */}
                <text fill="#E8C56D" fontSize="10" letterSpacing="2" fontFamily="Georgia, serif">
                  <textPath href="#bottomArc" startOffset="50%" textAnchor="middle">
                    SAMVIDHA PAPAD
                  </textPath>
                </text>

                {/* Decorative stars */}
                <polygon points="180,60 183,68 192,68 185,73 187,82 180,77 173,82 175,73 168,68 177,68" fill="#F59E0B" opacity="0.6" />

                {/* Side stars */}
                <circle cx="80" cy="180" r="3" fill="#E8C56D" opacity="0.3" />
                <circle cx="280" cy="180" r="3" fill="#E8C56D" opacity="0.3" />

                <defs>
                  <path id="topArc" d="M80 180 A100 100 0 0 1 280 180" fill="none" />
                  <path id="bottomArc" d="M90 210 A110 110 0 0 0 270 210" fill="none" />
                </defs>
              </svg>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
