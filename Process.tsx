"use client";

import { ScrollReveal } from "./ScrollReveal";
import { DecorativeBorder } from "./svg/Illustrations";

const steps = [
  {
    number: "01",
    title: "Premium Sourcing",
    description: "We handpick the finest lentils and spices from trusted farmers across Rajasthan, ensuring only the highest quality ingredients enter our kitchen.",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="22" stroke="#E8C56D" strokeWidth="1" fill="#FFF8E7" />
        <ellipse cx="20" cy="28" rx="4" ry="7" fill="#E8C56D" transform="rotate(-15, 20, 28)" />
        <ellipse cx="28" cy="28" rx="4" ry="7" fill="#E8C56D" transform="rotate(15, 28, 28)" />
        <ellipse cx="24" cy="22" rx="3" ry="6" fill="#F59E0B" />
        <line x1="24" y1="28" x2="24" y2="38" stroke="#C5993A" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Traditional Grinding",
    description: "Our lentils are soaked, washed, and stone-ground using age-old methods to create the perfect dough consistency for authentic texture.",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="22" stroke="#E8C56D" strokeWidth="1" fill="#FFF8E7" />
        <ellipse cx="24" cy="26" rx="14" ry="6" fill="#D4A574" opacity="0.3" />
        <ellipse cx="24" cy="24" rx="14" ry="6" fill="#F5ECD5" stroke="#C5993A" strokeWidth="1" />
        <circle cx="24" cy="24" r="3" fill="#C5993A" opacity="0.3" />
        <line x1="24" y1="24" x2="36" y2="18" stroke="#5B3A29" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Hand Rolling",
    description: "Skilled artisans carefully hand-roll each papad to the perfect thinness, a craft that demands years of expertise and a delicate touch.",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="22" stroke="#E8C56D" strokeWidth="1" fill="#FFF8E7" />
        <circle cx="24" cy="24" r="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="0.8" />
        <circle cx="20" cy="21" r="1" fill="#D97706" opacity="0.3" />
        <circle cx="27" cy="23" r="1.2" fill="#D97706" opacity="0.25" />
        <circle cx="23" cy="28" r="0.8" fill="#D97706" opacity="0.3" />
        <circle cx="28" cy="19" r="0.8" fill="#D97706" opacity="0.2" />
        {/* Hands */}
        <path d="M8 30Q12 28 16 30" stroke="#5B3A29" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <path d="M32 30Q36 28 40 30" stroke="#5B3A29" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Sun Drying",
    description: "Each papad is laid out to dry under the warm Rajasthani sun, a natural process that gives our papads their signature crisp texture.",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="22" stroke="#E8C56D" strokeWidth="1" fill="#FFF8E7" />
        <circle cx="24" cy="18" r="8" fill="#F59E0B" opacity="0.3" />
        <circle cx="24" cy="18" r="5" fill="#F59E0B" opacity="0.5" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <line key={angle} x1="24" y1="7" x2="24" y2="5" stroke="#F59E0B" strokeWidth="1.2" strokeLinecap="round" transform={`rotate(${angle}, 24, 18)`} />
        ))}
        {/* Drying papads below */}
        <ellipse cx="16" cy="36" rx="5" ry="2" fill="#FEF3C7" stroke="#D97706" strokeWidth="0.5" />
        <ellipse cx="32" cy="36" rx="5" ry="2" fill="#FEF3C7" stroke="#D97706" strokeWidth="0.5" />
        <ellipse cx="24" cy="38" rx="5" ry="2" fill="#FEF3C7" stroke="#D97706" strokeWidth="0.5" />
      </svg>
    ),
  },
  {
    number: "05",
    title: "Quality Check",
    description: "Every batch undergoes rigorous quality inspection for size, texture, taste, and consistency before being approved for packaging.",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="22" stroke="#E8C56D" strokeWidth="1" fill="#FFF8E7" />
        <circle cx="24" cy="22" r="10" stroke="#1E3A8A" strokeWidth="1.5" fill="none" />
        <path d="M19 22L23 26L30 18" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="31" y1="29" x2="38" y2="36" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "06",
    title: "Premium Packaging",
    description: "Sealed in premium, food-grade packaging to lock in freshness and flavor, ready to be delivered to your doorstep.",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="22" stroke="#E8C56D" strokeWidth="1" fill="#FFF8E7" />
        <rect x="14" y="16" width="20" height="20" rx="2" stroke="#1E3A8A" strokeWidth="1.5" fill="none" />
        <path d="M14 22H34" stroke="#1E3A8A" strokeWidth="1" />
        <path d="M20 16V22" stroke="#1E3A8A" strokeWidth="1" />
        <path d="M28 16V22" stroke="#1E3A8A" strokeWidth="1" />
        <path d="M24 12L20 16H28L24 12Z" fill="#F59E0B" opacity="0.3" stroke="#C5993A" strokeWidth="0.8" />
      </svg>
    ),
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="relative py-24 sm:py-32"
      style={{
        background: "linear-gradient(180deg, #FFFFFF 0%, #FFF8E7 100%)",
      }}
      aria-label="Manufacturing Process"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-saffron text-sm tracking-[0.3em] uppercase font-medium">Our Craft</span>
            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold text-royal-dark" style={{ fontFamily: "Georgia, serif" }}>
              The Art of Papad Making
            </h2>
            <p className="mt-4 text-brown-light/70 max-w-2xl mx-auto text-lg">
              A meticulous process perfected over generations, combining traditional wisdom with modern hygiene standards.
            </p>
            <div className="mt-6 mx-auto max-w-xs">
              <DecorativeBorder />
            </div>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <div className="relative group">
                {/* Step number watermark */}
                <span
                  className="absolute -top-4 -left-2 text-7xl font-bold text-royal/5 select-none"
                  style={{ fontFamily: "Georgia, serif" }}
                  aria-hidden="true"
                >
                  {step.number}
                </span>

                <div className="relative premium-card p-8 h-full">
                  <div className="mb-6 transition-transform duration-500 group-hover:scale-110">
                    {step.icon}
                  </div>

                  <div className="flex items-baseline gap-3 mb-3">
                    <span className="text-sm font-bold text-saffron tracking-wider">{step.number}</span>
                    <h3 className="text-lg font-bold text-royal-dark" style={{ fontFamily: "Georgia, serif" }}>
                      {step.title}
                    </h3>
                  </div>

                  <p className="text-brown-light/70 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
