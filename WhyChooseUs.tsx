"use client";

import { ScrollReveal } from "./ScrollReveal";
import { DecorativeBorder } from "./svg/Illustrations";

const features = [
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="18" stroke="#F59E0B" strokeWidth="1.5" fill="#FFF8E7" />
        <path d="M14 20C14 20 17 25 20 25C23 25 26 15 26 15" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" />
        <circle cx="20" cy="12" r="3" fill="#F59E0B" opacity="0.3" />
      </svg>
    ),
    title: "100% Handcrafted",
    description: "Each papad is lovingly hand-rolled by skilled artisans using traditional Rajasthani techniques passed down through generations.",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="18" stroke="#F59E0B" strokeWidth="1.5" fill="#FFF8E7" />
        <path d="M15 15L20 12L25 15V22L20 25L15 22Z" stroke="#1E3A8A" strokeWidth="1.5" fill="none" />
        <circle cx="20" cy="18" r="3" fill="#F59E0B" opacity="0.4" />
      </svg>
    ),
    title: "Premium Ingredients",
    description: "We source only the finest lentils, spices, and natural ingredients from trusted farms across Rajasthan and India.",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="18" stroke="#F59E0B" strokeWidth="1.5" fill="#FFF8E7" />
        <path d="M13 20H27M20 13V27" stroke="#1E3A8A" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="20" cy="20" r="6" stroke="#F59E0B" strokeWidth="1" fill="none" opacity="0.4" />
      </svg>
    ),
    title: "No Preservatives",
    description: "Absolutely zero artificial preservatives, colors, or flavors. Pure, clean, honest food — just as nature intended.",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="18" stroke="#F59E0B" strokeWidth="1.5" fill="#FFF8E7" />
        <circle cx="20" cy="16" r="5" fill="#F59E0B" opacity="0.2" />
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <line key={angle} x1="20" y1="9" x2="20" y2="7" stroke="#F59E0B" strokeWidth="1" strokeLinecap="round" transform={`rotate(${angle}, 20, 16)`} />
        ))}
        <path d="M14 25C14 25 16 28 20 28C24 28 26 25 26 25" stroke="#1E3A8A" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      </svg>
    ),
    title: "Sun-Dried Naturally",
    description: "Dried under the warm golden sun of the Thar Desert, giving our papads their signature crisp texture and authentic taste.",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="18" stroke="#F59E0B" strokeWidth="1.5" fill="#FFF8E7" />
        <rect x="14" y="14" width="12" height="12" rx="2" stroke="#1E3A8A" strokeWidth="1.5" fill="none" />
        <path d="M16 20L19 23L24 17" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Hygienically Packed",
    description: "Packaged in state-of-the-art facilities with stringent quality checks, ensuring every papad reaches you fresh and perfect.",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="18" stroke="#F59E0B" strokeWidth="1.5" fill="#FFF8E7" />
        <path d="M12 28L20 12L28 28H12Z" stroke="#1E3A8A" strokeWidth="1.5" fill="none" />
        <circle cx="20" cy="22" r="2" fill="#F59E0B" opacity="0.5" />
        <line x1="20" y1="17" x2="20" y2="20" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "Pan-India Delivery",
    description: "From Jodhpur to your doorstep — we deliver our premium papads across India, maintaining freshness at every mile.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="relative py-24 sm:py-32 bg-white" aria-label="Why Choose Us">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-saffron text-sm tracking-[0.3em] uppercase font-medium">Why Samvidha</span>
            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold text-royal-dark" style={{ fontFamily: "Georgia, serif" }}>
              The Samvidha Difference
            </h2>
            <p className="mt-4 text-brown-light/70 max-w-2xl mx-auto text-lg">
              What makes our papads stand apart — a commitment to purity, tradition, and uncompromising quality.
            </p>
            <div className="mt-6 mx-auto max-w-xs">
              <DecorativeBorder />
            </div>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <div className="premium-card p-8 text-center group cursor-default h-full">
                <div className="flex justify-center mb-6 transition-transform duration-500 group-hover:scale-110">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-royal-dark mb-3" style={{ fontFamily: "Georgia, serif" }}>
                  {feature.title}
                </h3>
                <p className="text-brown-light/70 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
