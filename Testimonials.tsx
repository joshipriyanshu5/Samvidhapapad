"use client";

import { ScrollReveal } from "./ScrollReveal";
import { DecorativeBorder } from "./svg/Illustrations";

const testimonials = [
  {
    name: "Rajesh Sharma",
    location: "Mumbai, Maharashtra",
    text: "Samvidha Papad brings back the authentic taste of Rajasthan to my Mumbai home. The quality is unmatched — crispy, flavorful, and absolutely fresh every time.",
    rating: 5,
  },
  {
    name: "Priya Mehta",
    location: "Ahmedabad, Gujarat",
    text: "I have been ordering Samvidha Papad for my restaurant for over a year now. Our customers love them! The consistency in quality is remarkable.",
    rating: 5,
  },
  {
    name: "Suresh Patel",
    location: "Delhi, NCR",
    text: "The best papad I have ever tasted. You can truly feel the handcrafted quality. The Jeera Papad is my absolute favorite — the cumin flavor is divine.",
    rating: 5,
  },
  {
    name: "Anita Joshi",
    location: "Bengaluru, Karnataka",
    text: "As someone who is very particular about food quality, Samvidha Papad exceeds all expectations. Zero preservatives and absolutely delicious!",
    rating: 5,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill={i < rating ? "#F59E0B" : "#E5E7EB"}
        >
          <polygon points="8,1 10,6 16,6.5 11,10 12.5,16 8,12.5 3.5,16 5,10 0,6.5 6,6" />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="relative py-24 sm:py-32 bg-cream texture-overlay" aria-label="Customer Testimonials">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-saffron text-sm tracking-[0.3em] uppercase font-medium">Testimonials</span>
            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold text-royal-dark" style={{ fontFamily: "Georgia, serif" }}>
              What Our Customers Say
            </h2>
            <p className="mt-4 text-brown-light/70 max-w-2xl mx-auto text-lg">
              Trusted by thousands of families and businesses across India.
            </p>
            <div className="mt-6 mx-auto max-w-xs">
              <DecorativeBorder />
            </div>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <blockquote className="premium-card p-6 h-full flex flex-col">
                {/* Quote icon */}
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="mb-4 shrink-0" aria-hidden="true">
                  <path d="M8 20C8 16 10 12 14 10L15 12C12 14 12 16 12 18H14C14 18 16 18 16 20V24C16 24 16 26 14 26H10C10 26 8 26 8 24V20Z" fill="#E8C56D" opacity="0.4" />
                  <path d="M20 20C20 16 22 12 26 10L27 12C24 14 24 16 24 18H26C26 18 28 18 28 20V24C28 24 28 26 26 26H22C22 26 20 26 20 24V20Z" fill="#E8C56D" opacity="0.4" />
                </svg>

                <StarRating rating={t.rating} />

                <p className="mt-4 text-brown-light/70 text-sm leading-relaxed flex-1 italic">
                  &ldquo;{t.text}&rdquo;
                </p>

                <div className="mt-4 pt-4 border-t border-cream-dark">
                  <cite className="not-italic">
                    <span className="block font-bold text-royal-dark text-sm">{t.name}</span>
                    <span className="text-xs text-brown-light/50">{t.location}</span>
                  </cite>
                </div>
              </blockquote>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
