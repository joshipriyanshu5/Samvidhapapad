"use client";

import { ScrollReveal } from "./ScrollReveal";
import { DecorativeBorder } from "./svg/Illustrations";

export function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-cream texture-overlay" aria-label="Contact Us">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-saffron text-sm tracking-[0.3em] uppercase font-medium">Get In Touch</span>
            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold text-royal-dark" style={{ fontFamily: "Georgia, serif" }}>
              Contact Us
            </h2>
            <p className="mt-4 text-brown-light/70 max-w-2xl mx-auto text-lg">
              We would love to hear from you. Reach out for orders, wholesale enquiries, or just to say hello.
            </p>
            <div className="mt-6 mx-auto max-w-xs">
              <DecorativeBorder />
            </div>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {/* Phone */}
          <ScrollReveal delay={100}>
            <a
              href="tel:+919829480506"
              className="premium-card p-8 text-center group block"
            >
              <div className="mx-auto w-16 h-16 rounded-full bg-royal/5 flex items-center justify-center mb-4 group-hover:bg-royal/10 transition-colors duration-300">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-royal-dark mb-2" style={{ fontFamily: "Georgia, serif" }}>
                Call Us
              </h3>
              <p className="text-saffron-dark font-semibold text-lg">+91 98294 80506</p>
              <p className="text-brown-light/50 text-sm mt-1">Click to call directly</p>
            </a>
          </ScrollReveal>

          {/* WhatsApp */}
          <ScrollReveal delay={200}>
            <a
              href="https://wa.me/919829480506?text=Hello%20Samvidha%20Papad!%20I%20would%20like%20to%20know%20more."
              target="_blank"
              rel="noopener noreferrer"
              className="premium-card p-8 text-center group block"
            >
              <div className="mx-auto w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mb-4 group-hover:bg-green-100 transition-colors duration-300">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="#25D366">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.49a.75.75 0 00.918.918l4.456-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.3 0-4.438-.764-6.147-2.053l-.43-.333-3.29 1.103 1.103-3.29-.333-.43A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-royal-dark mb-2" style={{ fontFamily: "Georgia, serif" }}>
                WhatsApp
              </h3>
              <p className="text-green-700 font-semibold text-lg">Chat with Us</p>
              <p className="text-brown-light/50 text-sm mt-1">Quick response guaranteed</p>
            </a>
          </ScrollReveal>

          {/* Location */}
          <ScrollReveal delay={300}>
            <div className="premium-card p-8 text-center group">
              <div className="mx-auto w-16 h-16 rounded-full bg-saffron/5 flex items-center justify-center mb-4 group-hover:bg-saffron/10 transition-colors duration-300">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-royal-dark mb-2" style={{ fontFamily: "Georgia, serif" }}>
                Visit Us
              </h3>
              <p className="text-brown-light font-semibold">Jodhpur, Rajasthan</p>
              <p className="text-brown-light/50 text-sm mt-1">The Blue City, India</p>
            </div>
          </ScrollReveal>
        </div>

        {/* Map Placeholder */}
        <ScrollReveal delay={400}>
          <div className="mt-12 max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-xl">
            <div className="relative bg-royal/5 h-64 sm:h-80 flex items-center justify-center">
              <svg width="100%" height="100%" viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" className="absolute inset-0" aria-hidden="true">
                {/* Simplified map illustration */}
                <rect width="800" height="320" fill="#E8E0D0" />

                {/* Roads */}
                <line x1="0" y1="160" x2="800" y2="160" stroke="#D4C8B0" strokeWidth="3" />
                <line x1="400" y1="0" x2="400" y2="320" stroke="#D4C8B0" strokeWidth="3" />
                <line x1="200" y1="0" x2="600" y2="320" stroke="#D4C8B0" strokeWidth="1.5" opacity="0.5" />
                <line x1="600" y1="0" x2="200" y2="320" stroke="#D4C8B0" strokeWidth="1.5" opacity="0.5" />

                {/* Blocks */}
                <rect x="150" y="80" width="100" height="60" rx="4" fill="#D4C8B0" opacity="0.4" />
                <rect x="550" y="80" width="100" height="60" rx="4" fill="#D4C8B0" opacity="0.4" />
                <rect x="150" y="200" width="100" height="60" rx="4" fill="#D4C8B0" opacity="0.4" />
                <rect x="550" y="200" width="100" height="60" rx="4" fill="#D4C8B0" opacity="0.4" />

                {/* Center pin */}
                <circle cx="400" cy="140" r="20" fill="#1E3A8A" opacity="0.9" />
                <circle cx="400" cy="140" r="8" fill="white" />
                <path d="M400 160L390 180H410L400 160Z" fill="#1E3A8A" opacity="0.9" />
                <circle cx="400" cy="140" r="30" fill="none" stroke="#1E3A8A" strokeWidth="2" opacity="0.3" />
                <circle cx="400" cy="140" r="45" fill="none" stroke="#1E3A8A" strokeWidth="1" opacity="0.15" />
              </svg>

              <div className="relative z-10 text-center">
                <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white shadow-lg">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1E3A8A" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span className="font-bold text-royal-dark" style={{ fontFamily: "Georgia, serif" }}>
                    Jodhpur, Rajasthan, India
                  </span>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
